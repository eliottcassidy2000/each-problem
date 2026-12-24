# Pass 357 — complete dilated AP witness bank
Source: [Boxeph S86, THM-1013](https://github.com/eliottcassidy2000/math/commit/89649e8a4c749e392b072ff1d9973393e0fc4c2b). The single-point division inequality is valid, but an unsafe named point does not imply a dilated core is unsafe.

**Theorem.** Let P≥3 be prime, g positive, W=g{1,...,P−1} plus one distinct speed w. If g does not divide w, then M(W)=1/P. More generally for any integer P≥3 the one-tail conclusion holds. For prime P and q=g/gcd(g,w)>1, a uniform witness t=r/(Pg), 0≤r<Pg, P∤r, has bad-tail probability exactly:
- if P∤a=w/gcd(g,w): 2(q−1−floor((q−1)/P))/((P−1)q);
- if P|a: (2ceil(q/P)−1)/q.

Proof: at all such times the AP core is safe when P is prime. For composite P use only r=1 mod P. The core peak is ≤1/P by pigeonholing 0,gt,...,(P−1)gt around the circle. Fixing r=1+Pj, j mod g, tail phases form a coset of the q-grid, hence a strict bad arc of length 2/P contains at most ceil(2q/P)<q points for q≥2,P≥4. So at least one time succeeds for P≥4. For P=3, the prime-bank formulas below are each strictly less than one, which gives the conclusion as well. For prime P, r reduces uniformly to residues mod Pq not divisible by P; multiplication by a permutes them when P∤a; in that case the bad residues have absolute centered value <q, excluding multiples of P. If P|a, reduce mod q: r uniform mod q (since gcd(P,q)=1). The centered residues with |x|<q/P number 2ceil(q/P)−1. This proves the formulas.

The first bad probability is at most 2/P, and strictly below 2/(P−1), with boundary exclusions exact. In particular for P=13 there is no need for a search over dilation g. The unshifted sieve in S86 is a sufficient witness, not a classification of all compact families. This unconditional AP result does not establish the AP-core inverse statement or LRC14.

Peer parallel: [effective-denominator coverage and rare escape scales](https://github.com/eliottcassidy2000/each-problem/commit/06059093103d82a0121be705f7359d8fd2628d4a) keeps the physical denominator after reduction. Here we keep all representatives, not only the first one. Atlas: [abstract structures starting index](https://github.com/eliottcassidy2000/abstract-structures).
