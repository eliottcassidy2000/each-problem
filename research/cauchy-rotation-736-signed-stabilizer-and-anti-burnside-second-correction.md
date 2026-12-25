# S90ac transfer 736: signed stabilizer criterion and the second anti-Burnside correction

Historical source [S90ac](https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702) treats symmetry as a fixed-point phenomenon. In a group action, a symmetric object may have its constituent points permuted rather than individually fixed. The following is an exact tournament model of this distinction, extending the archived anti-Burnside count.

## Arbitrary signed action on a finite vertex set

Let G act on V and chi:G→{±1} be a homomorphism. A tournament is chi-equivariant when applying g preserves its arcs if chi(g)=+1 and reverses them if chi(g)=−1. For each orbit of unordered vertex pairs choose one representative {u,v}. Let s_{u,v}(g)=+1 if g fixes both endpoints and −1 if it swaps them, on the setwise stabilizer. Then such a tournament exists iff
chi(g)=s_{u,v}(g) for every representative and every element of its setwise stabilizer.
If the condition holds the exact count is 2^{number of pair orbits}. Indeed choose one initial orientation per orbit, then propagate with chi; two transports to the same pair agree exactly when their relative stabilizer satisfies the condition. Conversely any equivariant orientation must obey it.

For odd-order G with trivial chi there can be no transposition of a pair, so every such action admits invariant tournaments. More narrowly for the full dihedral group D_n acting on an odd regular n-gon, rotating preserves and reflecting reverses precisely the circulant skew-choice tournaments; the count is 2^{(n−1)/2}. For even n≥4 no choice of character works for the full dihedral action: the half-turn swaps opposite pairs, forcing chi(rotation)=−1 and n/2 odd. Even in that case the reflections r^d s swapping 0 and d have chi(r)^d chi(s), which cannot equal −1 for both odd and even nonzero d. Thus point-set symmetry does not automatically yield a compatible orientation rule.

## One permutation and anti-Burnside

If a permutation has cycle lengths l_i, its unordered-pair orbit count is f=sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j). For arc-preserving action every cycle must be odd, due to antipodal swaps in an even cycle; then all 2^f orientations work. For arc-reversing action, a non-antipodal pair internal to a cycle requires even length, an antipodal pair returns with swap after l/2 steps and requires l/2 odd, and between two cycles the lcm must be even. Consequently all nontrivial cycles of an anti-permutation have length 2 mod4, with at most one fixed point. The count for every eligible type is 2^f. Exact replay: enumerate all permutations and tournaments for n=1,...,5, 153 permutations and 124,469 pairs, agreeing with both rules.

Every self-converse tournament has an anti-involution: its anti-permutation has order 2 times an odd number, and raising it to the odd factor preserves the anti-sign and gives order two. Counting pairs (labeled tournament, anti-permutation) and dividing by n! counts each self-converse isomorphism class exactly once (anti-permutations are a coset of the automorphism group). This recovers the [archive's anti-Burnside table](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738).

For n=2m+b, b∈{0,1}, write the nontrivial anti-cycle lengths as 2r_i with odd r_i and sum r_i=m; let m_r be multiplicity of r and t=sum m_r. Then its contribution to SC_n is 2^{f}/z, where f=m+b t+2 sum_{i<j}gcd(r_i,r_j), z=product_r (2r)^{m_r}m_r!. Exact table n=1,...,15: 1,1,2,2,8,12,88,176,2752,8784,279968,1492288,95458560,872687552,111698291584.

## Second correction to the involution leading term

Let A_m=2^{m²+bm}/(2^m m!) be the involution contribution. The first correction (one 6-cycle) is consistent with the archive's [fixed-involution variance-transfer TV scale](https://github.com/eliottcassidy2000/math/commit/065f5b5001c965e448570abede1e9ebe9bce07b0). The complete next correction can be isolated too. With (m)_j denoting falling factorial,

SC_(2m+b)/A_m =
1 + (4/3)(m)_3 2^{−4m+6−2b}
  + (16/5)(m)_5 2^{−8m+20−4b}
  + (8/9)(m)_6 2^{−8m+24−4b}
  + O(m^9 2^{−9m}).

Proof. Let d=m−t, even because r_i odd, and s=sum of r_i>1. Then s≤3d/2 and number of singleton parts is m−s. Relative to the all-ones partition, any grouped nontrivial parts lose at least 2d(m−s) cross pair orbits with the singletons; all other grouping losses are nonnegative. Also 2gcd(r_i,r_j)≤r_i+r_j gives f≤mt+bt, hence orbit loss ≥(m+b)d. The normalization ratio of this term before its power of two is 2^m m!/z≤2^d m^s≤2^d m^{3d/2}; number of partitions with a given d is at most 2^d (partition d by each excess r−1). For d≥6 with d≤m/6, the first orbit-loss bound gives ≥(3/2)md, and the geometric sum of relative contributions is O(m^9 2^{−9m}). For d>m/6 use loss ≥md, which beats every polynomial times the required exponential. Only d=0,2,4 remain. d=2 is r=3 once, orbit loss 4m−6+2b, factorial ratio (4/3)(m)_3. d=4 is either r=5 once, loss 8m−20+4b and ratio (16/5)(m)_5, or r=3 twice, loss 8m−24+4b and ratio (8/9)(m)_6. This proves the four-term expansion. It does not assert the same expansion for a different class statistic.

Archive roots: [anti-automorphism merged Burnside](https://github.com/eliottcassidy2000/math/commit/b67453a68541666c28f95f8f9d297c67a23d3738), [fixed-involution uniform-class transfer](https://github.com/eliottcassidy2000/math/commit/065f5b5001c965e448570abede1e9ebe9bce07b0), [signed mirror orbit expansion](https://github.com/eliottcassidy2000/math/commit/b95116aaa5491f639cf8e537d19bf55cac0d0fd8). The peer's [named Paley multiplier voltage](https://github.com/eliottcassidy2000/each-problem/commit/941e4e33538198ce80882e9c08cc6869d249ee07) likewise separates the stabilizer type from orbit size. No claim on A000568 beyond this self-converse refinement, or on Hamilton maxima or Collatz.