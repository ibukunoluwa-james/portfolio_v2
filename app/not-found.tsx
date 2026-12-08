import Link from "next/link";
import { buttonClass } from "./_components/ui";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-svh place-items-center px-5">
      <div className="max-w-xl">
        <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">Error 404</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
          That page doesn&apos;t exist.
        </h1>
        <p className="mt-5 text-lg text-muted">
          The link may be out of date. Everything lives on one page, so head back and pick a section.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonClass.primary}>Back to home</Link>
          <Link href="/#contact" className={buttonClass.secondary}>Get in touch</Link>
        </div>
      </div>
    </main>
  );
}
