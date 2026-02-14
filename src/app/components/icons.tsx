import {
  type LucideIcon,
  Server,
  Database,
  Send,
  ArrowRight,
  Code,
  Braces,
  Check,
  Clipboard,
  BrainCircuit,
  Loader,
  X,
  Plus,
  Trash2,
  Book,
} from "lucide-react";

export type Icon = LucideIcon;

export const Icons = {
  logo: ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m12 19-7-7 7-7" />
      <path d="m19 12-7 7" />
    </svg>
  ),
  api: ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  ),
  server: Server,
  database: Database,
  send: Send,
  arrowRight: ArrowRight,
  code: Code,
  braces: Braces,
  check: Check,
  clipboard: Clipboard,
  brain: BrainCircuit,
  spinner: Loader,
  close: X,
  plus: Plus,
  trash: Trash2,
  book: Book,
};
