"use client";

import Link from "next/link";
import StudioShell from "@/components/studio/StudioShell";
import HowToPlay from "@/components/studio/HowToPlay";
import { LIBRARY_SHELVES, booksOnShelf } from "@/lib/library/catalog";
import { studioArt } from "@/lib/house-art";

export default function LibraryPage() {
  return (
    <StudioShell title="Public-domain stacks" hero="/house/lum-hero-house.jpg">
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">
        Old books that are free in the United States — published 1930 or
        earlier, from Internet Archive scans. A short blurb, then a PDF. Not
        Castaneda. Not a modern course we do not own. Practice still lives in
        the rooms.
      </p>
      <HowToPlay
        steps={[
          "Pick a shelf. Open a blurb.",
          "Download the PDF or read it on Archive.org.",
          "If the shelf has a room, go practice. The book is not a diploma.",
        ]}
      />
      <p className="mb-8 max-w-2xl text-sm text-[#b7b0a6]">
        Inner shelves are history and method, not powers. Law shelves are not
        legal advice. Chi and plasma use the old names (dao, magnetism, aether,
        radiant matter). This catalog will grow; every file is checked before
        it lands.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {LIBRARY_SHELVES.map((shelf) => (
          <Link
            key={shelf.id}
            href={`/library/${shelf.id}`}
            className="overflow-hidden rounded-2xl border border-[#524e48] bg-[#3a3733] hover:border-[#6d675f]"
          >
            <img
              src={studioArt(shelf.practiceHref || "/library")}
              alt=""
              className="h-28 w-full object-cover"
            />
            <div className="p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
                {shelf.kicker} · {booksOnShelf(shelf.id).length} books
              </p>
              <h2 className="mt-2 text-2xl font-medium">{shelf.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#b7b0a6]">
                {shelf.blurb}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </StudioShell>
  );
}
