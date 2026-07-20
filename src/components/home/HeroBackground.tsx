"use client";

/** 4K hero background — full width, direct static files (no Next.js optimizer). */
const HERO_VERSION = "4k-v2";

export function HeroBackground() {
  const webpSrc = `/images/therapy-room-user-hd.webp?v=${HERO_VERSION}`;
  const jpgSrc = `/images/therapy-room-user-hd.jpg?v=${HERO_VERSION}`;

  return (
    <div className="absolute inset-0" aria-hidden>
      <picture>
        <source
          srcSet={`${webpSrc} 3840w`}
          type="image/webp"
          sizes="100vw"
        />
        <img
          src={jpgSrc}
          srcSet={`${jpgSrc} 3840w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </picture>
    </div>
  );
}
