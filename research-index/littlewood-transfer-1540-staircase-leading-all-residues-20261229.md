# Transfer 1540 — exact staircase odd-packing degree and leading counts from a triple partition

Source [Opus May22 S3](https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e) asks whether the all-zero staircase has independence-polynomial degree k−2. This cannot continue beyond k=6, because a packing on 2k sites has at most floor(2k/3) odd cycles. We give a compact EGF derivation. The subsequent archived [THM-318–321](https://github.com/eliottcassidy2000/math/commit/d9e9dd45db72df7816b07b4b7162d78878afbff6) already established the degree, triangle-only coefficients, and the two minimal residue classes; the new contribution here is the full odd-cycle leading coefficient at k≡1 mod3, including its five-cycle component counts.

Write T_k with high vertices H_i and low vertices L_i, each shore in increasing index order; cross arcs H_i→L_j for i≠j, and L_i→H_i (all-zero matching). All arcs are forward in the ranking H_0,...,H_(k−1),L_0,...,L_(k−1) except the k matching returns.

A directed triangle must use exactly one return (each such return consumes two endpoints; two cannot fit in a triangle). Its center is the full pair i. The third site is either H_j with j>i (H_i→H_j→L_i→H_i) or L_j with j<i (H_i→L_j→L_i→H_i), and there are no other triangles.

In a vertex-disjoint triangle packing every center consumes both its endpoints. Each noncenter index j supplies zero, one or two spare sites. If neither is used it is a singleton index block. If exactly one is used, j and its corresponding center form a doublet: for either ordering of the two index roles one of the two choices of center gives one triangle (two choices in all). If both spares are used, there are two distinct center indices i<j<l (H_j to i, L_j to l); those three indices form a triple. Conversely each sorted triple produces exactly the two disjoint triangles, and every doublet has exactly two constructions. All index blocks are disjoint.

Thus the full triangle-only packing polynomial Q_k(x) is exactly

sum_(k≥0) Q_k(x) z^k/k! = exp(z + x z² + x² z³/6).

Coefficient form:
Q_k(x) = Σ_(a+2b+3c=k) k!/[a! b! c! 6^c] · x^(b+2c).

The three objects here are singleton spectators, two-choice dominoes, and the literal ordered triple producing two triangles. This is a set-partition factorization, not merely a numerical resemblance to the 3→5 theme.

## Maximum degree and two exact leading coefficients

Partition k into as many triples as possible plus one doublet if k≡2 mod3 and one singleton if k≡1. These packs have floor(2k/3) triangles, attaining the maximum possible number of disjoint odd cycles. Therefore deg I(Ω(T_k),x)=floor(2k/3) for all k≥1.

When k=3r, a maximum pack uses exactly 6r vertices and every cycle must be a triangle. So the leading coefficient of the full odd-cycle independence polynomial is k!/(6^r r!).

When k=3r+2, a maximum pack has 2r+1 cycles and one unused vertex. Any odd cycle longer than a triangle needs at least two extra vertices, so again all are triangles. Exactly one doublet and r triples occur, giving the same formula k!/(6^r r!).

When k=3r+1 the degree is 2r. A maximum pack either has only triangles with two unused sites or has one 5-cycle and 2r−1 triangles covering all sites. The first case is r triples plus a singleton, or r−1 triples plus two doublets, giving the base k!/(6^r r!) times (1+3r).

For the 5-cycle case, the number t of reversed matching arcs it uses is 1 or 2. All other arcs are forward in the total ranking.

If t=1, let i be its center pair. The ascending path H_i to L_i has three spare sites; each comes from a separate index j, as H_j requires j>i while L_j requires j<i. Each complementary spare must belong to its own triangle with distinct center l on the far side of j, so i<j<l or l<j<i. This is one seven-index component (one 5-cycle plus three triangles), with three two-step arms around center i. On a named ordered seven-set, i must have 2a indices to its left, a=0,1,2,3. Pair the left and right indices independently; the nearer one of each pair is the spare. The exact count is 15+3+3+15=36. The other r−2 components are triples.

If t=2, the two center pairs form a 4-cycle before inserting the lone spare at index l. Its complementary site belongs to a triangle with center t (the letter now denotes this extra center index). On a named ordered four-set let a indices precede l and b=3−a follow it. If H_l is the spare, the extra center t must follow l (b choices), and the spare can be inserted after either original center preceding l (a choices). If L_l is the spare, the same count ab follows by reversal. Total 2Σ_(a=0..3) a(3−a)=8. The other r−1 components are triples.

Therefore the additional leading contribution is k![36/(7!·6^(r−2)(r−2)!)+8/(4!·6^(r−1)(r−1)!)], omitting terms with negative factorials. Combining both cases gives the exact leading coefficient at k=3r+1:

**k!/(6^r r!) · [1+5r+(9/35)r(r−1)].**

The formula is valid also r=0 (constant polynomial). It yields 24 at k=4 and 806 at k=7, the latter verified by an independent subset DP enumerating all triangles and 5-cycles.

Concrete checks: k=2 top count2, k=3 top count1, k=5 top count20 and k=6 top count10, matching the archived values. At k=7 top count806 and at k=8 top count 8!/(6²·2!)=560. The degree at k=7 is4 (not5), k=8 is5 (not6), k=9 is6. This is an all-order resolution of the degree question, not a recurrence for the full H sequence.

Three archive lenses: [all-zero staircase source](https://github.com/eliottcassidy2000/math/commit/51cba80533a4a510301075293eaadb7d3d40e89e), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), and [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391). Peer [three binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977) suggests the same distinction between named support and scalar count. No result about unrelated tournament classes or Chan–Pak.

Independent all-three-residue audit PASS. The 7-index and 4-index special component counts 36 and 8 were checked separately; direct subset DP at k=7 reproduced 806.
