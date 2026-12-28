"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import StudioShell from "@/components/studio/StudioShell";
import {
  booksOnShelf,
  iaReadUrl,
  shelfById,
  type LibraryShelfId,
} from "@/lib/library/catalog";
import { studioArt } from "@/lib/house-art";

export default function LibraryShelfPage() {
  const params = useParams();
  const id = String(params.shelf || "");
  const shelf = shelfById(id);

  if (!shelf) {
    return (
      <StudioShell title="Stacks" hero="/house/lum-hero-house.jpg">
        <p className="text-[#b7b0a6]">That shelf is not in the catalog yet.</p>
        <Link href="/library" className="mt-4 inline-block text-[#b4aee0]">
          All shelves
        </Link>
      </StudioShell>
    );
  }

  const books = booksOnShelf(shelf.id as LibraryShelfId);

  return (
    <StudioShell
      title={shelf.title}
      hero={studioArt(shelf.practiceHref || "/library")}
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#b4aee0]">
        {shelf.kicker} · public domain
      </p>
      <p className="mb-4 max-w-2xl text-[#b7b0a6]">{shelf.blurb}</p>
      <div className="mb-8 flex flex-wrap gap-2">
        <Link
          href="/library"
          className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
        >
          All shelves
        </Link>
        {shelf.practiceHref ? (
          <Link
            href={shelf.practiceHref}
            className="rounded-full bg-[#8b85d1] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white"
          >
            Practice in the house
          </Link>
        ) : null}
      </div>
      <div className="grid gap-4">
        {books.map((book) => (
          <article
            key={book.id}
            className="rounded-2xl border border-[#524e48] bg-[#3a3733] p-5"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#b4aee0]">
              {book.year} · Internet Archive
            </p>
            <h2 className="mt-2 text-xl font-medium">{book.title}</h2>
            <p className="mt-1 text-sm text-[#eee9e1]">{book.author}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#b7b0a6]">
              {book.blurb}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={book.pdf}
                className="rounded-full bg-[#8b85d1] px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white"
              >
                Download PDF
              </a>
              <a
                href={iaReadUrl(book.ia)}
                className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
              >
                Read on Archive.org
              </a>
              {book.practiceHref ? (
                <Link
                  href={book.practiceHref}
                  className="rounded-full border border-[#524e48] px-4 py-2 text-sm"
                >
                  Related room
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </StudioShell>
  );
}
