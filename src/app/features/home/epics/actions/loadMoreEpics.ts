"use server";

import { searchProjectEpics } from "@/app/features/home/epics/actions/searchProjectEpics";

export async function loadMoreEpics(
  projectId: string,
  searchTerm: string,
  offset: number,
) {
  if (!Number.isSafeInteger(offset) || offset < 0) {
    throw new Error("Invalid offset");
  }
  return searchProjectEpics({ projectId, searchTerm, offset });
}