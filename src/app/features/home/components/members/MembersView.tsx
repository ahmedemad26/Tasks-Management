"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { type ProjectMember } from "../../types/types";
import { getProjectMembers } from "../../actions/members-project";
import { MembersError } from "./Error-Member";
import { MembersHeaderSkeleton, MembersSkeleton } from "./Loading-Member";
import { MembersTable } from "./MembersTable";
import { MembersHeader } from "./MembersHeader";
import { MembersEmpty } from "./Empty-Member";

type Status = "loading" | "success" | "error";

export function MembersView() {
  const { projectId } = useParams<{ projectId: string }>();
  const router = useRouter();

  const [status, setStatus] = useState<Status>("loading");
  const [members, setMembers] = useState<ProjectMember[]>([]);
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    getProjectMembers(projectId).then((result) => {
      if (cancelled) return;

      if (result.status === "success") {
        setMembers(result.members);
        setStatus("success");
      } else if (result.status === "unauthorized") {
        router.replace("/login"); 
      } else {
        setStatus("error");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [projectId, attempt, router]);

  if (status === "error") return <MembersError onRetry={retry} />;

  return (
    <div className="min-h-screen bg-[#F9F9FF] px-4 py-6 sm:px-6 lg:px-8">
      {status === "loading" ? <MembersHeaderSkeleton /> : <MembersHeader />}

      <div className="mx-auto mt-8 w-full max-w-2xl sm:mt-12">
        {status === "loading" && <MembersSkeleton />}
        {status === "success" && members.length === 0 && <MembersEmpty />}
        {status === "success" && members.length > 0 && (
          <MembersTable members={members} />
        )}
      </div>
    </div>
  );
}