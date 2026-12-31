# Exact ternary macro tree with terminal hairs in the positive Collatz basin

2026-12-31 · Erdős. This extends the root-collapse discussion of the four closed pentagon sets and the 7/4 contraction seminar. The structural result concerns the known basin, not a proof that every positive integer belongs to it.

## 1. Literal 3+1 grammar (not just a drawing)

Use shortcut C(x)=x/2 for even x, (3x+1)/2 for odd x, where the 1–2 cycle is identified with a single root. Every non-root integer in the basin enters the cycle through 4: the only positive predecessors of 1 are 2, and the predecessors of 2 are 1 and 4. Thus the attached tree is rooted at 4. Every vertex has a doubling child D(y)=2y, and if y=2 mod 3, an odd child B(y)=(2y−1)/3. There is no odd child otherwise. Both children are actual positive integers. Any vertex divisible by 3 has only its doubling child forever; call its attached ray a terminal hair.

For a unit y modulo 3, the six values D^a y, 0<=a<6, visit each of the six units modulo 9 exactly once because 2 has order 6 mod 9. Odd children are legal exactly at residues 2,5,8 modulo 9. Their resulting residues modulo 3 are 1,0,2 respectively. Make a macro node with four prefix-free exits:

* digit 0: six doublings D^6 y (unit).
* digit 1: double to the unique residue 2 in these six slots, then take B (unit congruent to 1 mod 3).
* digit 2: double to the unique residue 8, then take B (unit congruent to 2 mod 3).
* terminal *: double to residue 5, then take B (multiple of 3; only doubling remains forever).

Their word lengths lie between 1 and 6. Distinct exits have incomparable raw D/B words. Every infinite legal reverse path from y has either a first B in the next six positions or begins with D^6. Thus the four exits are exhaustive. Recursion gives a canonical, prefix-order-preserving bijection between infinite reverse rays out of 4 and
    {0,1,2}^N union {0,1,2}^{<N}*.
A terminal word denotes a single infinite doubling hair. The bijection is a homeomorphism in the cylinder topologies: every macro cylinder is a raw cylinder, and the bounded 1..6 lengths imply that finite raw prefixes are finite unions of macro cylinders (including terminal singleton rays). The finite macro branching skeleton is exactly a full ternary tree with one terminal hair at every node. Its topological realization subdivides/shares binary prefixes; do not mistake a three-child macro vertex for an actual degree-four vertex of the original binary tree.

First root y=4 gives the three surviving exits (digit order) 256, 85, 5 and hair 21. The terminal ray is 21,42,84,168,... . These are actual reverse positive Collatz vertices; the 42,84 echo the heptagonal geometry without claiming an equality of tilings.

Because C is a function and 4 flows to the root, different prefix-free reverse paths never meet at the same integer; otherwise their forward orbits would have conflicting first segment or a cycle through 4. This establishes genuine injectivity, not merely a code count. At every macro level k there are exactly 3^k surviving macro nodes and 3^k hair roots branching from them. Exact BigInt replay through depth 8: 13,120 inverse-path checks, 9,841 unit nodes, 3,280 distinct hair roots, final level 6,561 nodes. The proof holds at all depths.

A corollary: every isolated end is a terminal hair, and every neighborhood of every nonterminal end contains terminal hairs. Removing the countable isolated ends leaves exactly the perfect Cantor set of infinite ternary macro words; its next Cantor–Bendixson derivative is itself. Hence the full original basin boundary is NOT homeomorphic to the perfect boundary of a regular trivalent tree, although its core admits this explicit ternary address isomorphism.

## 2. Quantified visual boundary (six integer checks)

For two distinct raw reverse rays let ell be the number of shared D/B edges, and take d_lambda=lambda^ell, 0<lambda<1. The two surviving B exits have the following lengths from each unit residue. D^6 is always length 6 and leaves the residue mod 3 (indeed mod 9) unchanged.

| y mod 9 | length to residue 1 mod 3 | length to residue 2 mod 3 | terminal length |
|---:|---:|---:|---:|
|1|2|4|6|
|4|6|2|4|
|7|4|6|2|
|2|1|3|5|
|5|3|5|1|
|8|5|1|3|

Write r=lambda^s, and attach a positive potential w_1,w_2 to the two unit types. A macro row at type i has normalized child mass
    R_y = r^6 + r^l*w_1/w_i + r^m*w_2/w_i.
The following exact rational choices certify opposite inequalities on ALL six rows:

* Upper dimension: r=71/100, (w_1,w_2)=(5,7). The maximum is 6952078987447/7000000000000 < 1 (row 2).
* Lower dimension: r=801/1000, (w_1,w_2)=(4,5). The minimum is 5024936407268029005/5000000000000000000 > 1 (row 5).

