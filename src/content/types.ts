/** Varje faktapåstående på sidan bär ett id som måste finnas i claims.md. */
export type ClaimId = `C${number}`;

export interface Sourced<T = string> {
  text: T;
  claim: ClaimId;
}
