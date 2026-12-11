"use client";

import Image from "next/image";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import {
  ChatMessage,
  getPostById,
  loadChat,
  loadChatRooms,
  saveChat,
  updateChatRoomLastMessage,
} from "@/lib/koTripStorage";
import { mockPosts, TripPost } from "@/lib/koTripMock";

function IconBack() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSend() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M22 2 11 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 2 15 22l-4-9-9-4 20-7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function pickReply(userText: string) {
  const t = userText.trim();
  if (/안녕|하이|반가/i.test(t)) return "안녕하세요! 반갑습니다 😊";
  if (/가능|되나요|되요|돼요|괜찮/i.test(t))
    return "네 가능해요! 일정만 맞춰보면 좋을 것 같아요.";
  if (/시간|언제|몇시|날짜/i.test(t))
    return "저는 그 날짜 괜찮아요! 몇 시쯤 만나면 좋을까요?";
  if (/장소|어디|역|만나/i.test(t))
    return "저는 역 근처에서 만나도 좋아요. 편한 곳 있으세요?";
  if (/감사|고마/i.test(t)) return "저도 감사합니다 :)";

  const pool = [
    "좋아요! 자세히 얘기해볼까요?",
    "오케이 👍 그럼 계획 조금 더 공유해주실래요?",
    "저도 그 코스 관심 있었어요!",
    "그럼 채팅으로 일정 조율해봐요 🙂",
    "완전 좋네요. 저는 무리 없는 일정 선호해요!",
  ];
  return pool[Math.floor(Math.random() * pool.length)];
}

