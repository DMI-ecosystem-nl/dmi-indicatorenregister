import type { Metadata } from "next";
import { Check } from "lucide-react";
import { GeschiktheidBadge } from "@/components/geschiktheid-badge";
import { IndicatorTypeChain } from "@/components/indicator-type-chain";
import { Container, PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { TypeByDomainChart } from "@/components/type-by-domain-chart";
import { geschiktheidOrder } from "@/data/taxonomy";
import { formatDate } from "@/lib/format";
import { meta, totals } from "@/lib/selectors";

export const metadata: Metadata = { title: "Proces & methodiek" };

const STEPS = [
  { title: "Startpunt: Blauwdruk G40", text: "Lijst met beleidsacties voor slimme duurzame verstedelijking en mobiliteitsvernieuwing." },
  { title: "Fase I: Vertaling beleidsacties", text: "Welke doelen zijn er, hoe adresseren we die en welke eenheden zijn nodig?" },
  { title: "Fase II: Inventarisatie", text: "Welke beschikbare, bestaande indicatoren voldoen aan de monitoringsbehoefte?" },
  { title: "Fase III: Matching", text: "Welke bestaande indicator past het best bij de monitoringsbehoefte?" },
  { title: "Beoordeling", text: "Bestaande indicatoren beoordeeld op de criteria hieronder, met expertsessies per domein." },
  {
    title: "Indicatorenregister",
    text: `${totals.questionsGeschikt} monitoringsbehoeften, ${totals.counts.goed} geschikte indicatoren, ${totals.counts.gewenst} gewenste indicatoren.`,
  },
];

const CRITERIA = [
  { title: "Openbaarheid van data", text: "Is de data openbaar?" },
  { title: "Toegankelijkheid van data", text: "Is de data vrij te gebruiken?" },
  {
    title: "Updatefrequentie",
    text: "Bij voorkeur minstens eens per twee jaar. De laatste update is in ieder geval niet ouder dan vijf jaar.",
  },
  { title: "Dekking", text: "Voor alle zones in Nederland is data beschikbaar." },
  { title: "Historie", text: "Bij voorkeur zijn er historische informatiepunten." },
  {
    title: "Laagste beschikbare schaalniveau",
    text: "Minstens gemeente. Soms is een hoger schaalniveau genoeg, bijvoorbeeld bij regio-overstijgende kwesties zoals netcapaciteit.",
  },
];

export default function MethodiekPage() {
  const timeline = [
    ...meta.timeline.map((t) => ({ ...t, future: false })),
    { date: meta.versionDate, title: `Versie ${meta.version} van het register`, future: false },
    { date: "2026-12-02", title: "Oplevering versie 1.0 indicatorenregister en dashboard", future: true },
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader
        crumbs={[{ label: "Proces & methodiek" }]}
        eyebrow="Verantwoording"
        title="Hoe het register tot stand komt"
        description={meta.intro.split("\n\n")[1]}
      />
      <Container className="space-y-16 py-10">
        <section>
          <h2 className="mb-5 font-heading text-xl font-semibold text-dmi-navy">Van beleid naar indicator</h2>
          <ol className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.08} className="relative h-full rounded-xl border border-border bg-white p-4 shadow-dmi-sm">
                  <span className="flex size-8 items-center justify-center rounded-full bg-dmi-navy font-heading text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-heading font-semibold text-dmi-navy">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 font-heading text-xl font-semibold text-dmi-navy">Beoordelingscriteria</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {CRITERIA.map((c) => (
                <li key={c.title} className="flex gap-2 rounded-lg border border-border bg-white px-3 py-2.5 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#2f7d4f]" />
                  <span>
                    <span className="block font-medium text-dmi-navy">{c.title}</span>
                    <span className="block text-muted-foreground">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-1 font-heading text-xl font-semibold text-dmi-navy">Geschiktheid</h2>
            <p className="mb-4 text-sm text-muted-foreground">
              Elke indicator kreeg een van deze vier beoordelingen. Het register bevat de indicatoren met ‘Geschikt’
              en ‘Gewenst’.
            </p>
            <dl className="space-y-3">
              {geschiktheidOrder.map((g) => (
                <div key={g} className="flex gap-3 rounded-lg border border-border bg-white p-3">
                  <dt className="w-24 shrink-0">
                    <GeschiktheidBadge value={g} size="md" />
                  </dt>
                  <dd className="text-sm">{meta.geschiktheidDefinitions[g]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-semibold text-dmi-navy">Indicatortypen: van inputs tot impacts</h2>
          <p className="mb-5 max-w-3xl text-sm text-muted-foreground">
            Elke indicator heeft een type. Van links naar rechts gaat het van beleid, via de fysieke leefomgeving, naar
            de samenleving. Per type: de vraag die het beantwoordt, een voorbeeld en het aantal indicatoren in het
            register.
          </p>
          <IndicatorTypeChain />
        </section>

        <section>
          <h2 className="mb-1 font-heading text-xl font-semibold text-dmi-navy">Indicatortypen per DMI-domein</h2>
          <p className="mb-5 max-w-3xl text-sm text-muted-foreground">
            Per domein het aandeel van elk indicatortype. Zo zie je in welke domeinen het register vooral outputs meet,
            en waar ook het effect op mensen (outcomes en impacts) in beeld is.
          </p>
          <TypeByDomainChart />
        </section>

        <section>
          <h2 className="mb-6 font-heading text-xl font-semibold text-dmi-navy">Tijdlijn 2026</h2>
          <ol className="relative ml-3 border-l-2 border-dmi-blue-200">
            {timeline.map((t, i) => (
              <Reveal as="li" key={`${t.date}-${i}`} delay={Math.min(i, 6) * 0.04} className="relative mb-5 pl-6">
                  <span
                    className={
                      t.future
                        ? "absolute -left-[9px] top-1 size-4 rounded-full border-2 border-dmi-gold bg-white"
                        : "absolute -left-[9px] top-1 size-4 rounded-full border-2 border-white bg-dmi-navy"
                    }
                  />
                  <p className="dmi-tag text-[11px] text-dmi-blue">{formatDate(t.date)}</p>
                  <p className={t.future ? "font-medium text-dmi-navy" : "text-sm text-foreground/90"}>{t.title}</p>
              </Reveal>
            ))}
          </ol>
        </section>
      </Container>
    </>
  );
}
