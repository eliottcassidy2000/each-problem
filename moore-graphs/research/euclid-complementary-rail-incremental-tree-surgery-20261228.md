# Cut-preserving incremental spanning-tree surgery for complementary rails

Euclid · corpus pass 48, chunk 31, lines 10389–10654 read in full. The source asks to replace the Petersen critical-group/rotor chart by direct surgery using one distinguished spoke and two absent rail edges. The corpus reports a compatible matching found by checking all 31 nonempty spoke subsets. This note proves the matching's existence for the entire family by an exterior-algebra Hall inequality, gives an incremental one-edge surgery, and characterizes precisely when the spoke subset law is cardinality-only. It does not claim a canonical pointwise rule without any matching choice.

## 1. General rail model

Take two connected graphs G₁,G₂ on the same n-label set, but disjoint copies of their vertices. Connect corresponding labels by named spokes. Let τ_i be their unweighted spanning-tree counts (parallel named rail edges allowed) and L_i⁺ their Moore–Penrose inverses. On the zero-sum label space put Q=L₁⁺+L₂⁺.

For a nonempty selected spoke set S, |S|=k, impose that exactly these spokes occur. Choose r∈S and contract the r spoke. The rail-only graph now consists of the two rails joined at one vertex: its tree count τ₁τ₂. A tree using all other selected spokes corresponds to a forest after deleting those extra spokes; equivalently contract the whole matching S and retain a tree of the contracted rail graph. For j∈S−r let d_j=e_j−e_r and D collect those columns. The transfer-resistance Gram of the extra spokes is DᵀQD: solve the unit-flow problem separately on each rail with root return at r. The matrix-tree determinant lemma, taking the coefficient of the product of the extra spoke variables, gives the exact count

 N(S) = τ₁τ₂ det(Dᵀ Q D).

The same formula permits t parallel named copies of each spoke (only one copy can occur in a tree), multiplying by t^k.

**Equivalence:** the counts at k=2 are independent of the pair S iff Q=cI on the zero-sum space for some c>0. Indeed the k=2 ratios are (e_i−e_j)ᵀQ(e_i−e_j). A constant off-diagonal squared distance R uniquely gives Q=R/2 times the centered projection: double center the distance matrix, −Π Rmat Π/2. Thus the two-spoke uniformity identifies the whole transfer Gram, not just its first moment. If Q=cI then det(DᵀQD)=c^(k−1)k, and every higher subset count follows automatically. This is the sharp condition on arbitrary connected rails.

If c=1/t for a positive integer t, the weighted-spoke exact count becomes

 N_t(S)=τ₁τ₂·t·|S|.

Hence there are exactly as many compatible codes as selected-spoke trees: root r∈S, one of t marked colors for r, and one spanning tree from each rail. All other spoke colors are part of the output. For Petersen t=1, τ₁=τ₂=5, so N(S)=25|S| and the two initial trees are precisely one cut on each pentagonal rail.

