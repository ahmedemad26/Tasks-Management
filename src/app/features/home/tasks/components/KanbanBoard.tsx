import { COLUMNS } from "../types/columns";
import BoardColumn from "./BoardColumn";

export default function KanbanBoard() {
  return (
    <section
      aria-label="Tasks board"
      className="flex w-full min-w-0 flex-1 flex-col px-4 pb-8 md:px-8"
    >
      <div className="flex w-full min-w-0 flex-1 overflow-x-auto">
        <div className="flex min-h-[758px] w-max items-stretch gap-6 pb-4">
          {COLUMNS.map((column) => (
            <BoardColumn key={column.id} column={column} />
          ))}
        </div>
      </div>
    </section>
  );
}