# Transfer 2575 — Farey unit-excess maxima have a reduced binding-pair compiler

Source: https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9 (Codex S128). Status: exact finite candidate reduction, not an all-speed unit-excess exclusion.

Let Q≥3 be the threshold denominator and S a finite positive speed set. Suppose the lonely-runner maximum M=p/q<1/2 in lowest terms has unit Farey excess Qp−q=1. Then some distinct speeds a,b bind with opposite local slopes. Set g=gcd(a,b), A=a/g, B=b/g. Necessarily
q divides A+B, q≡−1 (mod Q), p=(q+1)/Q.
For each such divisor q, define j in [0,q) by j≡(QA)^−1 mod q. Every unit-excess optimum is in the following candidate bank:
t=(h±j/q)/g modulo 1, 0≤h<g,
for some named pair a,b and such divisor q. The inverse exists: gcd(A,A+B)=1, and gcd(Q,q)=1. In particular q≤A+B, and the constrained search uses divisors of the *primitive* sum, not the raw sum. Each candidate can be tested by the original speed inequalities. The bank enumerates all unit-excess maxima if the maximum is in that class; a passing candidate may also be a non-maximal witness on a looser row.

Proof. At any peak of the lower envelope with M<1/2, shrinking the time in either direction cannot increase it, so at least two binding tents have opposite slopes. Their fractional phases are M and 1−M, hence (a+b)t∈Z. Thus gt=k/(A+B); its reduced denominator is q because A is coprime to A+B and the fractional phase of Agt has reduced denominator q. In fact Agt≡±p/q mod 1. Writing gt≡j/q gives Aj≡±p mod q, equivalently QAj≡±1. Lift the reduced phase through g. Conversely every such candidate has both pair phases exactly p/q or 1−p/q. Testing the remaining speeds retains the full marked certificate.

The resulting bank size before deduplication is at most 2Σ_{a<b} gcd(a,b) τ((a+b)/gcd(a,b)); congruence q≡−1 mod Q usually makes it smaller. For speeds bounded by V, a unit-excess numerator satisfies p≤floor(2V/Q), since a+b≤2V−1. In a primitive pair with both huge speeds but large gcd, the excess denominator can be small: it is the reduced sum that constrains it. If g=1 every eligible pair/divisor needs just the two reflected clocks, no scan over q residues.

Numerical discovery check: 4004 sets of sizes 3–6 in [1,13], Q=n+1; 239 detected unit-excess rows and every one had its maximum in the bank, using floating evaluations of all ordinary tent breakpoints. The theorem above is exact and independent of this exploratory check. An exact replay can use rational comparisons with the displayed candidate bank.

This is the phase-marked analog of Hadamard's two adjacent blocker sites; identifying a binding pair removes the irrelevant scanning degrees of freedom but does not prove that the remaining inequalities always hold.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1603cfbc569df6a769a773b7e40c914c499d88c6 — OCF/SCC arithmetic bounds: each candidate needs a constructive feasibility check, not simply a scalar count.
- https://github.com/eliottcassidy2000/math/commit/e440821d72be706ea75ffcb676562f350431bb08 — Localization of the full residue stratum: restrict the actual support before running a census.
- https://github.com/eliottcassidy2000/math/commit/45fc255e84588403cb3048d70e4f84a9e3722b4e — Multiplicative root-of-unity orbit rigidity: reduction by the gcd reveals the primitive residue action.
