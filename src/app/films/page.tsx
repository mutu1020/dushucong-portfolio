import type { Metadata } from "next";
import Link from "next/link";
import { FilmGrid } from "@/components/film-grid";

export const metadata: Metadata = {
  title: "AIGC作品短片",
};

export default function FilmsPage() {
  return (
    <main className="min-h-screen bg-[#F2EFE9] text-[#1C1B19]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <Link href="/#works" className="font-mono text-[11px] tracking-[0.18em] text-[#3F3D39]">
          ← 杜书从
        </Link>
        <h1 className="mt-6 text-3xl text-[#1C1B19] sm:text-4xl">《AIGC作品短片》</h1>
        <div className="mt-8">
          <FilmGrid />
        </div>
      </div>
    </main>
  );
}
