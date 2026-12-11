"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import type { TripPost } from "@/lib/koTripMock";
import { mockPosts } from "@/lib/koTripMock";
import { getPostById } from "@/lib/koTripStorage";
import { useTravelProfile } from "@/hooks/useTravelProfile";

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

function ProfileModal({
  open,
  onClose,
  post,
}: {
  open: boolean;
  onClose: () => void;
  post: TripPost;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/35"
        onClick={onClose}
        aria-hidden
      />
      <div className="absolute inset-0 flex items-center justify-center px-5">
        <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-neutral-200 overflow-hidden" />
              <div>
                <div className="font-black">{post.nickname}</div>
                <div className="text-xs text-neutral-500">
                  {post.ageGroup} | {post.gender}
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="h-9 w-9 rounded-full hover:bg-neutral-100 flex items-center justify-center"
              aria-label="닫기"
              type="button"
            >
              <span className="text-xl leading-none">×</span>
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2 text-sm">
            <div className="inline-flex items-center gap-2">
              <span className="h-6 px-3 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center">
                본인인증 완료 사용자
              </span>
            </div>
            <div className="text-xs text-neutral-700">
              최근 3회 동행 이력 존재
            </div>

            <div className="mt-3 rounded-xl border p-3 text-xs text-neutral-600">
              {post.desc}
            </div>

            <div className="mt-3 flex gap-2 flex-wrap">
              {(post.authorTags?.length
                ? post.authorTags
                : ["#아침형", "#한식", "#ENFP", "#금연"]
              ).map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-neutral-100 text-xs text-neutral-600"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KoTripDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { profile } = useTravelProfile();

  const postIdRaw = (params as { postId?: string | string[] })?.postId;
  const postId = Array.isArray(postIdRaw) ? postIdRaw[0] : postIdRaw;

  const [post, setPost] = useState<TripPost>(mockPosts[0]);
  const [openProfile, setOpenProfile] = useState(false);

  useEffect(() => {
    setPost(getPostById(postId));
  }, [postId]);

  const thumb = post.purposeImages?.[0] ?? "/images/travel.png";

  const chips = useMemo(() => {
    return [
      `${post.start} ~ ${post.end} ${post.daysText}`,
      `${post.region}`,
      `${post.people} 모집`,
      `일정 강도: ${post.intensity}`,
      `예산 ${post.budget}`,
      post.purpose,
    ].filter(Boolean);
  }, [post]);

  const matchHighlights = useMemo(() => {
    const items: string[] = [];
    if (profile?.region && post.region === profile.region) {
      items.push(`관심/거주 지역(${post.region}) 일치`);
    } else {
      items.push(`여행 지역(${post.region}) 추천 코스 연계`);
    }

    let prefMatch = 0;
    if (
      profile?.mbti &&
      post.companionSummary.toUpperCase().includes(profile.mbti.toUpperCase())
    ) {
      prefMatch += 1;
    }
    if (
      profile?.food?.some((f) => post.companionSummary.includes(f))
    ) {
      prefMatch += 1;
    }
    if (
      profile?.etc?.some((e) => post.companionSummary.includes(e))
    ) {
      prefMatch += 1;
    }

    items.push(
      prefMatch > 0
        ? `내 프로필 여행 취향 ${prefMatch}건 일치`
        : "여행 취향 3건 유사 (AI 추천)"
    );
    return items;
  }, [post, profile]);

  return (
    <MobileFrame showTopBar={false} showBottomBar={false}>
      <ProfileModal
        open={openProfile}
        onClose={() => setOpenProfile(false)}
        post={post}
      />

      <div className="h-full bg-white flex flex-col">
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
            <div className="font-black">상세</div>
            <div className="w-10" />
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-5">
          {/* 상단 이미지 */}
          <div className="relative h-44 rounded-2xl bg-neutral-200 overflow-hidden">
            {thumb ? (
              <Image
                src={thumb}
                alt="여행 목적 이미지"
                fill
                sizes="(max-width: 480px) 92vw, 520px"
                className="object-cover"
                priority
              />
            ) : null}
            <div className="absolute inset-0 bg-black/10" />
          </div>

          {/* 제목/설명 */}
          <div className="mt-4 text-2xl font-black">{post.title}</div>
          <div className="mt-2 text-sm text-neutral-700">{post.desc}</div>

          {/* 기간 */}
          <div className="mt-3 flex items-center gap-2 text-sm text-neutral-700">
            <span className="h-2 w-2 rounded-full bg-neutral-800" />
            <span>
              {post.start} ~ {post.end} {post.daysText}
            </span>
          </div>

          {/* chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map((c, i) => (
              <span
                key={`${c}-${i}`}
                className="px-3 py-1 rounded-md shadow text-xs text-neutral-700 bg-white"
              >
                {c}
              </span>
            ))}
          </div>

          {/* 매칭 점수 */}
          <div className="mt-6">
            <div className="font-black mb-2">매칭 점수</div>
            <div className="flex flex-col gap-2">
              {matchHighlights.map((t) => (
                <div
                  key={t}
                  className="h-10 rounded-xl shadow px-3 flex items-center gap-2 text-sm"
                >
                  <span className="h-5 w-5 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center text-xs font-bold">
                    ✓
                  </span>
                  <span className="flex-1">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="font-black mb-2">동행자 관련 정보</div>
            <div className="rounded-xl shadow p-4 text-sm text-neutral-600 leading-relaxed">
              {post.companionSummary}
            </div>
          </div>

          {/* 작성자 */}
          <div className="mt-6">
            <div className="font-black mb-2">작성자 관련 정보</div>
            <button
              type="button"
              onClick={() => setOpenProfile(true)}
              className="w-full rounded-xl cursor-pointer p-4 flex gap-4 items-center text-left"
            >
              <div className="h-14 w-14 rounded-full bg-neutral-200 shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-neutral-500">
                  {post.nickname} | {post.ageGroup} | {post.gender}
                </div>
                <div className="mt-1 text-sm text-neutral-700 line-clamp-2">
                  {post.desc}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="shrink-0 px-5 py-4 bg-white flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="cursor-pointer flex-1 h-12 rounded-2xl bg-neutral-100 text-neutral-600 font-bold"
          >
            뒤로가기
          </button>
          <button
            type="button"
            onClick={() => router.push(`/travel/ko-trip/${post.id}/matched`)}
            className="cursor-pointer flex-1 h-12 rounded-2xl bg-sky-500 text-white font-black"
          >
            매칭 신청하기
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}
