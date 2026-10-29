import { RootShell } from "@/components/RootShell";
import { buildMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = buildMetadata("pt-br");

export default function PortugueseLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="pt-br">{children}</RootShell>;
}
