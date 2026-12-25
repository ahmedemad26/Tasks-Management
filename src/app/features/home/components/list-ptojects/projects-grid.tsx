"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import ProjectCard from "@/app/features/home/components/list-ptojects/list-projects-card";
import {
  getProjectsAction,
  type Project,
} from "@/app/features/home/actions/list-ptojects";

type Props = {
  initialProjects: Project[];
  initialTotal: number | null;
  page: number;
  pageSize: number;
  addCard: ReactNode;
};

export default function ProjectsGrid({
  initialProjects,
  initialTotal,
  page,
  pageSize,
  addCard,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);
  const [more, setMore] = useState({
    items: [] as Project[],
    pages: 0,
    total: initialTotal,
    ended: initialProjects.length < pageSize && initialTotal === null,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const busy = useRef(false);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isMobile && page > 1) router.replace(pathname);
  }, [isMobile, page, pathname, router]);

  const ids = new Set(initialProjects.map((p) => p.id));
  const projects = [
    ...initialProjects,
    ...more.items.filter((p) => !ids.has(p.id)),
  ];
  const nextOffset = (page + more.pages) * pageSize;
  const hasMore =
    !more.ended && (more.total === null || nextOffset < more.total);

  const loadMore = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(false);

    const result = await getProjectsAction(pageSize, nextOffset).catch(
      () => null,
    );

    if (result?.ok) {
      setMore((m) => {
        const seen = new Set(m.items.map((p) => p.id));
        return {
          items: [...m.items, ...result.data.filter((p) => !seen.has(p.id))],
          pages: m.pages + 1,
          total: result.total,
          ended: result.data.length < pageSize,
        };
      });
    } else if (result?.unauthorized) {
      router.replace("/api/auth/session-expired");
    } else {
      setError(true);
    }

    busy.current = false;
    setLoading(false);
  }, [nextOffset, pageSize, router]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || !isMobile || page > 1 || !hasMore || loading || error) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) loadMore();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [isMobile, page, hasMore, loading, error, loadMore]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
        {addCard}
      </div>

      {loading && (
        <p role="status" className="mt-4 text-center text-sm">
          Loading...
        </p>
      )}
      {error && (
        <p role="alert" className="mt-4 text-center text-sm">
          Failed to load projects{" "}
          <button type="button" onClick={loadMore} className="underline">
            Retry
          </button>
        </p>
      )}
      <div ref={sentinel} className="h-px" />
    </>
  );
}
