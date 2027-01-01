"use client";

import { unstable_rethrow, usePathname, useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { loadMoreEpics } from "@/app/features/home/epics/actions/loadMoreEpics";
import { epicsHref } from "@/app/features/home/epics/actions/epicsHref";
import EpicCard from "@/app/features/home/epics/components/EpicCard";
import { type Epic } from "@/app/features/home/epics/list-epics/epics";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function EpicsList({
  projectId,
  searchTerm,
  currentPage,
  initialEpics,
  initialTotalCount,
}: {
  projectId: string;
  searchTerm: string;
  currentPage: number;
  initialEpics: Epic[];
  initialTotalCount: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );

  const [extraEpics, setExtraEpics] = useState<Epic[]>([]);
  const [totalCount, setTotalCount] = useState(initialTotalCount);
  const [nextOffset, setNextOffset] = useState(initialEpics.length);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const inFlight = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);

  const hasMore = currentPage === 1 && nextOffset < totalCount;

  useEffect(() => {
    if (isMobile && currentPage > 1) {
      router.replace(epicsHref(pathname, searchTerm));
    }
  }, [isMobile, currentPage, pathname, searchTerm, router]);

  const loadMore = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setError(false);

    try {
      const result = await loadMoreEpics(projectId, searchTerm, nextOffset);
      setExtraEpics((previous) => [...previous, ...result.epics]);
      setNextOffset(nextOffset + result.epics.length);
      setTotalCount(result.epics.length ? result.totalCount : nextOffset);
    } catch (error) {
      unstable_rethrow(error);
      setError(true);
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }, [projectId, searchTerm, nextOffset]);

  useEffect(() => {
    const target = sentinel.current;
    if (!target || !isMobile || !hasMore || loading || error) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void loadMore();
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [isMobile, hasMore, loading, error, loadMore]);

  const epics = isMobile
    ? [
        ...new Map(
          [...initialEpics, ...extraEpics].map((epic) => [epic.id, epic]),
        ).values(),
      ]
    : initialEpics;

  return (
    <>
      <ul className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {epics.map((epic) => (
          <li key={epic.id} className="min-w-0">
            <EpicCard epic={epic} />
          </li>
        ))}
      </ul>

      <div className="text-center text-xs text-[#041B3C] md:hidden">
        <div ref={sentinel} className="h-px" />
        {loading && (
          <p role="status" className="py-4">
            Loading more epics...
          </p>
        )}
        {error && (
          <div role="alert" className="py-4">
            <p>Failed to load epics</p>
            <button
              type="button"
              onClick={() => void loadMore()}
              className="mt-2 rounded-sm bg-[#003D9B] px-4 py-2 font-bold text-white"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </>
  );
}