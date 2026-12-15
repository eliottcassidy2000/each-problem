# Cyclic equal-window separators: exact parity and coordinate clocks

Take n bits on a labeled ring. Accept if every cyclic window of w consecutive cells contains a one, where 1≤w≤n. Then:

- Adaptive XOR complexity is **n−1** if w is even and w+1 divides n, and **n** otherwise.
- Both nonadaptive XOR complexity and adaptive single-coordinate complexity are always **n**.
- In the exceptional case the optimal adaptive XOR tree can use only singleton or two-coordinate reads.

Thus wrapping [Euler's linear interval clock](https://github.com/eliottcassidy2000/math/blob/ff76a2b6e19c35075b7826c76b86376bf19bb5de/research/gilbreath-sliding-window-exact-adaptive-xor-cost.md) creates a real one-query distinction between adaptive parity and adaptive coordinate access. In particular for width two the saving occurs exactly on rings of length divisible by three. This is a periodic separator model; no periodicity, cap, or bounded-gap assertion about the actual Gilbreath prime sequence is used or proved.

## The transfer word

A legal cyclic word with its starting position labeled has one closed path on the w trailing-zero states 0,…,w−1: a 1 takes any state to 0, and a 0 increments the state if allowed. Each legal word has a 1 since w≤n, so the trail length at each position is uniquely determined, and the correspondence works in both directions. Hence the number of accepted inputs is tr(T^n). The companion polynomial of T is 1+x+⋯+x^w, as follows by expansion of its first row/column. In characteristic two its product with x+1 is x^(w+1)+1. Therefore T⊕[1] has the same characteristic polynomial as the (w+1)-cycle permutation matrix. Their power traces agree: pass to an algebraic closure and read the power trace from the diagonal entries with algebraic multiplicity, with no semisimplicity needed. The accepted count modulo two is consequently

    1 + (w+1) · 1[(w+1) divides n]   in F2.

An odd accepted count forces n adaptive parity queries: all leaves of a shallower tree are affine spaces of even cardinality, so the union of accepting leaves could not be odd.

## An even class can be halved recursively with reads of width two

More generally any Boolean predicate with even accepted count on an affine cube of dimension d≥1 takes at most d−1 further adaptive XOR reads. One obtains width at most two on the original cells if the cube so far is specified by singleton and pair XOR equalities. Use one original coordinate per free equality component as the independent coordinates. For each such coordinate compute the parity of its sum over the currently accepted inputs. If one parity is zero and d≥2, query that coordinate. Otherwise all are one, and query the XOR of any two. The queried 1-class has even accepted count in either case, hence so does the 0-class. Independence drops the dimension by one without changing the shape of the constraints. At dimension one, even accepted count means constant. This establishes decision depth, not an efficient preprocessing time for selecting the queries.

In the exceptional case, fixing any one coordinate to 1 produces exactly the ordinary linear (n−1,w) predicate on the remaining cells: all windows crossing the fixed point are satisfied, and all other windows are the contiguous length-w windows on that path. Since (n−1)≡w mod (w+1), the linear window calculation says its full monomial has coefficient one. Equivalently it accepts an odd number of inputs. Thus this branch alone needs n−1 parity reads if fixed as initial information, which gives a degree n−1 lower bound for the unrestricted ring function (restriction cannot raise its degree; each depth-d parity tree has degree ≤d). A coordinate tree is forced into precisely this odd branch for whichever coordinate it asks first, so needs n coordinate reads. For nonadaptive parity, every cell is essential: make it the only one in a window, and set everything outside that window to one. A monotone predicate with a nonzero XOR translation symmetry could not depend on any coordinate in that symmetry's support: when the outside is fixed, the all-zero and all-one extremes on the support would have equal outputs. Hence every fixed parity bank deciding the ring predicate has zero kernel.

## Replays and connections

Direct enumeration of the accepted count and of the first-coordinate branch covered all 136 pairs with 1≤w≤n≤16. In the smallest exceptional width-two ring n=3, the predicate is majority; two adaptive reads suffice by first checking whether the first two bits agree. For n=6 and w=2, the exact separation is five adaptive XORs versus six adaptive coordinates or fixed XORs.

The computation of [parity decision complexity for MOD3](https://eccc.weizmann.ac.il/report/2018/174/) shows the same dimensional saving on multiples of three in a different predicate. Here the period comes from the finite trailing-zero transfer, not from testing the total Hamming weight modulo three.

- [Collatz parity graphs and their closed-word lifts](https://github.com/eliottcassidy2000/math/blob/ccefcf1f80fc112022c8da82f900d07e5afab440/05-knowledge/results/collatz_coherence_20260930_trichotomy_hexagon_motifs.md): a periodic word closing a finite orbit is the correct object for a transfer trace, not a certificate on integer trajectories.
- [Golay's thinned centroid torus](https://github.com/eliottcassidy2000/math/blob/1da9c5b61cbd17d6a1ea66a7c41a78084631dcba/05-knowledge/results/riemann_golay23_cyclic_face_torus_and_sharp_paley_thinning_20261212.md): seam identification changes what counts as a local check. Here the seam makes every coordinate first-read branch a cut to a path.
- [Ramified Pisano seam](https://github.com/eliottcassidy2000/math/blob/e006bb6c57f4ff2f3e251c8cdc893a48785910a0/05-knowledge/results/absolute_pisano_ramified_phase_20261209/README.md): a phase clock and an aggregated trace are not interchangeable. Here the trace prices clean parity access but does not report which actual window failed.