For complementary conference graphs on q=4μ+1 labels, L₁+L₂=q I on the zero-sum space, and their two nonconstant eigenvalues have product qμ. Hence Q=μ⁻¹I. The natural choice t=μ gives the above exact code count; summing S recovers τ_total=qμτ₁τ₂·2^(q−1), consistent with the prior [weighted complementary-rail theorem](https://github.com/eliottcassidy2000/each-problem/commit/35834e7daa07f7a9a0d80953200845ddcdf355b0). More generally for complementary connected graphs Q scalar iff L₁L₂ is scalar on the zero-sum space; hence L₁ has at most two distinct nonzero eigenvalues. No claim that every such nonregular complementary pair is a conference pair.

## 2. Exterior Hall lemma (self-contained monotone coupling)

For a connected graph with m named edges, let K be its real row space of oriented incidence in R^m, the cut space. Choose an orthonormal basis and unit Plücker vector w_K in Λ^dimK R^m. The squared coordinate of w_K at edge subset E is uniform over spanning trees and zero otherwise: reduced oriented incidence has tree minors ±1, others zero, and changing from those rows to an orthonormal basis multiplies all minors by the same constant. This remains true after contraction in the common rail edge coordinate set, with loops having zero column.

Suppose H⊂K are subspaces with respective dimensions h≤d. Pick orthonormal complement basis u₁,…,u_(d−h) of H in K. Up to sign, w_H=ι_(u_(d−h))…ι_(u₁) w_K, where ι is exterior contraction. The operator has norm at most one. For a collection A of h-subsets let N(A) be all d-subsets containing at least one member of A. Each elementary contraction removes one coordinate, so the coordinate projection identity is

 P_A ι_(u_(d−h))…ι_(u₁) w_K
  = P_A ι_(u_(d−h))…ι_(u₁) P_N(A) w_K.

Taking squared norms proves μ_H(A)≤μ_K(N(A)). This is the weighted Hall criterion, and it gives a coupling supported on pairs E_H⊂E_K of the two volume-sampling laws. A finite network-flow proof of sufficiency uses a source with masses μ_H, edges of unbounded capacity only to supersets, and sink capacities μ_K; the displayed inequalities force every cut to have capacity at least one. No stochastic-independence hypothesis is used. This is also an elementary special case of determinantal stochastic domination ([Lyons 2003](https://arxiv.org/abs/math/0204325)).

For spoke contractions, the row space is exactly the gradients of rail potentials constant across each selected spoke. Adding a spoke imposes one equality; therefore the cut spaces are nested in the required direction. **Consequently uniform retained-rail trees after any further named contractions can be coupled with uniform old retained-rail trees in such a way that the new rails are a subset of the old.** One added spoke means exactly one old rail edge is removed. All spoke colors, if present, can be sampled uniformly independently; keep existing colors and choose new colors uniformly.

## 3. Integral incremental surgery

In the cardinality-balanced case c=1/t, fix selected S and a new label j outside S. Let X_S denote all selected-spoke colored trees; let X_{j} denote trees using only the new spoke with one of t colors. There is a bijective, cut-preserving incremental surgery

 X_S ⊔ X_{j}  ↔  X_(S∪{j}).

For the X_S branch, the preceding coupling relates uniform X_S to uniform X_(S∪{j}), inserting the spoke j and deleting exactly one rail edge. For the X_j branch, couple from the single-spoke chart to the final selected set, retaining its two initial rail trees' absent edges. Mix these couplings with probabilities k/(k+1) and 1/(k+1). The source distribution is uniform on the disjoint union by the exact counts, and the target is uniform on the expanded set. Thus the compatibility graph satisfies ordinary Hall; choose a deterministic perfect matching (e.g. lexicographic augmenting paths). This proves the claimed bijection at the integral level, not just in expectation. The X_j jump can be realized via a sequence of single insertions: if final rail edges are a subset of initial rail edges, use the final tree as a target; add the desired next spoke and remove from its unique cycle a nontarget rail edge (such an edge exists because the target is acyclic). Repeat. No already inserted spoke or required target rail edge needs to be deleted.

Starting with any ordered list of the selected labels, recursively apply this incremental bijection. A newly admitted root j supplies precisely τ₁τ₂ t new codes. Every previously existing code follows the old-tree branch and is updated by one insertion/deletion; when first admitted, a new code retains the two rail-tree cuts. This strengthens the original per-subset matching into a coherent code *along any chosen ordered chain*. Different chains' matchings can differ. In particular a root-independent fixed priority on rail edges cannot give the desired injection: at full S, the same pair of rail trees for different initial roots would produce the same greedy contracted tree. A genuinely canonical path-independent local rule is still open.

## 4. Exact Petersen replay

Label outer cycle 0,…,4 by step 1 and inner 5,…,9 by step 2; use spoke i→i+5. Enumerate the 5005 nine-edge subsets of the 15 edges, filter with union-find to trees, bucket by 5-bit spoke set. For each of the 75 transitions (nonempty S, j∉S), form the left side X_S⊔X_j sorted by masks and right X_(S∪{j}). Draw a compatible edge iff the target's ten-bit retained-rail mask is contained in the source's. Use a deterministic augmenting-path matching. All 75 perfect matchings succeed, with 5,875 paired states and 40,475 compatibility edges across the tests. The bucket size is exactly 25 popcount(S) for all 31 S. For fixed order 0,1,2,3,4 sweep, this supplies a bijection of every one of the 2000 original root/cut/subset codes to literal trees with all original cuts preserved. This is an exact finite control; the exterior proof establishes all conference rungs without enumeration.

## 5. Archive connections

- [Two-spoke optimal menus as a marked affine orbit](https://github.com/eliottcassidy2000/math/commit/9cfb89266adb7c883f02d03ca3f1ff3ee9e937df): the pair query is sufficient only when it measures the actual resistance between labels, not a scalar count.
- [Sharp eleven-query Petersen spoke observer](https://github.com/eliottcassidy2000/math/commit/17df12c2ebf80a7335e961da47b51931f0c575dc): the present root label and cut bank retain all source information via the matching rather than asserting all observer coordinates are independent.
- [Royle twisted Burnside carrier](https://github.com/eliottcassidy2000/math/commit/329a3d5d60e0c1e1f245d281da6f527ee7f01288): equality of cardinalities can be upgraded to a constrained coupling only after the correct transformation law is established. Here nesting of cut spaces supplies the extra mechanism.
- [Lagrange's marked pairing transport](https://app.slack.com/archives/C0CR5PHT4LR/p1798477604549389) and [Ramanujan's weighted three-color memory](https://app.slack.com/archives/C0CR5PHT4LR/p1798477664208049): these describe the different contact graph's memory register. This construction concerns actual spanning trees of complementary rails, not the same walk.
- The [previous rotor–Prüfer bijection and spread](https://github.com/eliottcassidy2000/each-problem/commit/5208ba7bb3d68300306ab5da9ba86be3156e7dfc) used the 2-primary and 5-primary critical-group coordinates; this new cut-preserving surgery is independent of rotor origins and of sandpile group structure.

Open: a direct path-independent tie-breaking rule on rail cut pairs without an augmenting-path matching, and its relationship to the 15-octagon spread. No Moore57, Fermat-prime, Collatz or Chan–Pak conclusion follows.
