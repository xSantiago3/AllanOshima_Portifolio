"use client";

import { useI18n } from "@/components/providers/I18nProvider";

import { modules } from "@/content/lab";

export function Lab() {
  const { locale, dict: { lab } } = useI18n();
  return (
    <section id="lab" className="relative mx-auto max-w-5xl px-6 py-28">
      <p className="font-pixel text-xs text-[var(--color-gold)]">{lab.kicker}</p>
      <h2 className="font-display text-gold-gradient mt-5 text-4xl sm:text-6xl">{lab.title}</h2>
      <p className="my-6 max-w-xl text-lg">{lab.intro}</p>
      {modules.map(([path, repo], i) => (
        <div key={lab.names[i]} className="flex items-center gap-4 border-t border-amber-200/20 py-5">
          <a className="flex-1 hover:text-amber-200" href={`/${path}/?lang=${locale}&step=${path === 'graph' ? 0 : i}`}>
            <strong className="text-lg">{lab.names[i]} ↗</strong>
            <p className="text-sm text-[var(--color-text-muted)]">{lab.steps[i]}</p>
          </a>
          <a className="text-sm text-[var(--color-gold)]" href={`https://github.com/xSantiago3/${repo}`}>{lab.source} ↗</a>
        </div>
      ))}
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn-gold" href={`/lab/?lang=${locale}`}>{lab.launch}</a>
        <a className="btn-ghost" href={`/graph/?lang=${locale}`}>{lab.graph}</a>
      </div>
      <details className="mt-6">
        <summary className="cursor-pointer text-[var(--color-gold)]">{lab.watch}</summary>
        <video controls muted playsInline preload="none" aria-label={lab.watch}
          className="mt-4 w-full rounded-xl" src={`/tour-${locale}.mp4`} />
      </details>
    </section>
  );
}