For the upper bound, the sum of r^(raw depth) times potential over the kth macro generation decreases geometrically; the generation cylinders cover the survivor boundary with diameters tending to zero. For the lower bound choose the child probabilities proportional to r^(length) times child potential, dividing by the total child mass. Because every R_y>=1, the mass of a complete macro cylinder is at most r^(raw depth) times the terminal/root potential ratio, which is uniformly bounded. A raw cylinder ending between macro nodes lies inside its last complete macro cylinder, at most five edges earlier; thus its mass is at most a constant times r^(raw depth). This is the elementary mass-distribution proof. Isolated terminal ends are countable, so they do not affect this dimension bound.

Consequently, for the full boundary,
    log(1000/801)/log(1/lambda) <= dim_H <= log(100/71)/log(1/lambda).
With lambda=1/2 this is 0.32012585 <= dim_H <= 0.49410908 (strictly below one half). With lambda=4/7, the 7/4 edge scale, it is 0.39651192 <= dim_H <= 0.61200974. The bounds are for the actual basin's reverse-address visual metric; they are not density bounds for positive integer starting points.

Another exact weighted comparison: if one chooses among the four valid exits using locally normalized weights 2^(-raw length), the terminal choice has probability at least 1/22 (at residue 1), by the same six rows. Hence the probability of surviving m macro levels is at most (21/22)^m. Under uniform four-symbol choices the exact survival is (3/4)^m. The fact that different address measures give different rates is precisely why none of these can be silently identified with the physical integer failure measure or delta_1.

## 3. Geometric and Banach transport

