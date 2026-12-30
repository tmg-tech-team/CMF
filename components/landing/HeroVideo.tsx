"use client";

import { useRef } from "react";
import Image from "next/image";

/** The video loads only when someone presses play, which saves visitors' data. */
export default function HeroVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    videoRef.current?.play().catch(() => {});
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Play video: ${title}`}
        className="group relative block size-full cursor-pointer overflow-hidden rounded-full bg-white shadow-2xl shadow-indigo/20"
      >
        <Image src={poster} alt="" fill unoptimized loading="eager" className="object-cover object-[50%_30%]" />
        <span className="absolute inset-0 bg-night/20 transition-colors group-hover:bg-night/35" />
        <span className="absolute top-[74%] left-1/2 grid size-18 -translate-1/2 place-items-center rounded-full bg-white text-indigo shadow-xl transition-transform group-hover:scale-110 motion-reduce:transition-none">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 size-8 fill-current">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z" />
          </svg>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={title}
        onClose={() => videoRef.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-w-[92vw] overflow-visible bg-transparent backdrop:bg-ink/85"
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="mb-3 ml-auto block min-h-11 cursor-pointer rounded-full bg-white px-6 font-semibold text-ink"
        >
          Close
        </button>
        <video ref={videoRef} src={src} controls playsInline preload="none" className="max-h-[78dvh] max-w-full rounded-3xl" />
      </dialog>
    </>
  );
}
