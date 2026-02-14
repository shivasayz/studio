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
  CodeXml,
  Webhook,
  RotateCcw,
  RefreshCcw,
} from "lucide-react";

export type Icon = LucideIcon;

export const Icons = {
  logo: CodeXml,
  api: Webhook,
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
  reset: RefreshCcw,
  resetLayout: RotateCcw,
  nodeJs: (props: React.SVGProps<SVGSVGElement>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" {...props}>
      <title>Node.js</title>
      <path d="M11.758 15.114L5.36 11.52V4.344l6.398 3.594v7.176zm.484 0v-7.17l6.398-3.593v7.17l-6.398 3.593zM4.64 3.486l6.398-3.594.484.273v7.17L5.124 10.93V3.76l-.484-.274zM12.242.165l6.398 3.593.484.273v7.17l-6.398-3.594-.484-.273V.438l.484-.273zm-.484 15.202l-.484.273-6.398-3.593v-1.2l.484-.274 6.398 3.594v1.2zm.968 0v-1.2l6.398-3.594.484.274v1.2l-6.398 3.593-.484-.273zM1.5 19.332l3.82-2.15-3.82-2.15v4.3zM22.5 5.082l-3.82 2.15 3.82 2.15v-4.3zM11.992 24l-6.84-4.215L12.01 15.8l6.848 3.98L11.992 24z"/>
    </svg>
  ),
};
