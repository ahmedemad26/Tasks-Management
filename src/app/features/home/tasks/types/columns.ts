export type Column = {
  id: string;
  title: string;
  dot: string;
  badge: string;
  addButton: boolean; 
  headerAdd: boolean; 
  emptyLabel?: string;
};

const neutral = "bg-[#E0E8FF] text-[#001848]";

export const COLUMNS: Column[] = [
  { id: "todo", title: "TO DO", dot: "bg-[#94A3B8]", badge: neutral, addButton: true, headerAdd: false },
  { id: "in-progress", title: "IN PROGRESS", dot: "bg-[#001848]", badge: "bg-[#0052CC]/10 text-[#001848]", addButton: true, headerAdd: false },
  { id: "blocked", title: "BLOCKED", dot: "bg-[#BA1A1A]", badge: "bg-[#FFDAD6] text-[#93000A]", addButton: true, headerAdd: false },
  { id: "in-review", title: "IN REVIEW", dot: "bg-[#4F5F7B]", badge: neutral, addButton: true, headerAdd: true },
  { id: "ready-for-qa", title: "READY FOR QA", dot: "bg-[#001848]", badge: neutral, addButton: false, headerAdd: true, emptyLabel: "No Items" },
  { id: "reopened", title: "REOPENED", dot: "bg-[#BA1A1A]", badge: neutral, addButton: false, headerAdd: true },
  { id: "ready-for-prod", title: "READY FOR PROD", dot: "bg-[#004E32]", badge: neutral, addButton: false, headerAdd: true },
  { id: "done", title: "DONE", dot: "bg-[#006844]", badge: "bg-[#006844] text-white", addButton: false, headerAdd: true },
];