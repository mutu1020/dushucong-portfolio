"use client";

import { useEffect, useState } from "react";
import { assetUrl } from "@/lib/base-path";

const boards = [
  { file: "/works/method-boards/01-ai-tools-efficiency.png", title: "AI工具提效" },
  { file: "/works/method-boards/02-project-case-library.png", title: "项目案例素材库" },
  { file: "/works/method-boards/03-short-video-sop.png", title: "短视频创作 SOP" },
  { file: "/works/method-boards/04-ip-brain-skill.png", title: "IP大脑 / Skill" },
] as const;

export function MethodBoards() {
  const [open, setOpen] = useState<(typeof boards)[number] | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <ul className="grid grid-cols-2 items-start gap-3 sm:gap-4 lg:grid-cols-4">
        {boards.map((board) => (
          <li key={board.file}>
            <figure>
              <button type="button" onClick={() => setOpen(board)} className="block w-full text-left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(board.file)}
                  alt={board.title}
                  className="h-auto w-full rounded-[1.15rem] ring-1 ring-black/10"
                />
              </button>
              <figcaption className="mt-3 text-sm text-[#f6eddf]">{board.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-[#050913]/88 p-4 sm:p-8"
          onClick={() => setOpen(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
            className="relative max-h-[92vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute right-2 top-2 z-10 grid size-9 place-items-center rounded-full border border-white/30 bg-[#050913]/70 font-mono text-sm text-[#f6eddf]"
              aria-label="关闭"
            >
              ×
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetUrl(open.file)}
              alt={open.title}
              className="mx-auto max-h-[92vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
