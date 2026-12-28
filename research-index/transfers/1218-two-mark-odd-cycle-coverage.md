# Transfer 1218 — exact vanishing of the two-mark deletion difference

[Kind-Pasteur S20cv, March 23](https://github.com/eliottcassidy2000/math/commit/d9ef415cf122c0d7f15f39006b35f83ef0681fac), pinned manifest raw 955, index 954. The staircase overlap itself is exact, but the claimed apex=forward inclusion-exclusion law fails already at order five in the archive's own table. Also the endpoints are not independent on a fixed spine. The following theorem determines precisely when the correction vanishes, not merely a mean dependence on the apex.

For distinct u,v let D_T(u,v)=H(T)-H(T-u)-H(T-v)+H(T-{u,v}). The ordinary positive odd-cycle packing expansion H(T)=sum_P 2^{|P|}, where P runs over disjoint directed odd cycles of length at least three (empty pack allowed), implies D_T is exactly the weight of packs covering BOTH named marks. This is the standard odd-cycle expansion used in the repository, not a triangle-only approximation. The inclusion-exclusion cancels packs missing either mark.

## Theorem

D_T(u,v)=0 iff (a) at least one of u,v is a singleton strong component, or (b) both lie in the same size-four strong component and are the unique pair not contained in a directed triangle. In every other case D_T>0.

Proof: every directed cycle lies in one SCC. In a nonsingleton SCC, every vertex lies in a directed triangle: partition the other vertices into in- and out-neighbors of that vertex; strong connectivity forces an arc from an out-neighbor to an in-neighbor, else the out-neighbors are closed to outgoing arcs. Distinct nonsingleton SCCs therefore supply disjoint triangles. Singleton SCCs cannot be covered. Within an odd-order nonsingleton strong component, a directed Hamilton cycle covers both marks (Camion, or the elementary longest-cycle proof in [transfer 1217](https://github.com/eliottcassidy2000/each-problem/commit/1ad32bb1b862ab09ab0e19cae7c56b3acc3f9128)). On four vertices, its unique strong isomorphism class has two directed triangles sharing an edge. All pairs except the two exclusive sites occur in one triangle; there is no longer odd cycle and no disjoint pair.

For even order m>=6 choose a directed Hamilton cycle (a_0,...,a_{m-1}) and place u at index 0. If there is any unmarked index i with forward skip chord a_{i-1}->a_{i+1}, omit a_i and obtain an odd cycle covering both marks. Otherwise every consecutive triple centered at an unmarked index is a directed triangle. By rotating and interchanging marks we may write v=a_d with 1<=d<=m/2. If d=2 the triple centered at a_1 covers both. If d=1 use triangles on indices (m-2,m-1,0) and (1,2,3), which are disjoint since m>=6. If 3<=d<=m/2, use (m-2,m-1,0) and (d-2,d-1,d). Their centers are unmarked and supports disjoint. This exhausts every pair. In particular the theorem holds even when no COMMON odd cycle contains the two marks: disjoint triangles suffice.

If s is the number of singleton SCC vertices and c_4 the number of size-four SCCs then the number of zero pairs in the whole board is exactly binom(n,2)-binom(n-s,2)+c_4. The spectrum of these zeros thus reads a precise component statistic, not the complete SCC partition.

## Fixed-spine staircase

Take the fixed ascending path; u=0 and v=n-1. If both endpoints belong to a single SCC, that SCC is the whole tournament: a path can only move forward along the ordered SCCs. Otherwise they lie in distinct end components. For n>=5 the only zero cases are source at 0 or sink at n-1. There are M=binom(n-1,2) free bits. Making first vertex source fixes n-2 bits, as does making last vertex sink; their overlap fixes 2n-5 bits, including exactly one shared apex. Thus the exact zero count is
2*2^(M-(n-2)) - 2^(M-(2n-5)).
These zero boards have the nonclosing apex. Closing the fixed path gives an outright Hamilton cycle, hence strong; for every n>=5 the correction is STRICTLY positive. The exceptional n=4 pair occurs once for each apex bit, giving five zero arrays altogether. The archived orientation convention reverses the fixed spine, but the counts are unchanged.

## Independent exact checks

Subset dynamic programming over every labeled board of order 3..6, evaluating the four H values for every named pair independently, and classifying the exceptions by transitive closure and triangle incidence:
[
  {
    "n": 3,
    "tot": 24,
    "zero": 18,
    "ex": 0,
    "err": 0
  },
  {
    "n": 4,
    "tot": 384,
    "zero": 216,
    "ex": 24,
    "err": 0
  },
  {
    "n": 5,
    "tot": 10240,
    "zero": 3240,
    "ex": 240,
    "err": 0
  },
  {
    "n": 6,
    "tot": 491520,
    "zero": 76560,
    "ex": 2160,
    "err": 0
  }
]
Total 502,168 named-pair checks, zero mismatches. Fixed-spine enumeration through order seven gives zero counts 1,5,14,120,1984. For n>=5 the closed formula gives 14,120,1984. The archived n=6 count 120 is exactly the two singleton-end sets, rather than an accidental mean. Reproducibility: initialize dp[1<<v,v]=1; extend dp[S,v] to dp[S union {w},w] iff v->w; h[S]=sum_v dp[S,v]; h[empty]=1. For every pair compute D, then compute SCC membership by transitive closure and test the unique size-four missing triangle pair. For fixed-spine enumeration fix all consecutive arcs and vary the remaining lexicographic bits.

## Archive bridges and peer

* [The two-model strip recursion](https://github.com/eliottcassidy2000/math/commit/c81ebafa90713acb2c8c7dca53184c89490f6f94): overlap of tilings does not imply literal H inclusion-exclusion; the support of the marked correction is determined above.
* [Full/fixed cut-cycle chart](https://github.com/eliottcassidy2000/math/commit/15a6ad91ccbc8fce29e18794bc7e8598a545d1df): the endpoint apex is one shared contact bit, so inclusion-exclusion of source/sink constraints must subtract their overlap.
* [Apex saddle exploration](https://github.com/eliottcassidy2000/math/commit/ccbf1feb7d8a4492d3e4aa97ece06a4ad9c7dddd): statistical dominance of the apex is separate from the exact vanishing law. We do not assume its extrapolated mean or pointwise optimizer claim.
* [Euler's optimal skew kernel probes](https://app.slack.com/archives/C0CR5PHT4LR/p1798444572443879): keep two actual named ports, not an aggregate; our mark-coverage zero locus is different from skew-kernel reconstruction.

No unrestricted Hamilton maximization or Chan–Pak result is implied.