function ChatRoomContent() {
  const router = useRouter();
  const params = useParams<{ roomId: string }>();
  const roomId = params.roomId;
  const searchParams = useSearchParams();
  const queryUsername = searchParams.get("otherUsername")?.trim() || "";
  const queryPostId = searchParams.get("postId")?.trim() || "";

  const [title, setTitle] = useState(queryUsername || "여행 메이트");
  const [previewPost, setPreviewPost] = useState<TripPost>(mockPosts[0]);
  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [applied, setApplied] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const isComposingRef = useRef(false);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const rooms = loadChatRooms();
    const room = rooms.find((r) => r.id === roomId);
    const resolvedPostId =
      queryPostId || room?.postId || roomId.replace(/^room-/, "");
    const post = getPostById(resolvedPostId);
    setPreviewPost(post);

    const resolvedName = queryUsername || room?.name || post.nickname || "여행 메이트";
    setTitle(resolvedName);

    const existing = loadChat(roomId);
    if (existing.length > 0) {
      setMsgs(existing);
    } else {
      const welcome: ChatMessage = {
        id: `welcome-${roomId}`,
        roomId,
        from: "other",
        text: `안녕하세요! '${post.title}' 모집글 보고 연락 주셨나요? 편하게 일정 얘기해봐요 😊`,
        ts: Date.now(),
      };
      setMsgs([welcome]);
      saveChat(roomId, [welcome]);
    }
  }, [roomId, queryUsername, queryPostId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current != null) {
        window.clearTimeout(replyTimerRef.current);
        replyTimerRef.current = null;
      }
    };
  }, []);

  const thumb = useMemo(
    () => previewPost.purposeImages?.[0] ?? "/images/travel.png",
    [previewPost]
  );

  const appendReply = (replyText: string, delayMs = 800) => {
    if (replyTimerRef.current != null) {
      window.clearTimeout(replyTimerRef.current);
    }
    replyTimerRef.current = window.setTimeout(() => {
      const reply: ChatMessage = {
        id: crypto.randomUUID(),
        roomId,
        from: "other",
        text: replyText,
        ts: Date.now(),
      };
      setMsgs((prev) => {
        const next = [...prev, reply];
        saveChat(roomId, next);
        return next;
      });
      updateChatRoomLastMessage(roomId, replyText, title, previewPost.id);
      replyTimerRef.current = null;
    }, delayMs);
  };

  const send = () => {
    const t = text.trim();
    if (!t) return;

    const myMsg: ChatMessage = {
      id: crypto.randomUUID(),
      roomId,
      from: "me",
      text: t,
      ts: Date.now(),
    };

    const afterMy = [...msgs, myMsg];
    setMsgs(afterMy);
    saveChat(roomId, afterMy);
    updateChatRoomLastMessage(roomId, t, title, previewPost.id);
    setText("");

    const delay = 800 + Math.floor(Math.random() * 800);
    appendReply(pickReply(t), delay);
  };

  const handleApplyCompanion = () => {
    if (applied) return;
    setApplied(true);
    const sysMsg: ChatMessage = {
      id: crypto.randomUUID(),
      roomId,
      from: "system",
      text: "동행 신청을 보냈습니다.",
      ts: Date.now(),
    };
    const next = [...msgs, sysMsg];
    setMsgs(next);
    saveChat(roomId, next);
    updateChatRoomLastMessage(roomId, "동행 신청을 보냈습니다.", title, previewPost.id);
    appendReply("동행 신청 확인했어요! 같이 즐거운 여행 만들어요 🎉", 900);
  };

  return (
    <MobileFrame showTopBar={false} showBottomBar={false}>
      <div className="h-full bg-white flex flex-col">
        {/* 헤더 */}
        <header className="shrink-0 px-4 pt-3 pb-3 bg-white">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => router.back()}
              className="cursor-pointer p-2 -ml-2"
              aria-label="뒤로가기"
            >
              <IconBack />
            </button>
            <div className="font-black">{title}</div>
            <div className="w-10" />
          </div>
        </header>

        {/* 상단 모집글 요약 */}
        <div className="shrink-0 px-4 py-3 border-b border-gray-200 bg-white">
          <div className="flex gap-3">
            <div className="relative h-14 w-14 rounded-lg bg-neutral-200 shrink-0 overflow-hidden">
              <Image
                src={thumb}
                alt={previewPost.title}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-black text-sm line-clamp-1">
                {previewPost.title}
              </div>
              <div className="text-xs text-neutral-600 line-clamp-1">
                {previewPost.desc}
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleApplyCompanion}
                  disabled={applied}
                  className={[
                    "cursor-pointer h-8 px-3 rounded-md border text-xs font-semibold",
                    applied
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                      : "border-sky-400 text-sky-600 bg-sky-50",
                  ].join(" ")}
                >
                  {applied ? "동행 신청 완료 ✓" : "동행 신청하기"}
                </button>
                <button
                  type="button"
                  onClick={() => router.push(`/travel/ko-trip/${previewPost.id}`)}
                  className="cursor-pointer h-8 px-3 rounded-md border border-neutral-300 text-xs text-neutral-700"
                >
                  모집글 확인하기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 메시지 영역 */}
        <div className="flex-1 min-h-0 overflow-y-auto bg-neutral-50 px-4 py-4">
          <div className="flex flex-col gap-3">
            {msgs.map((m) =>
              m.from === "system" ? (
                <div key={m.id} className="flex justify-center">
                  <div className="px-3 py-1 rounded-full bg-neutral-200 text-neutral-600 text-xs">
                    {m.text}
                  </div>
                </div>
              ) : (
                <div
                  key={m.id}
                  className={
                    m.from === "me" ? "flex justify-end" : "flex justify-start"
                  }
                >
                  <div
                    className={[
                      "max-w-[72%] rounded-2xl px-4 py-3 text-sm",
                      m.from === "me"
                        ? "bg-sky-400 text-white"
                        : "bg-white text-neutral-900 shadow-xs",
                    ].join(" ")}
                  >
                    {m.text}
                  </div>
                </div>
              )
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* 입력창 */}
        <div className="shrink-0 px-4 py-3 bg-white border-t">
          <div className="flex items-center gap-3">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onCompositionStart={() => {
                isComposingRef.current = true;
              }}
              onCompositionEnd={() => {
                isComposingRef.current = false;
              }}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                if (isComposingRef.current) return;
                e.preventDefault();
                send();
              }}
              placeholder="메시지 보내기"
              className="flex-1 h-11 rounded-full bg-neutral-100 px-4 text-sm outline-none"
            />
            <button
              type="button"
              onClick={send}
              className="cursor-pointer h-11 w-11 rounded-full bg-white border flex items-center justify-center"
              aria-label="전송"
            >
              <IconSend />
            </button>
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

export default function ChatRoomPage() {
  return (
    <Suspense fallback={null}>
      <ChatRoomContent />
    </Suspense>
  );
}
