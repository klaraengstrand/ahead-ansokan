/** Varje faktapåstående på sidan bär ett id som måste finnas i claims.md. */
export type ClaimId = `C${number}`;

export interface Sourced<T = string> {
  text: T;
  claim: ClaimId;
}

export interface Evidence extends Sourced {
  /** Siffror från engstrandagency.com: visas som "egen uppgift". */
  selfReported?: boolean;
  href?: string;
  hrefLabel?: string;
}

export type Status = 'visat' | 'sidan' | 'lucka';

export interface Requirement {
  id: string;
  /** Kravet som det står i annonsen, kortat. */
  title: string;
  kind: 'krav' | 'önskvärt';
  status: Status;
  evidence: Evidence[];
  /** Ärlig kommentar om var jag står. Ingen källa behövs för självbedömning, men den får inte påstå fakta. */
  note?: string;
  /** För luckor: så här tar jag mig dit. Förslag, inte fakta. */
  plan?: string[];
}
