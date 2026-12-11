import {
  EditIcon,
  EpicsIcon,
  MembersIcon,
  TasksIcon,
} from "../../../../../../shared/components/ProjectIcons";

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));

export const actions = [
  { label: "Epics", href: "epics", Icon: EpicsIcon },
  { label: "Tasks", href: "tasks", Icon: TasksIcon },
  { label: "Members", href: "members", Icon: MembersIcon },
  { label: "Edit", href: "edit", Icon: EditIcon },
];