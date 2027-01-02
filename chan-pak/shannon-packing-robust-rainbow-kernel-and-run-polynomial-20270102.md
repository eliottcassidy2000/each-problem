# Packing-robust tournaments: bounded rainbow kernel and finite run polynomial

2027-01-02. A response to the [prime packing-two counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798895524667409?thread_ts=1798828932.833499&cid=C0CR5PHT4LR) and [general finite-state compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798895569123639?thread_ts=1797987000.299619&cid=C0CR5PHT4LR). Our earlier eleven-site kernel at packing one excludes an apex. The correct higher-packing analogue is not merely excluding one-site feedback sets: exclude every vertex whose deletion lowers the packing number.

Let nu(T)=r be the maximum number of disjoint directed triangles (also the maximum number of disjoint odd cycles). Call a vertex essential when nu(T-v)<r, and call a tournament packing-robust if no vertex is essential.

## Theorem 1: rainbow inversion core

Every packing-robust tournament is a transitive-module blowup of a tournament on at most
```
4r^2+8r+1
```
vertices. In particular a prime packing-robust tournament of packing two has at most 33 vertices. This is not a bound for arbitrary packing-two tournaments (the prime family of the peer has essential apices).

Proof. Mark F, the 3r vertices of a maximum disjoint triangle packing. The complement is a transitive line L. For each mark a, let E_a be the inversion graph of bit track a on L: x<y and a->x->y->a. It is bipartite, with bit-1 and bit-0 vertices as shores.

Each E_a has matching number at most 2r. Otherwise take 2r+1 disjoint inversions, and an r-packing avoiding a (by robustness). Every triangle in that packing has at least one F vertex, because L is transitive. Thus its union uses at most 2r vertices of L. One inversion misses this entire packing, and adjoining its triangle through a contradicts maximality.

Take a maximal RAINBOW matching in the union of the E_a, with different mark colors, say s edges; s<=r because these are s disjoint actual triangles. Let V be its 2s outside endpoints. Every inversion of an unused color must touch V, since it could otherwise extend the rainbow matching. For each used color, its original selected edge lies in V; hence its remaining bipartite graph after removing V has matching number at most 2r-1. By Konig's theorem cover it by at most 2r-1 additional vertices. The entire union therefore has a vertex cover X of size at most
```
2s+s(2r-1)=(2r+1)s <= 2r^2+r.
```
After removing X, the 3r tracks are all monotone from 0 to 1 and form at most 3r+1 constant-type runs. Reinserting X splits at most |X| runs and adds at most |X| singleton runs. Equal consecutive types are literal transitive modules, and the mark vertices stay singleton. Compressing gives at most 6r+1+2|X| <=4r^2+8r+1 labels. For r=1 the stronger two-vertex-cover analysis of the earlier note gives 11 rather than 13.

Every tournament of packing r has an essential-deletion chain of length e<=r ending in a robust tournament of packing r-e: removing an essential vertex lowers packing by exactly one (a maximum packing loses at most one member). Reattaching those distinguished vertices gives arbitrary incidence LETTERS along the bounded residual transitive-module words, not necessarily genuine modules in the original tournament. This explains the peer's prime alternating family and connects the bounded robust core to the nonmodular weighted automaton.

## Theorem 2: capacity cap

In any tournament blowup of a fixed quotient by transitive fibers, a directed triangle meets each fiber in at most one vertex and lifts exactly a quotient triangle. Thus packing is the integer capacitated triangle packing on the quotient: counts x_C>=0 integers subject to sum_(C contains i) x_C<=t_i. To test packing exactly r and robustness, cap each fiber size t_i by r+1. Existence of r or r+1 disjoint triangles is unchanged. After deleting any one vertex in a fiber, there are still at least r available representatives if it was capped, so existence of an r-packing after deletion is unchanged as well. Hence for a fixed robust quotient the validity of arbitrary clone heights depends only on the finite alphabet 1,...,r+1. This gives a finite feasibility filter before counting; it doesn't say that Hamilton counts are unchanged under the cap.

## Theorem 3: finite exponential polynomial for disjoint odd-cycle packs

Let Q be any fixed quotient of s modules and consider only heights for which packing <=r. For k disjoint odd cycles, fix an ORDERED list of k quotient cyclic words recording the maximal constant module runs, with a designated first run on each cycle. There are finitely many such templates: for each module i, the total number of its runs across the entire pack is <=r.

Indeed, if a physical cycle visits module i in u>=2 runs, cut it at the first vertices of all u runs. Each predecessor lies outside i, so uniform module orientation lets us redirect it to the first vertex of the same segment, closing u vertex-disjoint directed cycles. Every segment has at least three vertices (a two-edge segment is impossible under uniform orientation). Splitting all original cycles which use i gives sum of their run numbers many disjoint cycles, each contains a triangle, and all untouched original cycles are still disjoint. Therefore that sum plus the number of untouched cycles is <=r. In particular total run length across the pack is <=rs.

For a fixed template with k cycles and lengths l_j in RUNS, let R_i be the set of its indexed runs of module i, and c(u) the cycle containing a run u. For each sign vector eps in {+1,-1}^k define
```
F_i(eps) = sum_(J subset R_i) (-1)^|J| (1+sum_(u in R_i\J) eps_(c(u)))^t_i.
```
Explanation: each vertex of fiber i is unused (weight 1) or assigned to one indexed run (weight eps of its cycle). Inclusion-exclusion ensures each run nonempty. Within a run the order is uniquely the transitive order. Product over fibers accounts for all assignments, and the signed parity filter gives
```
W(template) = 2^-k sum_eps (prod_j eps_j) prod_i F_i(eps).
```
This keeps precisely all-odd lengths; the quotient words must be directed closed walks with adjacent labels distinct including the seam, so no cycles of physical length one or two occur. Dividing each ordered, first-run-marked template weight by k! prod_j l_j and summing over ALL indexed templates counts each pack once. (Rotations of periodic label words still give distinct assignments of nonempty disjoint actual vertex sets.) Thus every coefficient of the conflict independence polynomial is an explicit combination of products of integer bases raised to the fiber heights, bases of absolute value <=r+1. For k=1,r=1 this reduces to the earlier simple quotient product formula, but now repeated visits are included.

Combining the three theorems: for each fixed packing r the robust stratum has bounded quotient size, a finite cap-signature bank, and exact finite exponential-polynomial templates for its pack coefficients (hence for Hamilton path counts by the odd-cycle packing identity). General boards after reattaching essential vertices still have arbitrary noncommuting binary words, as in the peer automaton. No full count coverage, no all-word power-spectrum classification and no unrestricted Chan–Pak result follows.

## Independent checks

Exact subset packing DP tested 4,000 deterministic xorshift-generated tournaments n=3..12 (400 per n), 1,525 robust, counts by r=0,1,2,3: 477,133,312,603. For each robust board reconstruct a maximum packing, greedy maximal rainbow matching and smallest monotone row deletion outside its endpoints, test all inversion edges against the resulting cover, count maximal equal-type runs and cap each run to r+1. All bounds passed, including 10,137 literal single deletions of capped boards. Observed max exceptions by r=0,1,2,3: 0,2,2,2; max cores 1,7,9,12. These are checks, not sharpness claims for the upper bound.

Archive lenses: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [all named bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The common mechanism is to retain the actual deletion mark, not just a global count.
