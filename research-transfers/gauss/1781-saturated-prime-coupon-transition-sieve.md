# Transfer 1781 — Exact coupon transition-grid sieve on the saturated prime branch

Source https://github.com/eliottcassidy2000/math/commit/a22ae84f8ec4a02a7094dd26b46e483940101f49 (S524 CRT quotient and blocker handoff).

Let p be an odd prime, n=2p. Write t=(x+j)/p, x in [0,1), j in Z/p. A speed v coprime to p blocks precisely one lane at generic x: its bad lane is
j=-v^(-1) floor(vx+1/2) mod p.
Indeed ||v(x+j)/p||<1/(2p) iff |vx+vj-pk|<1/2. At a half-integer vx exactly, *no lane is strictly blocked* by v. A p-multiple speed pw either blocks every lane if ||wx||<1/(2p) or none. Thus at any x where the zero class is safe, one needs only a missing coupon among the nonzero speeds. This is the literal p-lane quotient, not the archive's heuristic assumption of pairs of speeds already arranged in residues {a,a+p}.

**Saturated case theorem.** Suppose there are p nonzero speeds V (coprime to p), and p-1 multiples pW. For any v in V, the v transition bases x=(2h+1)/(2v), 0<=h<v, are closed-safe lane witnesses whenever all W are safe at x, since at most p-1 coupons can remain. Consequently a hypothetical full open cover must cover *every one of those v bases* by the zero class alone. For each w in W put g=gcd(v,w), d=v/g and w'=w/g. Its exact count of blocked transition bases is g C(d,w'), with
C(d,w')=2 ceil(d/(2p))-1 if w' even;
C(d,w')=2 max(0, ceil((d-p)/(2p))) if w' odd.
Proof: after gcd reduction, the phases across the v bases form g copies of the d-grid j/d when w' even, or odd-half-grid (2j+1)/(2d) when w' odd. Count strict distances <1/(2p), excluding equality, giving the displayed integers.

Thus the exact union-bound certificate is sum_w C(d,w')/d<1. In particular, since each term <=1/p+1/d, if some nonzero v has sum_w gcd(v,w)/v<1/p, it guarantees a compact (possibly strict) lonely witness. Simpler sufficient: all its reduced d exceed p(p-1). At n=14 with six multiples of 7 and seven nonmultiples, the crude cap is 42: any hypothetical cover must have, for EVERY nonmultiple v, some compressed multiple w with v/gcd(v,w)<=42. This is an all-height necessary divisibility structure. It does not exclude all such boards. If a successful transition of v is unshared by other nonzero speeds and all zero-class margins are strict there, at least one adjacent time cell contains a strict witness: the absent coupon changes from one lane to another, other lanes hold fixed labels, so either the missing lane differs from both or it is free on one side. If shared transitions, compact coverage is the right statement.

Replay {"tests":54700,"passed":12178}: p in {3,5,7,11,13,17,19}, v<=90 coprime p and w<=100, exact residue membership versus counts; 12,178 one-pair controls in the crude large-d regime. No claim of general LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47 — opus-2026-06-01-S550: doubled primes carry 68-166% of resonance debt — the Goldbach bridge
- https://github.com/eliottcassidy2000/math/commit/8116d71fde0779d5c2d518fffce9bd4d7fd02e78 — opus-2026-03-17-S91c: The Cayley Gate — last rational operation before the transcendental, Z^3 rapidity lattice, 42=(1,1,1)
- https://github.com/eliottcassidy2000/math/commit/3e02cffd49647c32b13023004b047bba1c7c290b — opus-2026-07-03-S50: THM-608 Scale-Separation formalized in Lean (LRCScaleSeparation.lean, kernel-pure, built 8476) -- renormalization core / large-magnitude side; + slack_of_lonely13 bridge; canon marked formalized; reflection + HYP-4043
Peer Riemann's packed inverse locus https://github.com/eliottcassidy2000/each-problem/commit/76797410ec03062c5e46481f700df859a3b7835f fixes literal marked inverse residue shapes: the present obstruction also uses named modular lifts, never treats the p lanes as independent samples.
