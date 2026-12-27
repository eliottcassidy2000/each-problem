# Transfer 2175 — exact minimum divisibility-complete banks up to twice the clock height

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55435 (S701), extending the prime-torsion clock interpretation to a bounded physical bank. A divisibility-complete bank V⊂[1,B] means each k∈[2,n] divides some v∈V. This is precisely the obstruction to the elementary k-clock witness t=1/k. Optimize the number of speeds, not their number of prime divisors.

It suffices and is necessary to cover the maximal divisibility elements K={floor(n/2)+1,...,n}. Every k≤n/2 divides k floor(n/k)>n/2. Put n≤B≤2n (integer). Each v≤B covers at most two distinct members of K. Indeed if v covers two then its distinct quotients v/k lie below 4. Quotient 1 is impossible for a shared multiple because v itself would be ≤n, and the other quotient≥2 would give k≤n/2. Hence the two quotients must be 2 and 3. Such a pair is exactly {2d,3d} with d integer satisfying n/4<d≤n/3 and 6d≤B, with v=6d. Conversely each such d gives a legal merged pair.

All these possible pairs are disjoint: low endpoints are ≤2n/3, high endpoints >3n/4, and both maps d↦2d,3d are injective. Thus the minimum bank cardinality is
ceil(n/2) − max(0,min(floor(n/3),floor(B/6))−floor(n/4)).
It is attained by taking the shared multiple 6d for every legal pair and one arbitrary multiple ≤B for each unpaired K member. Necessity follows since no selected speed can save more than one position and every saving must come from one of the disjoint pairs. This is the full classification of minimal banks: each pair must use that common multiple, and each remaining member must be covered exactly once. The number of minimal banks is therefore the product of floor(B/k) over unpaired k, since no two different such k can be covered by the same speed (else they would be a legal pair). For B<n no bank exists. Speeds below every maximal element would be redundant, not part of a minimum.

The first savings begin only above 3n/2, and the maximum possible savings at B=2n are floor(n/3)−floor(n/4), about n/12. In n=14 with B≤28 the only merger is 8,12 via24, and the smallest divisibility-complete bank has six speeds, versus seven below24.

This measures the actual cost of simultaneous elementary-clock obstruction; it distinguishes a prime counting abstraction from a bounded height divisor cover. At unrestricted B a single lcm can cover all clocks, so the bound has no such extension without assumptions. This does not prove LRC(14), and it does not use the false claim that squarefree torsion alone eliminates every multiple-speed obstruction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3a11e8239e01709d82f084437d6fd83a211384c3 — mac-mini-2026-07-07-S53: close-out -- THM-650 both proofs (pair-space rank formula via adjacency+kernel, exact-arithmetic hardened; n=8 quotient-min 20 census-free via 6 
- https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76 — opus-2026-03-09-S51: flip obstruction + rank-criticality exhaustive n=6
- https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95 — klein-2026-06-30-S43: HYP-3743 -- summing the witness hierarchy across primes = the FAREY-GRID REACH R(m,r)=largest prime<=2F(m,r)+1 (F=#distinct fractions {d/j}); proved
