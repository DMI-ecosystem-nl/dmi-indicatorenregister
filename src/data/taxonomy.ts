// Hand-maintained display taxonomy: labels, order, icons and colours.
// The generator (scripts/extract-register.py) never touches this file.

import type { Actielijn, DomainCode, Geschiktheid, RegisterGeschiktheid } from "./types";

export interface DomainInfo {
  code: DomainCode;
  slug: string;
  label: string;
  short: string;
  /** lucide-react icon name, resolved in components/domain-icon.tsx */
  icon: string;
  description: string;
}

export const domainOrder: DomainCode[] = ["A", "B", "C", "D", "E", "F", "G", "H", "X"];

export const domains: Record<DomainCode, DomainInfo> = {
  A: {
    code: "A",
    slug: "bouwen",
    label: "Bouwen",
    short: "Bouwen",
    icon: "building-2",
    description:
      "Woningbouwopgave, transformatie van bestaande gebouwen, zero-emissie bouwen en natuurinclusief bouwen.",
  },
  B: {
    code: "B",
    slug: "ruimtelijke-ordening",
    label: "Ruimtelijke ordening en -inrichting",
    short: "Ruimtelijke ordening",
    icon: "map",
    description:
      "Dichtheid, functiemenging en nabijheid van voorzieningen: hoe de stad ruimtelijk is ingericht.",
  },
  C: {
    code: "C",
    slug: "verkeer-mobiliteit-logistiek",
    label: "Verkeer, mobiliteit en logistiek",
    short: "Mobiliteit",
    icon: "bike",
    description:
      "Modal split, fiets- en voetgangersinfrastructuur, autobezit, deelmobiliteit, laadinfrastructuur en parkeren.",
  },
  D: {
    code: "D",
    slug: "veiligheid",
    label: "Veiligheid",
    short: "Veiligheid",
    icon: "shield-check",
    description:
      "Sociale en verkeersveiligheid, externe veiligheid en waterveiligheid.",
  },
  E: {
    code: "E",
    slug: "gezondheid-welzijn",
    label: "Gezondheid en welzijn",
    short: "Gezondheid",
    icon: "heart-pulse",
    description:
      "Ervaren gezondheid, kwetsbare groepen, sociale cohesie, geluid, hittestress en luchtkwaliteit.",
  },
  F: {
    code: "F",
    slug: "energie-klimaat",
    label: "Energie en klimaat",
    short: "Energie & klimaat",
    icon: "zap",
    description:
      "Energielabels en -gebruik, warmtetransitie, netcongestie, energiearmoede, CO₂ en klimaatadaptatie.",
  },
  G: {
    code: "G",
    slug: "milieu-natuur-ecologie",
    label: "Milieu, natuur en ecologie",
    short: "Natuur",
    icon: "trees",
    description: "Groenkwaliteit, ecosysteemkwaliteit en connectiviteit van groen en blauw.",
  },
  H: {
    code: "H",
    slug: "circulariteit",
    label: "Circulariteit",
    short: "Circulariteit",
    icon: "recycle",
    description: "Huishoudelijk afval en circulair bouwen.",
  },
  X: {
    code: "X",
    slug: "context",
    label: "Context (overig)",
    short: "Context",
    icon: "users",
    description:
      "Contextgegevens zoals inwoners, huishoudens, inkomen, woningvoorraad en stedelijkheid.",
  },
};

export function domainBySlug(slug: string): DomainInfo | undefined {
  return Object.values(domains).find((d) => d.slug === slug);
}

// ---------------------------------------------------------------- geschiktheid

export const geschiktheidOrder: Geschiktheid[] = ["goed", "gewenst", "beperkt", "niet"];

/** The assessments in the register, in display and filter order. */
export const registerGeschiktheid: RegisterGeschiktheid[] = ["goed", "gewenst"];

/** "goed" is called "Geschikt" on the site (the sources still say "Goed"). */
export const geschiktheidLabels: Record<Geschiktheid, string> = {
  goed: "Geschikt",
  gewenst: "Gewenst",
  beperkt: "Beperkt",
  niet: "Niet",
};

/**
 * Validated with the dataviz palette validator (light, white surface): all
 * checks pass; "gewenst" sits below 3:1 so it always ships with a text label.
 */
