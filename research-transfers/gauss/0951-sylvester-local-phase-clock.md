# Transfer 951 — the Sylvester/Cayley numerical tower has a sharp local arithmetic clock
Source: https://github.com/eliottcassidy2000/math/commit/4b0a2cc1ca95fb7624a3a25ff74d8d33423fdd37 (S10 honest assessment).
The archive retracts unsupported mechanisms for 2→3→7→43. One fully specified number-theoretic carrier is the Sylvester recurrence a_0=2, a_{j+1}=a_j²−a_j+1. It produces 2,3,7,43,1807, and the fifth term is composite (13·139). This does not give a tournament forbidden-count cascade.

## Structural product and divisor law
Induction gives a_j−1=∏_{i<j} a_i, so the terms are pairwise coprime. The reciprocal sum telescopes: 1/(a_j−1)−1/a_j=1/(a_{j+1}−1). Every prime divisor q of a_j for j≥2 is 1 mod6: the terms are odd and 1 mod3 by induction, and a_j=x²−x+1 implies x³=−1 mod q; x≠−1 mod q (otherwise q|3), so x has exact order6. Thus infinitely many distinct such primes occur as divisors, without claiming infinitely many Sylvester prime terms.

## Exact local phase after a prime is encountered
Fix q|a_j and e=v_q(a_j)>0. Put u_t=a_{j+1+t}−1. Then u_0=a_j(a_j−1), valuation e, and u_{t+1}=u_t+u_t². Every u_t has valuation e because 1+u_t is a q-adic unit. Modulo q^(3e),
u_t ≡ u_0+t u_0².
Induction uses u_t²≡u_0² mod q^(3e) since u_t−u_0 is divisible by q^(2e); it holds for arbitrary nonnegative t. Consequently the exact period of this particular marked address mod q^(3e) is q^e (u_0²/q^(2e) a unit), whereas modulo q^(2e) the address never changes. The next digit bank therefore sees a full clock even where the coarse residue stays frozen. Also no later a term is divisible by q.

This explicit two-scale recurrence distinguishes exact integer arithmetic from the archive's retracted approximate periodicities. It complements the recent finite projective Cayley chart and Hadamard's distinction between a fixed-address residue and unrestricted steering. It neither proves a new Fermat prime cutoff nor identifies the tower with automorphism towers.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d1a524ef4e0d6442656e711b87d7a2aca305ebbd — klein-2026-07-09-S229: PARITY WIRED INTO THE 966 BANK (HYP-5860) -- LRCParityBank.lean green, ZERO new native_decide: bandOK_mirror (Z-band mirror, kernel-pure, sum-to-zero route) + coveringWitnesses_twin_band (ALL 966 twins FREE by the law) + coveringWitnesses_lonely_twin (966 second loneliness proofs through the dispatch) + coveringWitnesses_parity (STANDING INVARIANT: LM even at every modulus, every family -- bug-detector wired as theorem). Lean-craft: tuple projections don't auto-reduce in destructured hyps (omega atom-split diagnosis via counterexample display; defeq have/show fix). Parity arc complete: S222->S227->S228->S229
- https://github.com/eliottcassidy2000/math/commit/3b51bcf56c65ae951bc7d785b3c7630d8ad6ddda — mac-mini-2026-06-29-S5: THM-581/HYP-3535 floor is even-category (existence) vs Borsuk-Ulam witness; dihedral family descent validation + synthesis
- https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a — opus-2026-03-13-S67f: session close — 10+ cross-field connections, KPZ, Toda, dihedral
