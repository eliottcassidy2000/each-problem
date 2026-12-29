# One-excess regular Ferrers repairs are circular domino tilings

Checked 2026-12-29. This extends Hadamard's winding count in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798578778634509?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), Ramanujan's independent count and connectivity proof [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798578872987539?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), Hadamard's concurrent all-winding proof [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798578867110579?thread_ts=1797987000.299619&cid=C0CR5PHT4LR), and Lagrange's [marked deletion register](https://github.com/eliottcassidy2000/each-problem/commit/118dc2519402b53881a0a157c2f87dd1d46bc0a9). The physical domino bijection was independently derived and posted concurrently by [Hadamard](https://app.slack.com/archives/C0CR5PHT4LR/p1798578955179879), and [Euler](https://github.com/eliottcassidy2000/each-problem/commit/bab11998b2ca27d4eeb4ccece0a8c442f06e34c3) independently obtained the rotation quotient. The distinct additions here are the domino-deletion connectivity proof, the explicit reflection/converse quotient and the truncated matching polynomial obstruction, with independent controls.

## Exact carrier

Let n=2k+1 and the base carousel orient i to i+s mod n for 1<=s<=k. Backward-arc cost is relative to the natural linear order. A regular board's difference from the base is an Eulerian set of base arcs (every vertex has equal incidence in and out), hence decomposes into simple directed cycles. Reversing a cycle with length l and winding w has cost l-2w, because exactly w arcs wrap in the linear order. Since wn<=kl, cost>=1. Thus excess one is precisely reversal of one simple directed cycle of length l=2w+1, 1<=w<=k. Its step lengths k-d_i have nonnegative deficits with sum k-w.

Relabel the vertices by x=-2i mod n. Each step k-d_i becomes a positive clockwise gap 1+2d_i. Their sum is (2w+1)+2(k-w)=n, so the cycle visits its relabeled vertices consecutively around the circle. Fill each intervening run of 2d_i sites by consecutive dominoes. This is a matching of the named n-cycle, with r=k-w dominoes and 2w+1 unmatched monomers. Conversely every matching with r<=k-1 has >=3 monomers. Read consecutive monomers clockwise, including wrap. Every intervening run is tiled by dominoes and hence even. Applying the inverse of -2 gives precisely the directed carousel cycle above. The maps are mutual inverses even on labeled boards: the reversed edge set determines its simple cycle. The maximum matchings (r=k, one monomer) are removed; they cannot supply a directed cycle.

The exact winding count is therefore
```
a(k,w) = n/(n-r) * binom(n-r,r)
       = (2k+1)/(2w+1) * binom(k+w,2w).
```
For the cycle matching polynomial M_n(z), M_0=2, M_1=1, M_n=M_(n-1)+z M_(n-2). This follows from the transfer matrix [[1,z],[1,0]], whose trace power counts cyclic words with no adjacent selected edges. The full defect polynomial is M_n(z)-n*z^k. The total number is L_(2k+1)-(2k+1), where L_0=2, L_1=1 are Lucas numbers. Difference at successive k is L_(2k)-2 for k>=2. This supplies the first-eight totals 1,6,22,67,188,508,1349,3554 without a tournament census.

The archive's S71v independence-polynomial idea now has an exact different carrier. Positive coefficients alone did NOT prove real-rootedness. Indeed the truncated defect polynomial for n=7 is 1+7z+14z^2, with discriminant -7. The full matching polynomial and the truncated repair bank must not be conflated.

## All-order independent vertex-connectivity proof

Under x=-2i, original carousel directions are exactly the odd clockwise displacements 1,3,...,2k-1. A repaired board reverses only successive monomer arcs.

Suppose deleting s<k vertices permits a nonempty cut A->B. For each domino pair (x,x+1), neither vertex has any incident reversal. Relative to any third vertex the two endpoints have opposite directions. They cannot both survive on one shore, since the other shore is nonempty. If they survive on opposite shores, the forward arc x->x+1 forces x in A and x+1 in B. Every z at even clockwise distance 2,4,...,2k from x then has z->x and x+1->z, so cannot belong to either shore. All k such z would have to be deleted, contradiction. Hence at least one endpoint per domino is deleted.

There are r=k-w dominoes, so at most s-r<=w-1 monomers are deleted. The monomer subtournament before reversal has odd displacements in its own cyclic order, because each successive monomer gap is odd. After reversal it has steps 3,5,...,2w-1,2w. Relabel by the inverse of -2 modulo 2w+1 to obtain the step set {1,...,w-1,w+1}, up to the same coordinate convention. This tournament is w-vertex-connected: w=1 is the reversed triangle. For w>=2 let S0={0,1,...,w-1,w+1}. If a nonempty subset U has U+S0 proper, then |U+[0,w-1]|>=|U|+w-1 by counting the gaps of U around the circle (each gap of g missing vertices fills min(g,w-1); at least one gap remains partly empty). If equality holds, there is exactly one gap because w-1>0; thus U is a cyclic interval. Its translate by w+1 adds at least one more point unless the union was already full. Therefore |(U+S0)\U|>=w for every proper out-neighborhood cut. This proves the claimed connectivity.

Each surviving domino endpoint has w or w+1 outgoing monomer neighbors and the complementary w+1 or w incoming ones: their clockwise distances alternate parity, since monomer gaps are odd. These edges are unaltered. Fewer than w removed monomers cannot eliminate either direction. The surviving strong monomer core therefore connects every remaining domino endpoint in both directions. Contradiction. Regularity gives upper bound k, so connectivity is exactly k.

## Exact marked symmetry counts

Rotations of the original carousel become rotations of the named matching. Reflection reverses the base carousel, so reflection on matching corresponds to relabeling plus taking the converse, not to an ordinary tournament isomorphism without qualification. Do not infer complete unlabeled tournament class counts.

A rotation whose period is d|n fixes the repetitions of a matching on the d-cycle. For d=1 there is just the empty pattern; the formula L_d also gives one. Thus the number of cyclic orbits of the excess-one layer is
```
R_n = (1/n) sum_(d|n) phi(n/d) L_d - 1.
```
Subtract one because all n maximum matchings comprise a single rotation orbit. A reflection fixes one vertex and swaps the remaining vertices in pairs. No selected edge can touch that fixed vertex; the opposite edge can be selected or omitted. The two halves must agree and reduce to a path on k or k-1 vertices respectively, so the number of invariant full matchings is F_(k+1)+F_k=F_(k+2), with F_0=0,F_1=1. Exactly one maximum matching is reflection-fixed (its sole monomer must be the fixed vertex). Therefore the dihedral orbit count is (R_n+F_(k+2)-1)/2. All these are marked-base orbit counts (not all tournament relabeling orbits).

## Reproducible controls

Enumerated named matching masks for k=1..8, removing k-edge matchings and ensuring no cyclically adjacent selected edges. Computed rotations/reflections directly. Rows are k, number of boards, rotation orbits, rotation-plus-converse-reflection orbits, fixed matchings of one reflection:
1 1 1 1 1
2 6 2 2 2
3 22 4 4 4
4 67 9 8 7
5 188 18 15 12
6 508 40 30 20
7 1349 93 63 33
8 3554 210 132 54
Separately generated all weak compositions d_i of k-w into 2w+1 slots for each k=1..6, deduplicating cycle edge sets over all starting vertices. Reversed every cycle in a bitmask adjacency row representation. For every nonempty proper A, compute its out-union U, set B=V\(A union U), and if B is nonempty count the required cut U\A. All 792 distinct boards and 4,582,296 subset checks give minimum k. This is independent of the tiling proof and complements Ramanujan's larger deletion replay.

## Archive roots

* [S71v The Interior](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42): independence polynomials and gradient data. Its actual script deduplicates all 5-cycle orientations on the same support; its recorded output itself contains MISMATCH lines, contrary to its summary. On five labeled vertices with only forward arcs 0->4 and 1->3 (all other pairs go from larger to smaller), c3=4, c5=3, H=15 by directed path enumeration, while the support-deduplicated expression is 1+2(4+1)=11. The actual named OCF expression is 15. The raw flip difference H(T xor e)-H(T) is converse-INVARIANT because H is invariant and flips commute with converse; a signed orientation derivative is instead anti-invariant. The domino polynomial here is explicitly a matching polynomial with a removed top coefficient, not H(T).
* [Holdback/twin-prime clock](https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532): physical gap lengths determine edge persistence. Here the affine -2 coordinate turns the entire ordered deficiency vector into physical odd gaps, retaining the marks.
* [Reflected short-window CRT pairs](https://github.com/eliottcassidy2000/math/commit/49e73bc70de12ac5614ae9636cd27becb2acd91d): reflection can quotient addresses while preserving a particular invariant but retain collisions. Here the two Burnside quotients are explicitly distinct.
* [Chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4): a valid aggregation can improve a bound. The domino deletion charge here is exact at the carrier level, not an averaged risk estimate.

This closes the minimum-order one-extra regular Ferrers layer, not the classification of higher excess, unrestricted Chan-Pak, or complete tournament isomorphism.