export const geschiktheidColors: Record<Geschiktheid, string> = {
  goed: "#2f7d4f",
  gewenst: "#d39a1c",
  beperkt: "#bd5a26",
  niet: "#5b74b8",
};

/** Pale surface + ink pairs for badges. */
export const geschiktheidBadge: Record<Geschiktheid, { bg: string; fg: string }> = {
  goed: { bg: "#e4f2e0", fg: "#2b5a3a" },
  gewenst: { bg: "#fdeecd", fg: "#7a5410" },
  beperkt: { bg: "#f9e3d6", fg: "#8a3f17" },
  niet: { bg: "#e6ebf6", fg: "#3b4f86" },
};

// ---------------------------------------------------------------- Blauwdruk G40

export const actielijnOrder: Actielijn[] = ["A", "B", "C", "D", "E", "F"];

/**
 * Working titles — the Excel only carries the letter. To be confirmed against
 * the Blauwdruk G40 document.
 */
export const actielijnen: Record<Actielijn, { title: string; description: string }> = {
  A: {
    title: "Integrale, binnenstedelijke vernieuwing",
    description:
      "Binnenstedelijk en adaptief bouwen, met bereikbaarheid en de ontwerpprincipes als vertrekpunt.",
  },
  B: {
    title: "Ontwerpen op nabijheid en bereikbaarheid",
    description:
      "STOMP, fiets- en OV-netwerken, knooppunten, buurtcentra, laadinfrastructuur en digitalisering.",
  },
  C: {
    title: "Mobiliteitsvernieuwing",
    description:
      "Hubs, deelmobiliteit en MaaS, selectieve toegang, minder parkeerplaatsen en zero-emissie logistiek.",
  },
  D: {
    title: "Duurzaam en circulair bouwen",
    description:
      "Stikstofvrij en circulair bouwen, schone bouwlogistiek, energie en isolatie, gedeeld informatiebeeld.",
  },
  E: {
    title: "Groen, water en biodiversiteit",
    description:
      "Gemeenschappelijk groen, waterberging, natuurinclusief bouwen en het tegengaan van verstening.",
  },
  F: {
    title: "Betaalbaar wonen, bewoner centraal",
    description:
      "Betaalbare woningen, doorstroming, betrokkenheid van (toekomstige) bewoners en gedeelde voorzieningen.",
  },
};

// ---------------------------------------------------------------- indicator types

export type IndicatorTypeGroup = "context" | "beleid" | "fysiek" | "samenleving";

/**
 * Groups of the indicator chain (TNO, "Het Indicatorenregister v1.0, een overzicht").
 * Each group has its own hue; the types within a group step from light to dark.
 */
export const indicatorTypeGroups: Record<IndicatorTypeGroup, { label: string; note?: string }> = {
  context: { label: "Context" },
  beleid: { label: "Beleid" },
  fysiek: { label: "Fysieke leefomgeving" },
  samenleving: { label: "Samenleving", note: "koppeling mens en leefomgeving" },
};

export interface IndicatorTypeInfo {
  value: number;
  /** Dutch label, used in filters and on indicator pages. */
  label: string;
  /** Term in the TNO figure. */
  en: string;
  description: string;
  /** Question and example from the TNO figure (not given for context). */
  question?: string;
  example?: string;
  group: IndicatorTypeGroup;
  /**
   * Fill colour, from the DMI tokens: grey (context), gold (beleid), DMI green
   * (fysieke leefomgeving) and DMI blue to navy (samenleving). Per group one hue,
   * light to dark (ordinal ramps checked with the dataviz validator). Always shown
   * with the type name; never colour alone.
   */
  color: string;
  /** Text colour for a label printed inside a fill of this colour. */
  ink: string;
}

