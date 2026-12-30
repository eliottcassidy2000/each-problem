# Metric-switch Tournament Analysis: universal classes, linear dimension cost, Johnson walls

Source [Oracle S23, metric lifts](https://github.com/eliottcassidy2000/math/commit/d2c9a5cc0a84a2feb8f2939264c8759218742f7a). The exact median-switch comparator behind the archived code has a complete image and wall geometry, not just diverse sampled Hamilton counts.

## 1. Every tournament class is a Euclidean median switch

Fix a linear base order of n≥3 labels. Let M=binom(n,2), k=floor(M/2). For symmetric pair distances, follow the base arc whenever its distance is at least the upper median (index k in a zero-based list of M distances), and reverse it otherwise. At configurations with distinct distances, exactly k arcs reverse, so the fixed-order image is contained in the k-subsets of the M physical slots.

Conversely any such subset is realized even arbitrarily close to the regular simplex in R^(n−1): choose an arbitrary strict ordering of the M desired distances with precisely those k edges first, give them distinct small squared-distance perturbations, and use the positive-definite centered Gram matrix. Therefore the full fixed-order image is EXACTLY the k-subsets.

Every tournament T has a base order with exactly k backward arcs. Start with any order and reverse the entire order. The number B of backward arcs changes to M−B. A chain of neighboring transpositions joins the orders; each transposition alters exactly one oriented comparison, so changes B by +1 or −1. The discrete intermediate value property gives k. This makes every unlabeled tournament class, and every labeled tournament after choosing its base, a median-switch image. It does not say that every labeled tournament works with a specified fixed base.

### Dimension n−2 also suffices

The general total-order Euclidean embedding theorem is known: [Almendra-Hernández and Martínez-Sandoval, 2022](https://doi.org/10.1016/j.comgeo.2022.101898). For completeness the needed direction follows from the centered Gram construction, which also supplies an explicit real parameter.

Let W be symmetric hollow with all off-diagonal entries (one per pair) distinct, in the desired order. Subtract the same large constant from each off-diagonal entry; this preserves their order and makes the largest eigenvalue λ of PWP on 1⊥ positive, where P=I−11ᵗ/n. Indeed this shift adds a scalar multiple of P to PWP. Set
```
D(ε)=J−I+εW,    B(ε)=−P D(ε) P/2=(P−ε PWP)/2.
```
For ε positive sufficiently small B is positive definite on 1⊥. For ε=1/λ it is positive semidefinite of rank at most n−2. As D is hollow, the squared distances of any Gram factor of B recover D exactly: centering the difference of the two distance tables gives zero, so the difference has form 1uᵗ+u1ᵗ; zero diagonals enforce u=0. Hence D has nonnegative off-diagonals. Distinct values imply none is zero (two coincident points would have equal distances to any third point). Their order therefore remains strict at the boundary. This proves the n−2 upper bound for the median-switch tournament model. The cited result proves a sharp dimension for arbitrary total DISTANCE orders; it does not automatically prove that n−2 is necessary when only a median cut is kept.

The source implementation uses a fixed numerical EPS for ties. To realize any of the exact strict charts with that implementation, dilate the realization once so all distance separations exceed EPS. A fixed positive tolerance is logically distinct from exact equality.

## 2. Actual median walls form precisely a Johnson graph

Keep the base order fixed and use exact ties. At a generic distance-order wall only one pair of distance slots becomes equal. Swapping orders away from ranks k and k+1 changes no tournament. Swapping the two ranks on opposite sides of the median exchanges one reversed and one unreversed slot. At the equality instant both slots follow the base, so exactly k−1 arcs are reversed, and each of the neighboring open-chamber masks is one edge flip from that wall mask.

Conversely any one-for-one exchange of k-subsets can be made such a median swap: choose a strict distance order with the selected old slot at rank k and the selected new slot at rank k+1, keep all other entries fixed, and interchange these two close squared distances linearly inside the open positive-definite simplex neighborhood. Continuous Gram factorization on 1⊥ provides a continuous family of Euclidean configurations in R^(n−1). The open-chamber adjacency graph, after forgetting the finer distance ordering but retaining the fixed labels, is exactly Johnson J(M,k). Its degree is k(M−k), diameter k, and vertex count C(M,k). This is a physical marked mask graph, not the full tournament isomorphism metagraph. The tie-only transient states account for the distinction between a two-arc open-chamber change and two successive one-arc steps. Simultaneous equalities and EPS tolerance bands require separate treatment.

## 3. Fixed-dimensional geometric lifts cannot be universal for large n

Let d be the dimension and allow any base order. For fixed order, the binary threshold masks are strict sign patterns of M quadratic polynomials
```
||x_i−x_j||²−h,   on nd+1 real variables.
```
An equality-following mask is made strict by shifting h infinitesimally down, preserving which distances were below h. Thus it is enough to count strict patterns; restricting the threshold to a median can only decrease the count. The same conclusion holds for a numerical tolerance in the original distance (replace the threshold by threshold minus EPS before squaring when nonnegative).

Use Warren's strict sign-pattern bound (Theorem 3, [Lower bounds for approximation by nonlinear manifolds, 1968](https://doi.org/10.2307/1994937)): M polynomials of degree ≤2 in L variables, M≥L, have at most (8eM/L)^L strict patterns. Allowing every base order, the number of realizable labelled tournaments is thus at most
```
n! (8eM/(nd+1))^(nd+1).
```
There are exactly 2^M labelled tournaments. In particular for d≤n/16 as n tends to infinity, the logarithm base 2 of the upper bound is at most (log2(64e)/16+o(1)) n²=(0.465169+o(1))n², smaller than M=(1/2+o(1))n². To see monotonicity in L use that x log(C/x) rises on 0<x<C/e; here C=8eM. Dividing by 2^M shows an exponentially vanishing fraction, even after optimizing the base order. More generally d=o(n) gives 2^(o(n²)) realizable labelled tournaments. Consequently the worst-case universal median-switch dimension is linear in n (between n/16 asymptotically and n−2); no fixed-dimensional sphere, cube or plane model of this particular threshold comparator can contain every tournament class. This is not the exact optimal constant or a bound for arbitrary edge-local comparator formulas.

## 4. Exact ranking versus the archived EPS comparator

If scalar scores are compared exactly, with ties resolved by the base order, a single scalar sort produces a transitive tournament. But the archived implementation uses abs(s_i−s_j)≤EPS, which is not a transitive equivalence relation. For any positive ε, on three ordered labels take scalar scores (0,3ε/4,3ε/2). Then the adjacent pairs follow the base while the extreme pair reverses, giving a directed triangle. This does not invalidate the 316 sampled transitive outputs; it refutes the stronger claim that this particular tolerance comparator must always be transitive.

In fact for i<j<k a directed triangle exists under this rule exactly when
```
0 < s_j−s_i ≤ ε,  0 < s_k−s_j ≤ ε,  s_k−s_i > ε.
```
The alternative cyclic orientation would require both adjacent gaps >ε and their sum ≤ε, impossible. Thus the only cycles are named two-short-gap tolerance conflicts, not genuine exact scalar rank cycles.

## 5. Connections and next target

Three source lenses: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) keeps named arc flips; [three-direction torus walk](https://github.com/eliottcassidy2000/math/commit/38dc3f15343a94fbe9dee1cb45f490ad898f7388) distinguishes open-cell adjacency from a transient wall; [finite invariant incomparability](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e) warns against identifying geometric dimension with a scalar score. The [two-class Weyl detector](https://github.com/eliottcassidy2000/proven-conjectures/commit/7ca6ba1620895f2065ca0f37b02521ede86dd887) is a useful counterpoint: a tiny register can force a group due to actual relative-class geometry, whereas arbitrary median geometry must carry linearly many coordinates. The new results are for the exact threshold-switch class, not a general geometric solution to LRC or arbitrary tournament homology.

Independent review confirmed the base-order interpolation, centered-Gram construction, generic Johnson wall graph (not simultaneous walls), EPS-cycle criterion and Warren count; the primary distance-order theorem and its n−2/n−1 distinction were also checked. A simpler boundary formula is D=W+λ(J−I), λ the largest eigenvalue of PWP on 1⊥. Then −PDP/2=(λP−PWP)/2 is positive semidefinite with rank at most n−2; no auxiliary positive shift is needed. The previous reconstruction shows D is a squared Euclidean table, and strict distances prevent collisions. The formula is continuous in W, even at multiple top eigenvalues. The fraction of unlabeled classes has the same exponential conclusion (another n! factor is subexponential on the n² scale).
