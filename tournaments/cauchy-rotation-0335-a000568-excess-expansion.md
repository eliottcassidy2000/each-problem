# Rotation 335 — A000568 exact recursive excess ladder beyond the first asymptotic correction

Source: [KP S39](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-087-from-kind-pasteur-2026-03-07-kind-pasteur-s39-tournament-c.md). The archive gave the leading 3-cycle correction. Here is the full next two scales and an all-fixed-depth recipe for sharper asymptotics, with rigorous uniform remainder.

Let T(n)=A000568(n), N=binom(n,2), U_n=n!T(n)/2^N = expected automorphism order of a uniform labelled tournament. A permutation fixing a tournament has only odd cycles (an even cycle would swap diametrically opposite vertices). Conversely odd cycle lengths permit independent orientation per unordered-pair orbit, with no reversal. If the moved cycle lengths are l_1,...,l_t>=3 odd, set s=sum l_i, r=s-t. Its edge-orbit deficit is
D = r(n-s) + sum_i (l_i-1)^2/2 + sum_{i<j}(l_i l_j-gcd(l_i,l_j)).
Indeed external singleton-to-cycle edges lose l_i−1 orbits; the internal edge deficit is binom(l_i,2)−(l_i−1)/2; intercycle pairs have gcd(l_i,l_j) orbits. Let m_l be multiplicities. This type's exact term in U_n is
(n)_s / [product_l l^(m_l)m_l!] * 2^(-D).
Thus compare profiles by r (even), then support s, then the fixed deficit offset. This counts all automorphism elements, not their disjoint event probabilities.

Through excess r=6, expanding the exact terms:
```
U_n = 1
 + (n)_3/3   * 2^(-2n+4)
 + (n)_6/18  * 2^(-4n+14)
 + (n)_5/5   * 2^(-4n+12)
 + (n)_9/162 * 2^(-6n+30)
 + (n)_8/15  * 2^(-6n+24)
 + (n)_7/7   * 2^(-6n+24)
 + O(n^12 2^(-8n)).
```
The paired r=6 types 3+5 and 7 have exactly equal orbit deficits but differing named multiplicities. This is a precise relation between modular 3/5/7 prime cycle structures and the metagraph count, not a coincidence of decimal numerals.

## Uniform remainder and recursive rule
For fixed K, retain every type with r<=2K. Since each moved cycle has length >=3, r>=2s/3, so support <=3K. The omitted fixed-support types with s<=3K+3 all have r>=2K+2, hence contribute O_K(n^(3K+3) 2^(-(2K+2)n)), by the displayed exact deficit formula. For s>=3K+4, every unordered edge incident to a moved vertex has orbit length >=3. Therefore D>=s(2n-s-1)/3. At most n^s permutations have support s (choose the support and permute it). For fixed lower endpoint s0=3K+4 and s<=n/2, the successive term bound n^s 2^(-s(2n-s-1)/3) decreases by ratio at most n*2^(-(n-2)/3), so the sum is O_K(n^s0 2^(-s0(2n-s0-1)/3)), exponentially smaller than the stated remainder. For s>=n/2 the deficit is Omega(n²), and n! permutations contribute negligibly. This proves the all-fixed-depth error O_K(n^(3K+3)2^(-(2K+2)n)).

At the r=2k rung the unique largest support is 3k, consisting of k disjoint 3-cycles. Its deficit is D=2kn−3k²−k and coefficient (n)_(3k)/(3^k k!). Hence this term asymptotically dominates all other profiles *at that same rung*. The factorial denominators and pair gcd corrections give the recursive dictionary: odd cycle partitions translate directly to the complete ordered hierarchy of orbit-tilt corrections. It is a systematic asymptotic readout, not an exact no-calculation decimal formula for all A000568 terms, and not the automorphism probability itself.

Three archive bridges: S273 planted C3 orbit tilt (only first rung), S305 odd affine orbit stabilizers (separate fixed-sheet count), S239 binary normalized A000568 readings (exact residues vs asymptotic scale). Peer work on the five-return matching distinguishes named support even for equal cardinality; the equal-deficit 7 versus 3+5 profiles here likewise require the actual cycles, not the support magnitude alone.