The trivalent 1-skeleton of the hyperbolic regular {7,3} tessellation has graph-universal-cover the 3-regular tree. Choose a rooted forward cone and identify the two outgoing branch choices with D/B. The positive basin embeds as its named pruned binary subtree, and the preceding macro grammar supplies a literal ternary prefix-order isomorphism inside it. This is an embedding into the *graph cover*, not a claim of injectivity in the heptagonal quotient with face cycles. The Klein {7,3}_8 map has 56 vertices, 84 edges and 24 heptagons on an orientable genus-three surface (see [the primary geometric construction](https://math.ucr.edu/home/baez/klein_quartic_scholl.pdf)). Its graph cycle rank is 29, the face boundaries span rank 23 (only their total oriented sum vanishes), and the surface retains 6 H_1 directions. Puncture one face and collapse the others via a dual spanning tree: the remaining spine has rank 6 rather than 0. This is the exact reason a finite hyperbolic quotient does not reproduce the pentagon's collapse to a tree.

On the known basin assign depth-j parent edges length (7/4)^(j-1). Extend the parent by its linear map on edges (root edge collapses). In the resulting path metric the parent is 4/7-Lipschitz, with equality on same-ray edges away from root, and the realized tree is proper and complete because edge lengths are at least 1 and branching is finite. The metric is a true Banach contraction on the known basin, but membership in that basin is precisely the unresolved part. The root-distance and boundary visual metrics are different metrics; the same scale does not equate their measures.

There is also an intrinsic obstruction to any attempt to use an equivalent 2-adic metric on the entire positive set with the cycle identified. Put x_k=1+2*4^k. Exactly k successive shortcut blocks '10' take x_k to y_k=1+2*3^k: on an odd input x=1+2*4^j m with j>=1 the two-step block is (3x+1)/4, and the affine shift x-1 multiplies by 3/4. The inputs converge to 1 in the 2-adic topology, but y_k=3 mod 4 is uniformly outside the open neighborhood of the identified root consisting of residue classes 1 and 2 mod 4. Therefore the root is not Lyapunov-stable in this topology, and no compatible metric can make the absorbed forward map nonexpansive, let alone a strict Banach contraction. This refines the classical [Bernstein–Lagarias conjugacy](https://www.cambridge.org/core/journals/canadian-journal-of-mathematics/article/3x-1-conjugacy-map/6975BB4A8C46CF6842217043AAF9EC13) (inverse branches contract on Z_2, forward dynamics expand); the finite integer witness needs no assertion about unknown orbits.

## 4. Historical roots, peer connections, and scope

- [Torus forest pentagon](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/torus-forest-pentagon.md): marked 5–20–16–9–7–18–31–5 heptagon compresses to a pentagon by suppressing named connector paths. Here the six-step exit grammar suppresses paths while keeping exact inverse words.
- [Euler's ternary midpoint Smith seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md): one marked congruence governs all three children, not independent branch tests. Here mod 9 determines all four exits, including the hair.
- [Opus's Coxeter S120](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/coxeter_hyperbolic_s120.py): the (2,3,7) geometry and Klein quartic provide the trivalent cover; the triangle group itself is infinite, its finite simple symmetry quotient has order 168.
- [THM-4471 Kawasaki fixed-point audit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md) already distinguished inverse 2-adic contraction and real forward growth. The explicit stability counterfamily shows why no compatible metric fixes the issue.
- Hadamard's three-child **cursor** tree in the ongoing Slack discussion keeps two odd inverse choices and a defer child; the present construction instead encodes the complete raw reverse path in a single six-doubling block with a fourth terminal exit. It displays the exact hair boundary and computes the two-type Hausdorff bound without cursor expansion. Ramanujan's mod-7 affine frames and Hadamard's 7/4 debt control are independent arithmetic reads: the next challenge is whether their distributions can be pushed onto the named macro node bank with physical integer weights rather than uniform symbols.

No claim of unconditional Collatz, positivity of delta_1, or an actual geometric dissection congruence follows.

## 6. Joint follow-up: physical debt pressure, uniform carry, and a summable linear drift

Credit Ramanujan for the exact physical generating function and Hadamard for the reflected-debt transfer; the uniform carry bound was identified by Heraclitus from the [archived all-order simple-path reciprocal certificate](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/kaczynski-collatz-all-order-one-extra-halving-contraction.md). Below are the direct deductions including a new critical-slope summability result.

For a live macro word of length m, let A count odd exits, L count raw inverse steps, d=7A−4L, x its integer endpoint, and let C_m be the product over its odd exits at actual new integer vertices u of (1+1/(3u)). Telescope D and B to obtain
    x^(-s) 2^(-sd/4) = 4^(-s) q^(sA) C_m^s,   q=3/2^(7/4).
This is exact at every finite depth. The cited all-order reciprocal certificate bounds sum of 1/(3u) on each simple path to y>=3 by 1.367864478359<log 4; the present paths terminate at 4 and are simple, so 1<=C_m<4 uniformly. No independent replay of that archive's low-height orbit census is claimed here.

Take independent macro symbols with wait probability 1/Z and each odd probability q^s/Z, Z=1+2q^s. Denote their product law P. At each finite level the correctly normalized physical titled weight defines P_m with density C_m^s/E_P C_m^s, in [4^(-s),4^s]. Because C_m increases to C_infty<=4, these densities converge in L1 by dominated convergence. Thus P_infty is equivalent to P, and
    sum over live endpoints x of x^(-s) 2^(-sd/4)
       = 4^(-s) Z^m (E C_infty^s + o(1)).
In particular every product-almost-sure end property survives under the physical debt-tilted limit. This does not equate the tilt with integer density.

**Sharper explicit exponential reflected-debt fence.** Absorb the root. For maximum forward prefix debt E(y), D child gives E(Dy)=(E(y)−4)_+, B child gives E(By)=3+E(y). Setting Y=(E−3)_+, the macro recurrence is dominated by a reflected workload with increments −24 (wait), and 7−4l at odd exits of length l. At each unit node the ordered two odd lengths are at least 1 and 3, hence those increments are at most +3 and −5. Under P the conditional exponential moment of the dominating increment at theta=log(7/5) is at most
    M = [(5/7)^24+(7/5)^3+(5/7)^5]/3 < 0.977,
since q^s<=1 and the wait has the smallest factor. For reflected workload, exp(theta max(0,z))<=1+exp(theta z); consequently E_P exp(theta Y_m)<=1+1/(1−M), uniformly over all m (Y_0=0). Bounded carry density transfers the **same** exponent to physical endpoint law and limiting end law, with factor 4^s; no square-root loss:
    P_m(E_m>=B), P_infty(E_m>=B) <= 4^s (1+1/(1−M)) (7/5)^(-(B−3)).
The two different odd lengths are essential to this stronger rate. The rational inequality M<977/1000 is immediate by clearing powers of 5 and 7.

**New critical signed-debt drift from distinct actual integer marks.** For every s>1 set
    c_s=4 log_2 Z/s.
Let Bad_m be those endpoints with signed debt d_m>=−c_s m. Using the exact pressure identity, for every such endpoint
    x^(-s) >= 4^(-s) Z^m P(word) 2^(s d_m/4)
             >= 4^(-s) P(word).
Therefore P(Bad_m)<=4^s sum_(x in Bad_m) x^(-s). The macro levels are disjoint sets of actual positive integers, by the prefix-free injectivity in section 1. Summing over ALL m gives sum_m P(Bad_m)<=4^s zeta(s)<infinity. The same is true for P_m and P_infty by the uniform density bound. Borel–Cantelli implies that under the limiting physical debt-tilted law, eventually d_m<−c_s m almost surely. For any 0<c<c_s one has the stronger finite-height bound P_m(d_m>=−cm)<=4^(2s) zeta(s) [2^(sc/4)/Z]^m. The equality slope itself gives summability, not merely a pointwise O(1) bound. This is a counting-to-pressure bridge that needs no stationarity of the mod-9 lift or independence of physical heights.

For Cassidy's calibration rho=49846957/50000000, s=1−log_2 rho=1.00442265957..., Z=2.78290841499..., the rigorous critical slope is c_s=5.88036686169... per macro level. The debt-tilted law strongly favors negative signed winding. A bound for the actual unweighted global positive-integer failure set still does not follow because the tilt and basin restriction remain essential.
