export default function Topbar() {
  return (
    <div className="bg-zinc-950 text-xs text-zinc-300">
      <div className="mx-auto flex h-9 max-w-8xl items-center justify-between px-4 sm:px-7 lg:px-9">
        <p className="hidden items-center gap-2 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Available for new projects
        </p>

        <div className="flex w-full items-center justify-between gap-6 sm:w-auto sm:justify-end">
          <a
            href="mailto:hello@example.com"
            className="transition-colors hover:text-primary"
          >
            hello@example.com
          </a>
          <a
            href="tel:+420000000000"
            className="transition-colors hover:text-primary"
          >
            +420 000 000 000
          </a>
        </div>
      </div>
    </div>
  );
}