/** Indicator chain from context to impact (column Indicator_Type). */
export const indicatorTypes: IndicatorTypeInfo[] = [
  { value: 0, label: "Context", en: "Context", group: "context", color: "#9aa3b0", ink: "#1a1f29",
    description: "Achtergrondkenmerken van het gebied" },
  { value: 1, label: "Inputs", en: "Inputs", group: "beleid", color: "#e3a52b", ink: "#1a1f29",
    description: "Ingezette middelen en randvoorwaarden",
    question: "Wat wordt geïnvesteerd?", example: "Bijv. budget, personeel en politiek commitment." },
  { value: 2, label: "Activiteiten", en: "Activities", group: "beleid", color: "#8a5a12", ink: "#ffffff",
    description: "Wat er wordt gedaan",
    question: "Wat wordt gedaan (proces)?", example: "Bijv. aantal km gepland fietspad." },
  { value: 3, label: "Outputs", en: "Outputs", group: "fysiek", color: "#7fc27c", ink: "#1a1f29",
    description: "Directe resultaten van activiteiten",
    question: "Wat wordt opgeleverd?", example: "Bijv. hoeveelheid boomkroonbedekking." },
  { value: 4, label: "Omgevingstoestand", en: "Environmental state", group: "fysiek", color: "#4e6838", ink: "#ffffff",
    description: "Toestand van de fysieke leefomgeving",
    question: "Hoe is de leefomgeving?", example: "Bijv. concentraties luchtverontreiniging en geluidsniveaus." },
  { value: 5, label: "Blootstelling", en: "Exposure", group: "samenleving", color: "#86ade4", ink: "#1a1f29",
    description: "Mate waarin mensen worden blootgesteld",
    question: "In welke mate worden mensen blootgesteld?", example: "Bijv. % bewoners binnen 300 m van groen." },
  { value: 6, label: "Percepties", en: "Perceptions", group: "samenleving", color: "#5583c4", ink: "#ffffff",
    description: "Hoe bewoners hun omgeving ervaren",
    question: "Hoe ervaren mensen dit?", example: "Bijv. ervaren veiligheid en toegankelijkheid." },
  { value: 7, label: "Gedrag", en: "Behaviours", group: "samenleving", color: "#27538d", ink: "#ffffff",
    description: "Wat mensen doen",
    question: "Wat doen mensen?", example: "Bijv. aandeel verplaatsingen te voet of per fiets, of tijd buiten." },
  { value: 8, label: "Outcomes", en: "Outcomes", group: "samenleving", color: "#19365d", ink: "#ffffff",
    description: "Effecten op korte en middellange termijn",
    question: "Wat gebeurt er met mensen?", example: "Bijv. prevalentie van obesitas en astma." },
  { value: 9, label: "Impacts", en: "Impacts", group: "samenleving", color: "#0b1d36", ink: "#ffffff",
    description: "Maatschappelijke effecten op lange termijn",
    question: "Wat verandert er in de samenleving?", example: "Bijv. afname van gezondheidsverschillen." },
];

/** The three gradients under the chain: from inputs (left) to impacts (right). */
export const indicatorTypeScales: [string, string][] = [
  ["Direct effect", "Indirect effect"],
  ["Verandert snel", "Verandert langzaam"],
  ["Eén domein", "Meerdere domeinen"],
];

export function indicatorTypeLabel(value: number | null): string | null {
  if (value === null) return null;
  return indicatorTypes.find((t) => t.value === value)?.label ?? null;
}

// ---------------------------------------------------------------- spatial scale

export type Schaal =
  | "raster"
  | "gebouw"
  | "postcode"
  | "buurt"
  | "wijk"
  | "gemeente"
  | "provincie"
  | "landelijk"
  | "onbekend";

export const schaalOrder: Schaal[] = [
  "raster",
  "gebouw",
  "postcode",
  "buurt",
  "wijk",
  "gemeente",
  "provincie",
  "landelijk",
  "onbekend",
];

export const schaalLabels: Record<Schaal, string> = {
  raster: "Raster / punt",
  gebouw: "Gebouw",
  postcode: "Postcode (PC4/PC6)",
  buurt: "Buurt",
  wijk: "Wijk",
  gemeente: "Gemeente",
  provincie: "Provincie",
  landelijk: "Landelijk",
  onbekend: "Onbekend",
};

export const frequentieOrder = [
  "vaker dan jaarlijks",
  "jaarlijks",
  "eens per 2 tot eens per 5 jaar",
  "eens per 5 tot eens per 10 jaar",
  "minder vaak dan eens per 10 jaar",
  "onduidelijk",
];
