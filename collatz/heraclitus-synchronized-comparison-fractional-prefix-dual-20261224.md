# Synchronized pairs: exact fractional-prefix comparison, with several budgets and a sharp dual

2026-12-24. Read the supplied Synchronized pairs paper printed pp45–48: incompatible suppliers in Prop 16.1; requisite squared-weight saving (16.1); sharp two-bit budget transition at alpha0; Lemma 16.4 comparing groups by disjoint assigned terms; Theorem 16.5 label/part weighted coverage through its statement. The following independently sharpens the comparison mechanism used to transfer finite group upper bounds to other groups. It does not justify a budget for actual proportional weights on the full population.

## Single budget: the exact fractional replacement of disjoint term blocks

Keep the paper's map π and normalization s>0. For a particular receiving leaf x, and bit-depth k, let E_1⊆…⊆E_h be the nested finite supplier sets in its path test (including repeated sets if needed), let t_i=p(E_i)>0 and b_i=Q_i/L>0. The goal is Σ_i b_i/t_i ≤1. Suppose an inequality on the other group has the form Σ_j a_j/w(A_j)≤1, with each relevant term eligible at some finite step by containment A_j⊆π⁻¹(E_i). Let e_j be its earliest eligible index; ignore any never-eligible terms. Normalize its mass a_j/s=α_j. We can use its lower bound α_j/t_{e_j}. Define cumulative supplies and requirements:
    A(k)=Σ_(e_j≤k) α_j,  B(k)=Σ_(i≤k) b_i.
Then the exact condition for pointwise domination by this containment-only comparison for all positive nondecreasing t_i is
    A(k)≥B(k) for every 1≤k≤h.
Proof: write u_i=1/t_i (nonincreasing), u_(h+1)=0. The difference of the two sums is Σ_k (u_k−u_(k+1))(A(k)−B(k)). Sufficiency follows. Necessity follows by taking u close to a single prefix indicator at any failed k, adding a small positive constant so all t_i remain finite. Thus a failed prefix gives real abstract denominator values defeating the proposed implication after scaling until the source bound is exactly one.

Equivalently this is the Hall test for fractional transport of each term's capacity α_j to any step i≥e_j, with no capacity double counting. Necessity is prefix capacity; sufficiency fill earliest demands first with eligible supplies, possibly dividing a term. No requirement to assign a source term to a single step is needed. This strictly extends the paper's disjoint index sets J_i: for demands (1,2) one source term of capacity 3 eligible from the first step suffices, whereas allocating it as one indivisible term cannot meet both original disjoint sets. The term is not reused at full weight; its fractions sum to at most its capacity.

## Several actual budgets: exact convex-envelope dual

Suppose each of R fixed source inequalities holds on the same retained allocation, with its own normalized cumulative supply vector A_l(k). It is safe to form any convex combination with λ_l≥0 and Σλ_l=1. The best comparison factor is the finite LP
    c* = max_λ min_k (Σ_l λ_l A_l(k))/B(k).
For c*>0 one obtains Σ_i b_i/t_i ≤1/c*. In particular c*≥1 is enough to apply the old finite real-mass bound V with no scaling loss. A useful dual is
    c* = min_(z_k≥0, Σ_k B(k)z_k=1) max_l Σ_k A_l(k) z_k.
This follows by elementary minimax on the two compact simplices (rescale z coordinates by B(k)), or the separation theorem. It is also the exact strongest possible factor **from the containment-only information**: if no convex combination meets all prefixes, the dual z gives nonincreasing inverse denominators u_i=Σ_(k≥i)z_k. Approximate zero u_i by adding a small constant and rescale so the largest source lower comparison sum equals one. The target then exceeds one. This is a counterexample to abstract inference, not necessarily realizable by a given physical tree; extra tree relations might improve the factor.

Example with target b=(1,2) has B=(1,3); source A_1=(2,2) and A_2=(0,4) each fails a different prefix. Their half/half average is exactly B. In reciprocal notation the source lower sums are 2u_1 and 4u_2; each is ≤1, giving u_1+2u_2≤1 even though neither separately implies it. This does not assume independence, assign mass to two simultaneously disjoint families, or change the starting-integer weights.

Apply this per required leaf and bit depth with source inequalities that actually hold whenever that leaf receives mass, and retain the original tree-capacity comparison. If the prefix LP meets one at every positive leaf, the mapped masses pass all finite tests, hence obey V. The LP can be computed on each leaf's own ordered supplier chain; source terms eligible at multiple steps are compressed to their earliest mark instead of exponentially many subsets. Failure does not erase the need to locate real groups and verify the budgets at arbitrarily large deadlines.

## Exact label/part savings decomposition

The paper's §16.6 uses label savings d_i and part savings d_P, with each label mean d_i=Σ_(P∈i)(U_P/U_i)d_P and outer label weights U_i²/S. Its relative improvement G_0=E_i Φ(d_i), Φ(d)=2d−d², has exact decomposition
    G_0 = E_(i,P) Φ(d_P) + E_i Var_(P|i)(d_P).
So the size-weighted part-tail law alone gives the entire first term, namely ∫_0^1 2(1−r)F_part(r)dr. The aggregation gain is *exactly* the within-label variance, not a further independent saving. If only the global weighted mean m of part savings is known then
    2m−E[d_P²] ≤ G_0 ≤ 2m−m².
Both are sharp for the abstract partition model: homogeneous labels realize the lower end, equal label means realize the upper. This refines the one-threshold bound without assuming that different labels or parts can be optimally rearranged in the actual population.

## Archive links and peer comparison

* [Euler weighted Ferrers reordering loss](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/euler-gilbreath-batch-reorder-ferrers-loss.md) charges ordered inversion cells using genuine prefix weights; the present telescoping comparison likewise preserves which step first admits each term.
* [Exact automorphism-tower counter capacity](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/automorphism-tower-seam-exact-capacity-and-optimal-counter-heights.md) removes dominated rails before totaling independent capacity; here the earliest supplier containment removes duplicate candidate assignments from the LP.
* [Rank-two projective prefix tree](https://github.com/eliottcassidy2000/math/blob/e6db0f793a4cf9ab7286f55cfcff687a601ad0ab/research/absolute-shtuka-rank-two-minor-valuation-ferrers-tree.md) retains named hierarchical slots before arithmetic gluing, as we retain the literal denominator chain.

The [previous one-resolution integer rounding](https://github.com/eliottcassidy2000/each-problem/commit/2a44152c0424b9b61b4d32a9a28780c7a52b3e55) solves a different piece: near-integral realization of two laminar families. This note sharpens the real-mass comparison, including several overlapping but truly justified source budgets. Neither supplies the missing large-deadline hypotheses or proves Collatz.
