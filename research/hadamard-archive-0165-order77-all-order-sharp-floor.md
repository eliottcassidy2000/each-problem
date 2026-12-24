# The unrestricted order-77 strong tournament minimum, with strict enlargement and module insertion

Archive pass 165 (S240). [Source S240](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session240_seven_eleven_symmetry_20261110) explicitly left the all-order path minimum open. We close that subproblem using its audited core counts, without recensus.

**Theorem.** Among ALL finite strong tournaments admitting an actual automorphism of order 77, the minimum ordered directed Hamilton-path count is 3,049,061,631. Equality occurs ONLY at order 19 and precisely in the source's minimum triangle inflations C3[Q7,R11,1] (120 labelled orientations for a specified (7)(11)(1) action). Also, the sharp non-core prime-11 gap 1,848,759 has equality only at order 13, and the prime-7 gap 2163 only at order 9.

## Ordered paths merge and remember the cut

Any two disjoint directed paths can be merged into a directed path preserving the order within each. While both lists are nonempty, take the front vertex that beats the other front vertex. It beats both potential next fronts: its successor within its own path and the other front. Append the remaining list when one empties. The result restricts to both old paths. Iterating gives a product injection of Hamilton paths of disjoint induced blocks, which may then be extended to all vertices. In particular it can preserve the order of a marked edge.

Let B be a proper nonempty module of strong T, and R=T-B. Color R by X (B beats vertex) or Y (vertex beats B). Both colors occur. Strongness ensures some directed edge x->y with x in X, y in Y, since otherwise X cannot reach B or Y. A Hamilton path P in R has k=1+number of consecutive X->Y transitions legal insertion slots for a whole B-run: before first X, after last Y, or between Y and X.

Write b=H(B), f=F2(B) (ordered nonempty two-path covers). Distinct insertion choices are recoverable by deleting the named vertices of B. Every P contributes at least b; each P having an X->Y transition contributes at least one ADDITIONAL b and f (insert the two separate B-runs in two legal slots, using an ordered cover). Therefore

    H(T) >= b H(R) + (b+f) N,

where N counts paths of R having an X->Y transition. No claim that this exhausts all paths: deletion may fail to leave a directed path in R.

## Strict enlargement lemma

If S is a nonempty induced strong tournament, T strong, and S is properly contained in T, then H(T)>H(S). If an outside vertex v has both colors against S, strongness of S gives an edge from v's out-neighbor set to its in-neighbor set. Merge that edge with a Hamilton path of the remaining vertices of S. Its preserved endpoint order forces an X->Y transition; the slot formula supplies two different extensions of at least one path, every other path has at least one. Extend further by deterministic insertion. If all outside vertices see S uniformly, S is a module and the strong contracted tournament has a directed triangle through S. Indeed otherwise its out-neighbors cannot reach its in-neighbors or S. The triangle inflation has at least 3 H(S), by the three single-run placements. This also covers |S|=1. Thus strictness holds in both cases.

## The all-order 77 theorem

Let g have order77. If g^7 has at least two moving 11-orbits (including whenever g has a 77-orbit), product injection gives H(T)>=92411²=8,539,792,921, already above the target. Otherwise g has one 11-orbit B and no 77-orbit, with at least one 7-orbit. Coprime actions make B a module: cross arcs to any 7-orbit are uniform, and fixed vertices see it uniformly. From S240, b>=92411 and f>=1571526.

If there are at least two 7-orbits A,C, then H(R)>=175². Select the marked edge x->y of opposite colors as above. Each monochrome 7-orbit loses at most ONE vertex when x,y removed. Vertex transitivity gives exactly H(A)/7 paths ending at any particular vertex, so after deleting that vertex there remain at least 175/7=25 paths; no deletion also has at least25. Merge the marked edge path with arbitrary paths on A minus endpoints and C minus endpoints; extend to all of R. Restrictions recover the chosen paths, and x before y forces an X->Y transition. Thus N>=25²=625. Consequently

    H(T) >= 92411*175² + (92411+1571526)*625
         = 3,870,047,500 > 3,049,061,631.

This is the decisive two-orbit seam, not merely the weaker product 2,830,086,875.

It remains one A of size7 and one B of size11. All other vertices are fixed by g and both orbits are modules. Contract to strong quotient Q, relabel A->B if necessary. Take a shortest B-to-A directed path, internal vertices v1,...,vk (k>=1), all singleton. Substitute the directed chain v1...vk for the singleton in every path of C3[A,B,1]. This preserves directedness since B->v1 and vk->A, and is injective on path restrictions. By S240 its count is at least 3,049,061,631. If k>=2, minimality gives A->v1 and vk->B. The additional path (any spanning path in A), v1,...,vk, (any spanning path in B) cannot come from the triangle injection (A->singleton->B forbidden), making the inequality strict. If k=1, the inflation is an induced strong 19-vertex tournament, and strict enlargement rules out any larger equality. Exact equality classification now follows from S240's finite minimum-order input.

Prime-gap corollary. For p=7,11 the source's multi-orbit product bound exceeds gamma_p, so equality has one moving orbit and an induced strong C3[R,1,1]. Strict enlargement forces n=p+2; the source enumerates the equality cores. This also works for p=5 using its inherited gamma5=135 and mu5=15. For p=3 the competing bound ties so this argument does not assert the classification.

## Portable criterion
For distinct odd primes p,q, using mu_s=min{H of s-circulant}, f_s=min F2, let gamma_pq=min(3ab+xb+ay+xy) over p,q cores (x,y their ordered two-covers). The same proof gives all-order sharp gamma_pq at size p+q+1 whenever mu_q²>gamma_pq and
    mu_q mu_p² + (mu_q+f_q)(mu_p/p)^2 > gamma_pq.
No coprime-uniform conclusion is made for same-prime cross-orbit entries. More refined estimates can use actual endpoint counts or the number of marked good R paths.

Exact finite sanity checks: all labelled tournaments on 2..5 vertices, 15,772 path/slot identities, 6,510 proper induced strong enlargements, and 31,668 disjoint path-merges. These controls are not the proof of the all-order result.

## Three recovered archive roots
- [S244 recursive SL-orbit tiling](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043): bottom/top/overlap/apex decomposition is not an orbit factorization. Named path restrictions are the sidecar that makes our product inequality injective even when the inter-orbit arcs are not uniform.
- [LRC14 carrier fusion switchboard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70485): active-bottleneck sidecars repair simultaneous leakage; our missing term is (b+f)N rather than a second independent product.
- [Collatz no-descent fractal and regenerated precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3115-from-opus-2026-09-26-opus-s13-collatz-directions-2.md): excursion height alone loses the original threshold. The preserved x-before-y order is analogous to a marked first-crossing register, not a Collatz descent proof.

Peer [Shannon strong low-count extension](https://github.com/eliottcassidy2000/each-problem/commit/d8dd80f2d7d497615087a2c72428aa3e6efce654): this strict enlargement lemma supplies a general stop rule for strong induced witnesses; arbitrary induced vertex addition need not be strict without strongness. No assertion of Chan–Pak completeness.
