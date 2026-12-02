import Link from "next/link";
import FitText from "./partials/FitText";

export default function Hero() {
  return (
    // 7rem = topbar (2.25rem) + navbar (4.75rem)
    <section className="relative isolate flex min-h-[calc(100dvh-7rem)] flex-col overflow-hidden bg-zinc-950 text-white">
      {/* Background video */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <video
          className="h-full w-full object-cover motion-reduce:hidden"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="medias/images/hero-poster.jpg"
        >
          <source src="medias/videos/hero.webm" type="video/webm" />
        </video>

        {/* Overlays keep the text readable over any footage */}
        <div className="absolute inset-0 bg-zinc-950/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      </div>

      {/* Bottom-aligned, full-width content */}
      <div className="mt-auto flex w-full flex-col gap-2 pb-3 sm:pb-4">
        {/* Tagline */}
        <p className="px-4 text-lg font-medium text-zinc-200 sm:px-6 sm:text-2xl md:text-3xl">
          Web design &amp; development studio
        </p>

        {/* Slogan: edge to edge */}
        <div className="w-full px-1 sm:px-2">
          <FitText className="font-bold tracking-tight text-white">
            Code that looks <span className="text-primary">good</span>
          </FitText>
        </div>

        {/* CTA bar */}
        <div className="w-full px-4 sm:px-6">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-primary px-5 py-3 text-primary-ink sm:px-7 sm:py-4">
            <p className="text-base font-semibold sm:text-2xl md:text-3xl">
              Have a project in mind? Let&apos;s talk.
            </p>
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800 sm:px-6"
            >
              Get in touch
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
