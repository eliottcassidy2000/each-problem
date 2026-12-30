# Repeated center differences control the mixed-carry equality rank

30 December 2026. Progression-specific follow-up to the [two-color reflection tariff](https://github.com/eliottcassidy2000/each-problem/commit/90afa8497b93a9cc6f33573a3912346836d5a5fa) and [physical equality graph](https://github.com/eliottcassidy2000/each-problem/commit/ffc0be6e1306652aab7fbb814a953cad595c1e3f). The results below are selection and certificate bounds, not a claim that actual near-maximal sets hit the required mass at a prescribed seam.

Work on a middle support C with a bank of K named outer centers. Replace each center w_i by its reflection sum s_i=2w_i−5h; equality edges have x+y=s_i. Ignore loops. Let e count edges and R=|C|−number of components, including singleton components. For d>0 let μ(d) count center pairs with positive difference d, and μ=max_d μ(d), with μ=0 if K≤1.

## Exact codegree statistic

For any two distinct vertices x,y, each common middle neighbor v gives a center pair (x+v,y+v) with difference |x−y|. This assignment is injective: the first sum and x determine v. Thus codegree(x,y)≤μ(|x−y|). One can use a **physical weighted ledger**, not just max μ: inside each component A,
```
Σ_(v∈A) binom(deg_A(v),2) ≤ Σ_(x<y in A) μ(y−x).
```
That is the literal count of centered two-edge walks with two distinct endpoints. It can be tested before any higher signed constraint and integrates the complete center-difference multiplicity with the actual physical support.

In a component of s≥2 vertices and e_A edges, Cauchy–Schwarz gives
```
(2e_A)²/s − 2e_A ≤ μ s(s−1),
e_A ≤ (s/4)(1+sqrt(1+4μ(s−1))).
```
In particular e_A ≤ (s−1)+sqrt(μ)(s−1)^(3/2). Sum across components to get e ≤ R+sqrt(μ)R^(3/2). For a Sidon center bank, μ≤1, the graph is C4-free and R≥(e/2)^(2/3) if e>0. This is a second lower bound on lost equality bits, to use together with 3e/(K+2) from the two-color path constraints. It does not require a dense ambient interval in any one reflection rail.

## Weighted Sidon extraction from actual AP-free centers

Let e_i be the edge mass of center i. The actual outer centers are AP-free, so a repeated positive difference involves four distinct centers: if it shares a point, the only nontrivial possibility is a three-term progression. A center belongs to at most 3K² four-element patterns with a repeated difference, since after its position and two further vertices in a relation of two pair sums are prescribed the last vertex is forced (there are at most three assignments of the other signs). Independently retain centers with probability p=(6K²)^(-1/3) for K≥1. For each bad four-element pattern fully retained, mark one smallest-weight center for deletion and delete the union of the marked centers. The residual is Sidon. The expected retained weight before deletion is pe. The expected removed weight is at most p⁴ Σ_patterns min(e_i in pattern) ≤ 3K²p⁴e, so some Sidon subbank retains at least pe/2. This handles uneven weights without assuming the heaviest centers can be made Sidon at no cost.

Consequently the full graph has R ≥ (pe/4)^(2/3), and imposing its equalities loses at least that many middle-bit dimensions. For applications, keep whichever is stronger of the direct difference multiplicity, weighted extraction, and two-color path bound. A lower bound on the relevant mass of actual near-extremizers, uniformly at useful seams, is still missing. Neither signed arithmetic mean is proved.

Archive lenses: [reflection marks](https://github.com/eliottcassidy2000/math/commit/b978b5a9b02e24d376c9a46a426172c865ccb3ce) emphasize a shared labeled frame; [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) separate a capacity bound from surviving independent directions; [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) cautions against replacing the actual restriction by a maximal-dimensional model.
