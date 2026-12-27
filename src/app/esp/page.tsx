"use client";

import StudioShell from "@/components/studio/StudioShell";
import EspApp from "@/components/studio/EspApp";

export default function EspPage() {
  return (
    <StudioShell title="ESP practice" hero="/house/lum-aether-esp.jpg">
      <EspApp />
    </StudioShell>
  );
}
