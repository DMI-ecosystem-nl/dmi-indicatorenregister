import Link from "next/link";
import { domains, indicatorTypeGroups, indicatorTypes, type IndicatorTypeGroup } from "@/data/taxonomy";
import { typeCountsByDomain } from "@/lib/selectors";

const pct = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0);
const TICKS = [0, 25, 50, 75, 100];
const GROUPS = Object.keys(indicatorTypeGroups) as IndicatorTypeGroup[];

/**
 * Indicator types per DMI domain (TNO figure, slide 2): one 100% bar per domain,
 * split by indicator type. Each indicator counts once, under its hoofddomein.
 * Hover a part for name, count and share; the table below holds every value.
 */
export function TypeByDomainChart() {
  const rows = typeCountsByDomain();

  return (
    <figure className="space-y-4">
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs" aria-label="Legenda indicatortypen">
        {GROUPS.map((g) => (
          <li key={g} className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-dmi-navy">{indicatorTypeGroups[g].label}</span>
            {indicatorTypes
              .filter((t) => t.group === g)
              .map((t) => (
                <span key={t.value} className="inline-flex items-center gap-1.5 text-foreground">
                  <span className="size-2.5 rounded-sm" style={{ backgroundColor: t.color }} aria-hidden />
                  {t.value}. {t.label}
                </span>
              ))}
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-[minmax(7rem,12rem)_minmax(0,1fr)_2.5rem] items-center gap-x-3 gap-y-2.5">
        {rows.map((r) => (
          <div key={r.code} className="contents">
            <Link
              href={`/domeinen/${domains[r.code].slug}`}
              className="truncate text-right text-sm text-dmi-navy hover:underline"
            >
              {r.code}. {domains[r.code].short}
            </Link>
            <div className="relative h-5">
              <div
                className="flex h-full w-full gap-[2px]"
                role="img"
                aria-label={`${domains[r.code].label}: ${r.types
                  .filter((t) => t.count)
                  .map((t) => `${t.type.label} ${t.count} (${pct(t.count, r.total)}%)`)
                  .join(", ")}`}
              >
                {r.types
                  .filter((t) => t.count > 0)
                  .map((t) => (
                    <div
                      key={t.type.value}
                      title={`${domains[r.code].short} · ${t.type.value}. ${t.type.label}: ${t.count} van ${r.total} (${pct(t.count, r.total)}%)`}
                      className="h-full first:rounded-l-[4px] last:rounded-r-[4px] hover:opacity-80"
                      style={{ width: `${(t.count / r.total) * 100}%`, backgroundColor: t.type.color }}
                    />
                  ))}
              </div>
            </div>
            <span className="text-xs text-muted-foreground tabular-nums">{r.total}</span>
          </div>
        ))}
        <span />
        <div className="relative h-4 text-[11px] text-muted-foreground tabular-nums" aria-hidden>
          {TICKS.map((t) => (
            <span
              key={t}
              className="absolute top-0 -translate-x-1/2 first:translate-x-0 last:-translate-x-full"
              style={{ left: `${t}%` }}
            >
              {t}%
            </span>
          ))}
        </div>
        <span className="text-[11px] text-muted-foreground">n</span>
      </div>

      <figcaption className="text-xs text-muted-foreground">
        Aandeel van elk indicatortype per domein. Elke indicator telt één keer mee, bij het hoofddomein. Beweeg over een
        deel voor het aantal; n is het aantal indicatoren in het domein.
      </figcaption>

      <details className="rounded-lg border border-border bg-white text-sm">
        <summary className="cursor-pointer px-3 py-2 text-dmi-blue">Toon als tabel</summary>
        <div className="overflow-x-auto border-t border-border">
          <table className="w-full min-w-[720px] text-xs tabular-nums">
            <thead className="bg-dmi-blue-050 text-muted-foreground">
              <tr>
                <th className="px-2 py-1.5 text-left font-medium">Domein</th>
                {indicatorTypes.map((t) => (
                  <th key={t.value} className="px-2 py-1.5 text-right font-medium" title={t.label}>
                    {t.value}. {t.label}
                  </th>
                ))}
                <th className="px-2 py-1.5 text-right font-medium">Totaal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((r) => (
                <tr key={r.code}>
                  <td className="px-2 py-1.5 text-dmi-navy">
                    {r.code}. {domains[r.code].short}
                  </td>
                  {r.types.map((t) => (
                    <td key={t.type.value} className="px-2 py-1.5 text-right">
                      {t.count || <span className="text-muted-foreground/50">–</span>}
                    </td>
                  ))}
                  <td className="px-2 py-1.5 text-right font-medium">{r.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
