"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { CONTRACT_ADDRESS, dexScreener, swatchImages } from "./swatch-config";

const navItems = [
  ["About", "#about"],
  ["Meme", "#meme"],
  ["Token", "#token"],
  ["How To Buy", "#buy"],
  ["Gallery", "#gallery"],
  ["Chart", "#chart"]
] as const;

const memeCards = [
  {
    title: "THE WATCHER",
    text: "Always watching the chart.",
    image: swatchImages.memeCards[0],
    color: "bg-[#fde047]"
  },
  {
    title: "THE BUYER",
    text: "Saw one meme and aped instantly.",
    image: swatchImages.memeCards[1],
    color: "bg-[#60a5fa]"
  },
  {
    title: "THE FUMBLER",
    text: "Sold too early and now refreshes every 5 seconds.",
    image: swatchImages.memeCards[2],
    color: "bg-[#fb7185]"
  },
  {
    title: "THE BELIEVER",
    text: "Knows the timeline moves before the chart does.",
    image: swatchImages.memeCards[3],
    color: "bg-[#4ade80]"
  }
];

function SwatchImage({
  src,
  alt,
  fit = "cover",
  imageClassName = "",
  priority = false,
  sizes,
  fallbackLabel = "SWATCH"
}: {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
  imageClassName?: string;
  priority?: boolean;
  sizes: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-white p-5 text-center">
        <div className="rounded-md border-4 border-dashed border-black bg-[#fde047] px-4 py-3 shadow-chunkSm">
          <p className="poster-title text-3xl leading-none">{fallbackLabel}</p>
          <p className="mt-1 text-xs font-black uppercase">Image missing</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={`rounded-sm ${fit === "contain" ? "object-contain p-3" : "object-cover"} ${imageClassName}`}
    />
  );
}

const marqueePhrases = ["SWATCH", "TRENDING MEME ENERGY", "COPY THE CA", "SEND IT", "THE TIMELINE IS WATCHING", "SWATCH SEASON"] as const;

function CopyButton({ label = "Copy CA", className = "" }: { label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copyAddress() {
    await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  }

  return (
    <button
      type="button"
      onClick={copyAddress}
      className={`thick-border bg-[#fde047] px-5 py-3 font-black uppercase shadow-chunkSm transition hover:-translate-y-1 hover:shadow-chunk ${className}`}
    >
      {copied ? "Copied!" : label}
    </button>
  );
}

function ChunkButton({
  children,
  href,
  variant = "yellow",
  external = false
}: {
  children: React.ReactNode;
  href: string;
  variant?: "yellow" | "blue" | "black" | "green";
  external?: boolean;
}) {
  const variants = {
    yellow: "bg-[#fde047] text-black",
    blue: "bg-[#38bdf8] text-black",
    black: "bg-black text-white",
    green: "bg-[#4ade80] text-black"
  };

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`thick-border inline-flex min-h-12 items-center justify-center px-6 py-3 text-center font-black uppercase shadow-chunkSm transition hover:-translate-y-1 hover:shadow-[9px_9px_0_#050505] ${variants[variant]}`}
    >
      {children}
    </a>
  );
}

function CaBox({ compact = false }: { compact?: boolean }) {
  return (
    <div className="thick-border flex flex-col gap-3 bg-white p-3 shadow-chunkSm sm:flex-row sm:items-center">
      <code className={`copy-fit flex-1 font-mono text-sm font-black ${compact ? "sm:text-sm" : "sm:text-base"}`}>
        {CONTRACT_ADDRESS}
      </code>
      <CopyButton className="shrink-0" />
    </div>
  );
}

