# Strict difference-profile majorization, sharp second additive energy, and AP-chain stability

2027-01-02 transfer 2462, codex June22 S111 (actual2198). Source [small-q proof lab](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_small_q_proof_lab_codex_s111.py) and [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_small_q_proof_lab_codex_s111.out) read in full. Source reports scalar energy failure for the actual p0 and D metrics, but AP difference-profile majorization holds in every tested bounded bank. Its [earlier reflection](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/07-reflections/lrc-additive-energy-majorization-codex-s103.md) identifies precisely this AP-facing majorization problem and warns that profile majorization itself does not order the signed residual. We prove a quantitative structural version, not an LRC extremum.

Let E be k distinct integers, m_d number of unordered pairs at positive difference d, x their decreasing nonzero multiplicity list padded with zeros. Let A(E) be ordered additive energy; A=k²+2 sum_d m_d². For AP of k sites the list is (k−1,...,1), energy (2k³+k)/3.

## All partial sums, strict rigidity

For any r named distinct positive differences, a vertex of rank i (counting from1) has at most min(r,i−1) smaller neighbors at those differences, yielding the prefix bound sum_{j<=r}x_j <= rk−r(r+1)/2 for 1<=r<=k−1. The AP realizes every bound. If equality holds for ANY such r, then the first r+1 vertices have all their differences in the r named differences. Their distinct positive differences are exactly r, since differences from their smallest already give r. Translating the minimum to zero, they form a difference-closed set: every positive difference must occur in the set. Repeated subtraction of its smallest positive element d forces this prefix to be the AP 0,d,...,rd. For every later vertex all r differences occur to earlier vertices, in particular d. Inductively the next vertex must be exactly d past the current maximum. Thus E itself is an AP. This proves strict loss at least one at every AP prefix for every non-AP.

## Exact second energy and equality for k>=5

For non-AP E, define y=(k−2,k−2,k−3,...,2,1,1), with the obvious three ones at k=3. Subtract 1 from AP's largest coordinate and append 1. Each prefix through k−1 is precisely AP's prefix minus 1; further prefixes have the full sum. Thus y majorizes every non-AP list, by the strict prefix theorem. Strict convexity of squares gives

    A(AP_k) − A(E) >= 4(k−2),

and equality requires the sorted profile y. A single endpoint puncture E={0,1,...,k−2,k} has that profile, so the sharp second distinct energy is (2k³+k)/3−4(k−2).

For k>=5 equality has no other shape up to affine scaling, translation and reflection. There must be two distinct distances d<e of multiplicity k−2. The directed d-edges form exactly two maximal consecutive d-chains: each chain of length a contributes a−1 such pairs. If e is a multiple of d, let e=td, t>=2. If the two chains are on different residue classes modulo d, e-chains cannot join them and their number is at least min(t,a)+min(t,b)>=3 (a+b=k>=5), impossible. If e is not a multiple of d, the e-pairs must be cross-chain pairs. In order for e to occur in BOTH directions between the two residue classes, necessarily 2e is a multiple of d; otherwise there are at most min(a,b)<=k−3 pairs. In the both-direction case the two index shifts between the length-a and length-b integer index intervals are separated by s=2e/d>=3. If one intersection is empty the same count holds. If both are nonempty, their overlap lengths sum to at most a+b−s: bound the first length by (right end of earlier translated interval)−(left end of fixed interval)+1, and the second by (right end of fixed interval)−(left end of later translated interval)+1. Hence <=k−3, also impossible. This excludes distinct residue classes and nonmultiple e.

Scale d to1. Now E consists of two ordinary runs separated by a nonempty gap, and e=t>=2. If t>=3, a run has >=3 sites since k>=5, giving at least 3 different residues mod t and at least 3 e-chains. Thus t=2. The internal 2-edge count is max(a−2,0)+max(b−2,0), with at most one cross 2-edge (only when the missing gap has length1). If both runs have at least two sites then total<=k−3. Therefore one run is a singleton, and exactly one site is missing between it and the other run. This is the asserted punctured AP. For k=3,4 the energy bound still holds; uniqueness of this shape was not asserted.

## Multichain stability

Let a=k−1−max_d m_d. A maximizing difference decomposes E into exactly a+1 arithmetic chains of common step d (including isolated sites). If 2a+1<=k−1, the AP's first 2a+1 values have average M=k−1−a. Replace those values by M, leaving the remainder unchanged. The resulting list majorizes any list with max<=M satisfying the AP prefix inequalities: for r<=2a+1 use rM, and for larger r use the AP prefix bound (the total of the replaced block is unchanged). Thus another sharp abstract-profile bound is

    A(AP_k)−A(E) >= 2 a(a+1)(2a+1)/3.

It follows by summing the squares of deviations −a,...,a in the replaced block, and can be combined with the sharp second-energy gap. This is an arithmetic chain decomposition, not a bound on physical gap lengths, sector p0 or LRC.

Finite replay: enumerate every anchored subset of {0,..,15} with >=3 sites. For each compute all differences directly, sort their multiplicities, compare every prefix; check strictness iff non-AP, non-AP energy gap, and cubic cap when applicable. 32752 banks, 245745 prefix checks, 178 equality examples (including dilates). For each k=3..15 the minimum gap matched 4(k−2); for primitive k>=5 all maximizing non-APs in this bank are the two reflected punctured intervals. No extrapolation is used for the theorem.

Connections: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The energy gap certifies physical progressions and is stronger than finite majorization evidence; the source's many scalar inversions still prevent using it alone as a sector bound.
