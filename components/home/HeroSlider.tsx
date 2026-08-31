"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_SLIDES } from "@/data/campaigns";
import { cn } from "@/lib/utils";

const INTERVAL = 6500;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    // Hareket azaltma tercihinde otomatik geçişi kapat
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    timer.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, INTERVAL);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [paused]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Öne çıkan kampanyalar"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line sm:aspect-[2/1] lg:aspect-auto lg:h-[420px]"
    >
      {HERO_SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} / ${HERO_SLIDES.length}`}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            i === index ? "opacity-100" : "pointer-events-none opacity-0",
          )}
        >
          {/* Zemin gradyanı */}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(115deg, ${slide.from}, ${slide.to})` }}
          />
          {/* Sağda kapak görseli */}
          <div className="absolute inset-y-0 right-0 w-[68%]">
            <Image
              src={slide.image}
              alt=""
              fill
              priority={i === 0}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center"
            />
          </div>
          {/* Soldan karartma — metnin okunabilir kalması için, görseli boğmadan.
              Mobilde metin görselin üstüne bindiği için perde biraz daha güçlü;
              sm ve üzerinde açılıp görsele yer bırakıyor. */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#07060f] from-10% via-[#07060f]/70 via-40% to-transparent to-70%
                       sm:from-[#07060f]/95 sm:from-5% sm:via-[#07060f]/45 sm:via-38% sm:to-transparent sm:to-62%"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07060f]/45 to-transparent to-42% sm:from-[#07060f]/30 sm:to-35%" />

          {/* İçerik */}
          <div className="relative flex h-full max-w-xl flex-col justify-center gap-3 p-6 sm:gap-4 sm:p-10">
            <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
              {slide.eyebrow}
            </span>
            <h2 className="text-3xl leading-[1.05] text-white sm:text-5xl">{slide.title}</h2>
            <p className="max-w-md text-[13px] leading-relaxed text-white/75 sm:text-[15px]">
              {slide.subtitle}
            </p>
            <Link
              href={slide.cta.href}
              tabIndex={i === index ? 0 : -1}
              className="group mt-1 inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#0b0a18] transition-all hover:gap-3 hover:bg-white/90"
            >
              {slide.cta.label}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      ))}

      {/* Oklar — sağ altta, metnin üstüne binmeyecek şekilde */}
      <div className="absolute bottom-4 right-4 hidden gap-2 sm:flex">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Önceki kampanya"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-black/70"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Sonraki kampanya"
          className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-black/70"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Göstergeler */}
      <div className="absolute bottom-4 left-6 flex gap-1.5 sm:left-10">
        {HERO_SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`${i + 1}. kampanyaya git`}
            aria-current={i === index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-8 bg-white" : "w-3 bg-white/35 hover:bg-white/60",
            )}
          />
        ))}
      </div>
    </section>
  );
}
