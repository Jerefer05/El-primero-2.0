import type { ReactNode } from "react";

// Marco común para las páginas legales (arrepentimiento, cambios, privacidad).
export default function LegalPage({
  kicker,
  title,
  intro,
  children,
}: {
  kicker: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10 text-center">
        <p className="mb-4 text-xs tracking-[0.22em] text-[#2E2E2E]/70 uppercase">
          {kicker}
        </p>
        <h1 className="title-soft font-serif text-4xl md:text-5xl">{title}</h1>
        {intro && (
          <div className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#2E2E2E]/75">
            {intro}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h2 className="font-serif text-2xl text-[#6E6353]">{title}</h2>
      <div className="space-y-3 text-sm leading-7 text-[#2E2E2E]/85">
        {children}
      </div>
    </div>
  );
}

export function LegalCard({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-10 rounded-3xl border border-white/50 bg-white/40 p-6 shadow-whisper backdrop-blur-sm sm:p-10">
      {children}
    </div>
  );
}
