import { ArrowRight } from "lucide-react";
import { indicatorTypeGroups, indicatorTypeScales, type IndicatorTypeGroup } from "@/data/taxonomy";
import { typeCounts } from "@/lib/selectors";
import { cn } from "@/lib/utils";

const CHAIN_GROUPS: { group: IndicatorTypeGroup; span: string; tone: string; line: string }[] = [
  { group: "beleid", span: "col-span-2", tone: "bg-[#fbeee4] text-[#8a3a0d]", line: "border-[#c25e22]" },
  { group: "fysiek", span: "col-span-2", tone: "bg-[#e9f4e4] text-[#1f5e30]", line: "border-[#3d8a4c]" },
  { group: "samenleving", span: "col-span-5", tone: "bg-[#e9eefb] text-[#1f3a8f]", line: "border-[#3a62d6]" },
];

/**
 * The indicator chain from inputs to impacts (TNO figure, slide 1): per type the
 * question it answers, an example and the number of indicators in the register.
 * Context indicators sit outside the chain and are shown apart.
 */
export function IndicatorTypeChain() {
  const counts = typeCounts();
  const context = counts.find((c) => c.type.group === "context");
  const chain = counts.filter((c) => c.type.group !== "context");

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[1080px] space-y-2">
          <ol className="grid grid-cols-9 gap-2">
            {chain.map(({ type: t, count }, i) => (
              <li key={t.value} className="relative flex min-w-0 flex-col rounded-xl border border-border bg-white hyphens-auto break-words">
                <div
                  className="flex min-h-14 flex-col justify-center rounded-t-[11px] px-3 py-2"
                  style={{ backgroundColor: t.color, color: t.ink }}
                >
                  <span className="text-[10px] font-medium tabular-nums opacity-80">{t.value}</span>
                  <span className="font-heading text-sm font-semibold leading-tight">{t.label}</span>
                </div>
                {i < chain.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-[13px] top-[1.3rem] z-10 size-4 rounded-full bg-white text-muted-foreground"
                  />
                )}
                <div className="flex flex-1 flex-col px-3 py-3">
                  {t.en !== t.label && <span className="text-[10px] italic text-muted-foreground">{t.en}</span>}
                  <span className="text-[13px] font-semibold leading-snug text-dmi-navy">{t.question}</span>
                  <span className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{t.example}</span>
                  <span className="mt-auto pt-3 text-[11px] text-muted-foreground">
                    <strong className="font-heading text-base text-dmi-navy tabular-nums">{count}</strong>{" "}
                    {count === 1 ? "indicator" : "indicatoren"}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-9 gap-2">
            {CHAIN_GROUPS.map((g) => (
              <div key={g.group} className={cn(g.span, "rounded-xl px-3 pb-2.5 text-center", g.tone)}>
                <div className={cn("mx-1 h-2.5 rounded-b-lg border-x-2 border-b-2", g.line)} />
                {indicatorTypeGroups[g.group].note && (
                  <p className="mt-1.5 text-[11px]">({indicatorTypeGroups[g.group].note})</p>
                )}
                <p className="mt-1 font-heading text-base font-semibold">{indicatorTypeGroups[g.group].label}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-1.5 pt-2">
            {indicatorTypeScales.map(([from, to]) => (
              <li
                key={from}
                className="flex items-center justify-between rounded-lg bg-gradient-to-r from-[#fdf3ea] to-[#f6b98d] px-3 py-1.5 text-sm font-medium text-dmi-navy"
              >
                <span>{from}</span>
                <span>{to}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {context && (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="size-3 shrink-0 rounded-sm" style={{ backgroundColor: context.type.color }} aria-hidden />
          <span>
            <strong className="text-dmi-navy">0. Context</strong> valt buiten de keten:{" "}
            {context.type.description.toLowerCase()}. In het register:{" "}
            <strong className="text-dmi-navy tabular-nums">{context.count}</strong> indicatoren.
          </span>
        </p>
      )}
    </div>
  );
}
