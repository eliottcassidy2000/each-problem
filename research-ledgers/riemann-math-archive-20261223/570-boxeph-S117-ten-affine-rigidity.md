# Transfer 570 — boxeph S117: ten affine literals force stride at most two
Historical source [S117](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3864-L3877) left spread APs open. [Transfer569](https://github.com/eliottcassidy2000/each-problem/commit/00054c4916f82ce9850f0d4d3560c822abacaa64) settles full APs exactly. Here the stride obstruction survives two arbitrary missing terms and arbitrary replacement heights.

**Theorem.** Let C be twelve distinct positive integer speeds, containing ten terms a+i d of a marked twelve-term progression (i in I subset {0,...,11}, |I|=10), gcd(a,d)=1. If M(C)<=1/13, then d<=2. No lower-runner bound is assumed. The origin a can be arbitrarily high; the two outsiders are unrestricted. The d=1 shifted interval and d=2 residual are not asserted closed.

Put l=1/13. By transfer569's composite unit-wheel bound and the physical divisor supplier theorem, at d>1 some outsider is W=b d, b positive. Call the other V. At a time t=(k+tau)/d with k integer, the core phases are u+i tau, where u=a(k+tau)/d mod1. The u values as k runs over d consecutive integers form a uniform d-grid because a is a unit mod d. If W,V are strictly safe and the core phases strictly safe on even one grid site, contradiction. Also one equality contact among W,V can be perturbed to strict when all others are strict; two equalities of the same slope sign likewise. This is a physical test, not independent free phases.

## 1. V is not a multiple of d: finite band in b
At tau=l/b, W is at its lower equality. The interval u in (l,1-l-11tau) gives the entire affine core strict clearance. Its length L=11/13-11/(13b). If its grid points all have V weak-bad, consecutive points must travel within one signed arc of width 2/13: their step is h/d where h is the least signed residue of V a^-1 mod d. Since d does not divide V, |h|>=1. With m grid points, (m-1)|h|<=2d/13. Every open interval of length L contains at least ceil(dL)-1 points. Thus d>=8 excludes b>=2 (dL-2>2d/13). At d6,7 b>=3 is excluded by the same inequality; at d3 b>=5 and d4 b>=3, d5 b>=2, there are at least two grid points and step 1/d>2/13. This leaves only b=1 for d>=8, b=1,2 for d6,7, b<=4 for d3, b<=2 for d4, b=1 for d5.

### Large stride, W=d
Let T={0,...,12}\I, the three omissions (including12). For any distinct i,j in T, take r=(j-i)^-1 mod13 and tau=r/13. The bad centers of the core are -s r/13, s in I. The adjacent omitted slots give a strictly safe open arc from -j r/13 to -i r/13, length 1/13. W is safe, possibly at equality; if V were strictly safe on a grid site in the arc we could perturb W, so V must be weak-bad there.

For d>78, the grid count and consecutive-step inequality above give |h|<=2: (m-1)*3>=3(d/13-2)>2d/13. Thus V=h a+B d for an integer B, and its phase is h u+B tau. Images of both arc endpoints are multiples of1/13. If an image is outside the closed bad arc, it is at least1/13 away; an interior sample within1/d of that endpoint contradicts weak-bad since |h|/d<=2/d<1/13. Both images must be among residues -1,0,1 mod13.

For h=1, putting x=(B-i)/(j-i) gives x,x-1 in {-1,0,1}: B belongs to {i,j} mod13. For h=-1 the corresponding pair is {-i,-j}. For h=2, x=(B-2i)/(j-i) must equal1, so B=i+j, and h=-2 gives B=-(i+j). Across all three omitted pairs neither possibility is consistent: intersection of the three pairs is empty, and their pair sums are distinct. This excludes all d>=79 and arbitrary a,V, including arbitrary signed slopes.

### Finite projected grids
For d=22..78 (replay also checks through84), W=d, use exactly t=m/(13d), r=m mod13 nonzero. All core distances>l at an observed time implies V must be STRICTLY bad unless W and V are both at equality with opposite signs. The exact bitset test loops over a mod13d unit modulo d and V mod13d, V not divisible d. It can prune |h| by floor(2d/[13(ceil(d/13)-2)]) when the denominator is positive, as justified by the arc bound. No survivors d>=22; d=13 also has no survivor.

For d=3..21 use the b bounds of section1. At q=md (m=13,14,15), the strict-safe core bitset includes only times at which W clearance>=l and all ten core terms have clearance>l. The admissible V bitset includes strictly bad values and equality exactly when it has the opposite sign of W equality. Enumerate a,V modulo md; keep only the projected pair (a mod d,V mod d) and the same two omitted indices. Intersect projections across m. Every actual integer triple has a common projected pair; this is a necessary test, not an assertion that arbitrary lifts can be glued. The first grid projection may be large (e.g. d17 has3648 candidates). The second grid removes every b1 bank, and third removes every surviving b2,b4 bank. The b3 bank at d3 also fails the second grid. In particular no candidate survives in any of the bounded b banks for d3..21. [Exact replays](https://github.com/eliottcassidy2000/each-problem/commit/5aa8041e9ac7c0ad228b38c55d0c2c2c01aa96cd); the direct q13d chart tests 157,215,630 combinations for d2..84, and the projected CRT charts independently close the remaining d3..21. No height bound on V or a is assumed.

## 2. Both outsiders divisible by d: analytical exclusion for d>=3
Say W=b d, V=c d, 1<=b<c. Only need one core-safe grid site once tau has made b,c strict.

If b>=2: start tau0=l/b. If c<12b, c tau0 in (l,1-l) and arbitrarily small positive perturbation works. If c>=12b and c tau0 is bad, wait at most 2l/c to exit its bad stripe, then nudge. b remains strict and tau can be chosen arbitrarily near or below 7/(78b). The core-safe interval (l,1-l-11tau) has length arbitrarily near or above 55/156>1/3; any d>=3 grid hits it.

If b=1:
- c odd: tau=1/2, the phase centers are parity clusters, safe arc length 1/2-2/13=9/26>1/3.
- c even, not divisible3: tau=1/3, both outsiders strict, u mod1/3 needs lie in (l,1/3-l) of length7/39. If gcd(d,3)=1 the d-grid modulo1/3 has spacing1/(3d); if 3|d and d>=6 spacing1/d<=1/6. For d=3, a unit mod3 gives u mod1/3 equal1/9 or2/9, both strict.
- c multiple6: choose tau=1/2+1/(13c). W strict and V at a lower equality. Modulo1/2, u+i tau equals u+i/(13c); all core clear in interval (l,1/2-l-11/(13c)) of length>=8/39. For odd d>=3 grid spacing1/(2d)<=1/6, for even d>=6 spacing1/d<=1/6. At d4,c>=12 length>=43/156>1/4. At d4,c6 choose tau=1/5; W,V phases1/5, u mod1/5 runs over 0,1/20,1/10,3/20 (a odd and unit mod4), so pick1/10, all core distances>=1/10. Where V at equality, a sufficiently small actual t increase improves it.

This covers all d>=3 and both suppliers. Together with section1 and the entire-stride supplier lemma, the claimed unconditional stride<=2 follows.

## Cross-archive connections
- [Two-sided Collatz phase oscillation](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/lagrange-collatz-small-wall-phase-two-sided-oscillation.md) retains which side was approached, analogous to the strict versus opposite-slope endpoint test.
- [BSD support collision / missing triple](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/euclid-bsd-support-collision-and-missing-triple.md) motivates checking all three omissions rather than a single marginal condition.
- [Oriented Prym slope sign](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/weil-riesel-prym-oriented-slope-sign-and-seam-density.md) similarly keeps a sign not encoded by a scalar polarization.
- [Peer reverse-bit finite-kernel obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8f7767d7efcde7ca1ecdb04bb814810148ca21fc) is an analogous method: force a finite physical residual analytically, then test it rather than limiting heights.

Next: resolve the d2 odd affine family and the d1 shifted block, and consider nonunit a/d cores. This does not assert unrestricted equality rigidity, LRC14, or Erdős151.
