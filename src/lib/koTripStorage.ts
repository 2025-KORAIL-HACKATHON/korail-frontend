import {
  ChatRoom,
  KoTripFilter,
  mockPosts,
  mockRooms,
  TripPost,
} from "@/lib/koTripMock";

export const KO_MATE_INPUT_KEY = "korail.koMateInfoDone.v1";
export const KO_TRIP_CREATED_KEY = "korail.koTripCreatedOnce.v1";
export const KO_TRIP_POSTS_KEY = "korail.koTripPosts.v1";
export const KO_TRIP_FILTER_KEY = "korail.koTripFilter.v1";
export const KO_CHAT_ROOMS_KEY = "korail.chatRooms.v1";

export function getBool(key: string) {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(key) === "true";
}

export function setBool(key: string, value: boolean) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, value ? "true" : "false");
}

// -----------------------------
// 모집글(TripPost) 스토리지
// -----------------------------
export function loadPosts(): TripPost[] {
  if (typeof window === "undefined") return mockPosts;
  const raw = localStorage.getItem(KO_TRIP_POSTS_KEY);
  if (!raw) return mockPosts;
  try {
    const custom = JSON.parse(raw) as TripPost[];
    if (!Array.isArray(custom)) return mockPosts;
    const customIds = new Set(custom.map((p) => p.id));
    return [...custom, ...mockPosts.filter((p) => !customIds.has(p.id))];
  } catch {
    return mockPosts;
  }
}

export function savePost(post: TripPost) {
  if (typeof window === "undefined") return;
  const raw = localStorage.getItem(KO_TRIP_POSTS_KEY);
  let custom: TripPost[] = [];
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as TripPost[];
      if (Array.isArray(parsed)) custom = parsed;
    } catch {
      custom = [];
    }
  }
  const next = [post, ...custom.filter((p) => p.id !== post.id)];
  localStorage.setItem(KO_TRIP_POSTS_KEY, JSON.stringify(next));
}

export function getPostById(postId?: string): TripPost {
  const all = loadPosts();
  if (!postId) return all[0];
  return all.find((p) => p.id === postId) ?? all[0];
}

// -----------------------------
// 모집글 필터 스토리지
// -----------------------------
export function loadFilter(): KoTripFilter {
  if (typeof window === "undefined") {
    return { region: null, period: null, people: null };
  }
  const raw = localStorage.getItem(KO_TRIP_FILTER_KEY);
  if (!raw) return { region: null, period: null, people: null };
  try {
    const parsed = JSON.parse(raw) as KoTripFilter;
    return {
      region: parsed.region ?? null,
      period: parsed.period ?? null,
      people: parsed.people ?? null,
    };
  } catch {
    return { region: null, period: null, people: null };
  }
}

export function saveFilter(filter: KoTripFilter) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KO_TRIP_FILTER_KEY, JSON.stringify(filter));
}

export function clearFilter() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KO_TRIP_FILTER_KEY);
}

// -----------------------------
// 채팅방 목록 & 메시지 스토리지
// -----------------------------
export type ChatMessage = {
  id: string;
  roomId: string;
  from: "me" | "other" | "system";
  text: string;
  ts: number; // ms
};

const CHAT_KEY = (roomId: string) => `korail.chat.${roomId}.v1`;

export function loadChatRooms(): ChatRoom[] {
  if (typeof window === "undefined") return mockRooms;
  const raw = localStorage.getItem(KO_CHAT_ROOMS_KEY);
  if (!raw) {
    localStorage.setItem(KO_CHAT_ROOMS_KEY, JSON.stringify(mockRooms));
    return mockRooms;
  }
  try {
    const parsed = JSON.parse(raw) as ChatRoom[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : mockRooms;
  } catch {
    return mockRooms;
  }
}

export function upsertChatRoom(room: ChatRoom) {
  if (typeof window === "undefined") return;
  const rooms = loadChatRooms();
  const filtered = rooms.filter((r) => r.id !== room.id);
  const next = [{ ...room, updatedAt: Date.now() }, ...filtered];
  localStorage.setItem(KO_CHAT_ROOMS_KEY, JSON.stringify(next));
}

export function updateChatRoomLastMessage(
  roomId: string,
  lastText: string,
  fallbackName?: string,
  postId?: string
) {
  if (typeof window === "undefined") return;
  const rooms = loadChatRooms();
  const existing = rooms.find((r) => r.id === roomId);
  const updated: ChatRoom = existing
    ? {
        ...existing,
        lastText,
        lastAgo: "방금 전",
        updatedAt: Date.now(),
      }
    : {
        id: roomId,
        postId,
        name: fallbackName || "여행 메이트",
        lastText,
        lastAgo: "방금 전",
        updatedAt: Date.now(),
      };
  const next = [updated, ...rooms.filter((r) => r.id !== roomId)];
  localStorage.setItem(KO_CHAT_ROOMS_KEY, JSON.stringify(next));
}

export function loadChat(roomId: string): ChatMessage[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(CHAT_KEY(roomId));
  if (!raw) return [];
  try {
    return JSON.parse(raw) as ChatMessage[];
  } catch {
    return [];
  }
}

export function saveChat(roomId: string, msgs: ChatMessage[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CHAT_KEY(roomId), JSON.stringify(msgs));
}