function SectionTitle({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="mb-8">
      {kicker ? (
        <p className="mb-2 inline-block border-4 border-black bg-[#fb7185] px-3 py-1 font-black uppercase shadow-chunkSm">
          {kicker}
        </p>
      ) : null}
      <h2 className="poster-title text-5xl leading-none sm:text-6xl lg:text-7xl">{title}</h2>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const buyUrl = dexScreener.pairUrl;

  return (
    <main>
      <header className="sticky top-0 z-50 border-b-[3px] border-black bg-white/95 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[76px] sm:px-6">
          <a href="#top" className="poster-title text-[1.7rem] leading-none sm:text-[2rem]">
            SWATCH
          </a>
          <div className="hidden items-center gap-5 lg:flex">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="text-[0.78rem] font-black uppercase tracking-normal hover:underline">
                {label}
              </a>
            ))}
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-[3px] border-black bg-black px-5 py-3 text-[0.8rem] font-black uppercase text-white shadow-[4px_4px_0_#050505] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#050505]"
            >
              Buy
            </a>
          </div>
          <button
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center border-[3px] border-black bg-[#fde047] font-black shadow-[4px_4px_0_#050505] lg:hidden"
          >
            {menuOpen ? "X" : "="}
          </button>
        </nav>
        {menuOpen ? (
          <div className="border-t-4 border-black bg-white px-4 py-4 lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-3">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="thick-border bg-[#f8fafc] px-4 py-3 font-black uppercase shadow-chunkSm"
                >
                  {label}
                </a>
              ))}
              <a
                href={buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="thick-border bg-black px-4 py-3 text-center font-black uppercase text-white shadow-chunkSm transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#050505]"
              >
                Buy
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <section id="top" className="relative overflow-hidden px-4 py-8 sm:px-6 lg:py-14">
        <div className="absolute right-8 top-28 hidden rotate-[8deg] border-4 border-black bg-[#fb7185] px-4 py-2 font-black shadow-chunkSm lg:block">
          REFRESHING...
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1fr_.96fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <p className="mb-4 inline-flex items-center gap-2 border-4 border-black bg-[#38bdf8] px-4 py-2 font-black uppercase shadow-chunkSm">
              <span className="size-3 animate-blink rounded-full bg-red-600" />
              Internet chaos, now on-chain.
            </p>
            <h1 className="poster-title text-[5rem] leading-[.8] sm:text-[8rem] lg:text-[11rem]">SWATCH</h1>
            <p className="mt-5 max-w-2xl text-2xl font-black leading-tight sm:text-3xl">
              The meme the timeline could not stop watching.
            </p>
            <div className="mt-6 max-w-3xl">
              <CaBox />
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <ChunkButton href={buyUrl} variant="yellow" external>
                Buy Now
              </ChunkButton>
              <ChunkButton href="#chart" variant="blue">
                View Chart
              </ChunkButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: -1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="thick-border relative mx-auto h-[390px] w-full max-w-[520px] rotate-[0.5deg] overflow-hidden rounded-md bg-white shadow-[8px_8px_0_#050505] sm:h-[500px] lg:h-[610px] lg:max-w-[560px]">
              <SwatchImage
                src={swatchImages.hero}
                alt="SWATCH meme hero"
                fit="cover"
                imageClassName="h-full w-full p-0"
                priority
                sizes="(min-width: 1024px) 45vw, 95vw"
              />
            </div>
            <motion.div
              animate={{ y: [0, -6, 0], rotate: [-3, 1, -3] }}
              whileHover={{ y: -6, rotate: 0 }}
              transition={{ duration: 3.4, repeat: Infinity }}
              className="absolute -right-1 top-6 aspect-square w-[78px] overflow-hidden rounded-md border-[3px] border-black bg-white p-1 shadow-[4px_4px_0_#050505] sm:w-[96px] lg:-right-3 lg:top-8 lg:w-[118px]"
            >
              <SwatchImage
                src={swatchImages.floating.topRight}
                alt="Floating SWATCH sticker"
                fit="cover"
                imageClassName="p-0"
                sizes="(min-width: 1024px) 118px, (min-width: 640px) 96px, 78px"
                fallbackLabel="2"
              />
            </motion.div>
            <motion.div
              animate={{ y: [0, 7, 0], rotate: [3, -1, 3] }}
              whileHover={{ y: -4, rotate: 0 }}
              transition={{ duration: 3.9, repeat: Infinity }}
              className="absolute -left-1 bottom-10 aspect-square w-[76px] overflow-hidden rounded-md border-[3px] border-black bg-white p-1 shadow-[4px_4px_0_#050505] sm:w-[94px] lg:-left-5 lg:bottom-12 lg:w-[112px]"
            >
              <SwatchImage
                src={swatchImages.floating.bottomLeft}
                alt="Floating SWATCH sticker"
                fit="cover"
                imageClassName="p-0"
                sizes="(min-width: 1024px) 112px, (min-width: 640px) 94px, 76px"
                fallbackLabel="3"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section aria-label="SWATCH marquee" className="overflow-hidden border-y-4 border-black bg-black py-3 text-white">
        <div className="flex w-max animate-marquee whitespace-nowrap poster-title text-3xl">
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="flex shrink-0 gap-8 pr-8">
              {[...marqueePhrases, ...marqueePhrases, ...marqueePhrases].map((phrase, phraseIndex) => (
                <span key={`${groupIndex}-${phraseIndex}-${phrase}`} className="px-2">
                  {phrase}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <SectionTitle kicker="About" title="WHAT IS SWATCH?" />
          <div className="thick-border bg-white p-6 shadow-chunk lg:p-10">
            <p className="max-w-[680px] text-2xl font-black leading-snug sm:text-3xl lg:leading-relaxed">
              SWATCH is the internet&apos;s latest luxury meme turned into a community-driven memecoin. Inspired by the viral Audemars Piguet &times; Swatch rumors dropping May 16, the timeline instantly turned the moment into a joke, a flex, and now a coin.
            </p>
          </div>
        </div>
      </section>

      <section id="meme" className="border-y-4 border-black bg-[#fde047] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle kicker="Meme Desk" title="THE CAST" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {memeCards.map((card, index) => (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className={`thick-border ${card.color} p-4 shadow-chunk transition hover:-translate-y-2`}
              >
                <div className="thick-border relative mb-4 aspect-square overflow-hidden rounded-md bg-white">
                  <SwatchImage
                    src={card.image}
                    alt={`${card.title} SWATCH meme`}
                    fit="cover"
                    imageClassName="p-0 object-center"
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 95vw"
                    fallbackLabel={card.title}
                  />
                </div>
                <h3 className="poster-title text-3xl">{card.title}</h3>
                <p className="mt-2 min-h-16 text-lg font-black leading-tight">{card.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="token" className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle kicker="Token" title="TOKEN BOARD" />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["Name", "SWATCH", "bg-[#fde047]"],
              ["Chain", "Solana", "bg-[#38bdf8]"],
              ["CA", CONTRACT_ADDRESS, "bg-[#fb7185]"],
              ["Community", "Meme powered", "bg-[#4ade80]"]
            ].map(([label, value, color]) => (
              <div key={label} className={`thick-border ${color} p-5 shadow-chunkSm`}>
                <p className="text-sm font-black uppercase">{label}</p>
                <p className="copy-fit mt-3 text-2xl font-black leading-tight">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 inline-block border-4 border-black bg-white px-4 py-3 font-black shadow-chunkSm">
            Always verify the contract address before trading.
          </p>
        </div>
      </section>

      <section id="buy" className="border-y-4 border-black bg-black px-4 py-16 text-white sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle kicker="How To Buy" title="GET SWATCH" />
          <div className="grid gap-4 lg:grid-cols-5">
            {[
              "Get a Solana wallet",
              "Fund it with SOL",
              "Paste the SWATCH CA",
              "Swap",
              "Join the timeline chaos"
            ].map((step, index) => (
              <div key={step} className="thick-border bg-white p-5 text-black shadow-chunkSm">
                <span className="poster-title text-6xl">{index + 1}</span>
                <p className="mt-4 min-h-16 text-xl font-black leading-tight">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <ChunkButton href={buyUrl} variant="yellow" external>
              Buy SWATCH
            </ChunkButton>
          </div>
        </div>
      </section>

      <section id="chart" className="px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <SectionTitle kicker="Chart" title="WATCH THE WATCH" />
          <div className="thick-border bg-white p-5 shadow-chunk lg:p-8">
            <div className="thick-border relative h-[460px] overflow-hidden rounded-md bg-white">
              {dexScreener.embedUrl ? (
                <iframe
                  title="SWATCH Dexscreener chart"
                  src={dexScreener.embedUrl}
                  className="h-full w-full"
                  loading="lazy"
                />
              ) : (
                <div className="grid h-full place-items-center bg-[#f8fafc] p-6 text-center">
                  <div>
                    <p className="poster-title text-5xl leading-none">Chart link coming soon</p>
                    <p className="mt-4 text-xl font-black">Paste the CA into your preferred Solana DEX tracker.</p>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-6 text-2xl font-black leading-tight">
              {dexScreener.pairUrl ? "Live chart powered by Dexscreener." : "Paste the CA into your preferred Solana DEX tracker."}
            </p>
            {dexScreener.pairUrl ? (
              <div className="mt-5">
                <ChunkButton href={dexScreener.pairUrl} variant="blue" external>
                  Open Dexscreener
                </ChunkButton>
              </div>
            ) : null}
            <div className="mt-5">
              <CaBox compact />
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="border-y-4 border-black bg-[#38bdf8] px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionTitle kicker="Gallery" title="MEME WALL" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {swatchImages.gallery.map((item, index) => (
              <motion.figure
                key={item.src}
                initial={{ opacity: 0, y: 18, rotate: index % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8, rotate: 0 }}
                className="thick-border bg-white p-3 shadow-chunk"
              >
                <div className="thick-border relative aspect-square overflow-hidden rounded-md bg-[#fde047]">
                  <SwatchImage
                    src={item.src}
                    alt={`${item.caption} SWATCH gallery image`}
                    fit="cover"
                    imageClassName="p-0 object-center"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 95vw"
                    fallbackLabel={item.caption}
                  />
                </div>
                <figcaption className="poster-title mt-3 text-3xl">{item.caption}</figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black px-4 py-10 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1.5fr_1fr]">
          <div>
            <p className="poster-title text-5xl">SWATCH</p>
            <p className="mt-3 font-black">Not financial advice.</p>
          </div>
          <div className="lg:pr-6">
            <p className="mb-2 font-black uppercase">CA</p>
            <code className="copy-fit block border-4 border-white bg-white p-3 font-mono text-sm font-black text-black">
              {CONTRACT_ADDRESS}
            </code>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-self-end">
            <a href="#" className="inline-flex min-h-10 w-full items-center justify-center border-[3px] border-white px-4 py-2 text-center text-sm font-black uppercase transition hover:-translate-y-0.5 hover:bg-white hover:text-black hover:shadow-[4px_4px_0_#3f3f46] sm:w-[150px]">
              X / Twitter
            </a>
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 w-full items-center justify-center border-[3px] border-white px-4 py-2 text-center text-sm font-black uppercase transition hover:-translate-y-0.5 hover:bg-white hover:text-black hover:shadow-[4px_4px_0_#3f3f46] sm:w-[150px]"
            >
              Buy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
