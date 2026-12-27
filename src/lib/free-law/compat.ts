import { MODULES } from "@/lib/law/curriculum";

export function moduleIndex(id: string) {
  return MODULES.findIndex((m) => m.id === id);
}
