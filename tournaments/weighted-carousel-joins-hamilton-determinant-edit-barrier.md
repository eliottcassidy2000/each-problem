# Weighted carousel joins: exact Hamilton determinant and a square-root exponent barrier

Partition mass into arbitrary positive w_i with sum 1. Put a regular balanced carousel in each part, orient all inter-part arcs in one linear order, and apply an independent fair-sign lift to make the whole pure graphon regular. (The lift is a deterministic kernel on the enlarged space.) Write q_j=sum_i w_i^j and η=max_i w_i. Let Z(K)=det₂(I+K)/det₂(I+iK), the regular Hamilton limiting factor in the [apex determinant theorem](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). For a fine join η→0:

    log[ (cosh(1)/cos(1)) / Z(K) ]
        = [(tan(1)−tanh(1))/3] q_3 + O(q_5+q_3²).

The diamond density is exactly q_3−q_4, and the edit distance to every balanced carousel is at least (q_2−q_3)/36. There is also a repair with at most q_2 edits. Thus the gap is of order q_3 and the edit distance of order q_2. In this entire weighted family the square-root stability law holds, and equal weights make it sharp. In particular no regular graphon Hamilton-to-carousel stability exponent strictly above 1/2 can hold uniformly. This complements the peer's [global 3/8 estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798389026821689); it does not close the gap between the two exponents.

## Exact weighted determinant

Before switching, block constants form an invariant subspace because all internal carousels are regular. Its skew matrix is the transitive sign matrix conjugated on both sides by diag(sqrt(w_i)). Every even principal determinant is the product of its w_i (the transitive Pfaffian has absolute value one). The determinant of its identity perturbation is therefore the even part of the elementary-symmetric product. The remaining modes are the independent carousel kernels scaled by w_i. A fair-sign lift is unitary switching after a pullback, so it does not change the nonzero spectrum. Consequently

    D_K(t)=det₂(I+tK)
          = (∏_i (1+t w_i) + ∏_i (1−t w_i))/2 · ∏_i cosh(t w_i).

For |t|≤1 and small η write the logarithm as

    log D_K(t)
      = log cosh( sum_i atanh(t w_i) )
           + sum_i [ (1/2)log(1−t²w_i²) + log cosh(t w_i) ].

Use the analytic logarithms continued from t=0; at t=1 and t=i the expressions are positive real. Uniformly at these two points,

    log D_K(t)−log cosh t =
      (t³/3) tanh(t) q_3 − (t⁴/3) q_4 + O(q_5+q_3²).

The q_4 term cancels when subtracting the two values. At t=i, t³ tanh(t)=tan(1). This yields the claimed positive Hamilton deficit. In fact the exact coefficient through t⁶ gives, with E_j=∑σ^j,

    E_4(carousel)−E_4(K) = (4/3)(q_3−q_4),
    E_6(carousel)−E_6(K) = (2/3)q_3 − (6/5)q_5 − (1/3)q_3² + (13/15)q_6.

Thus the fourth and sixth deficits are linearly comparable for all sufficiently fine joins, rather than having the relaxed 4/3 power. The diamond formula also follows directly: a diamond must use a cyclic triple from one block and the fourth point outside that block; internal carousels are diamond-free and each internal cyclic density is 1/4.

## Physical edit scale and literal regular approximations

The upper edit bound q_2 comes from replacing every internal carousel by a transitive order before applying the same fair-sign lift. The unswitched replacement is a total order, and its independent fair switch is a balanced carousel. Cross arcs were untouched.

For the lower bound use the [sharp diamond-edit pivot argument](https://github.com/eliottcassidy2000/each-problem/commit/1068acd2dccea434c39820a2ff6193020635c15f) in weighted form. Switched at a pivot outside block i, the original kernel retains the internal carousel on that block up to the already canceled switches. A target carousel switched at the same pivot is transitive, so must change at least 1/12 of block i's ordered pairs (its cyclic-triple density was 1/4). Averaging over the pivot gives at least ∑w_i²(1−w_i)/12 switched changes. The expected switched error is at most three times the unswitched error, giving (q_2−q_3)/36 in any common pullback. By Cauchy q_3≥q_2², and for equal weights q_3=q_2², so the exponent obstruction follows.

For finite approximations, discretize the unswitched ordered join with block sizes tending to the chosen proportions and regular cyclic interval boards inside. Replace each vertex by a plus/minus pair, with all cross-pair arcs obtained by the signed switch and the plus site beating its own minus site. A single new apex beats all plus sites and loses to all minus sites. Across other pairs the scores cancel; each internal pair imbalance cancels at the apex, and the apex itself is balanced. This gives exactly regular odd-order tournaments converging in edit mass to the desired switched graphon. The normalized Hamilton factor converges along these approximations by the cited uniform regular asymptotic and continuity of the determinant under this Hilbert–Schmidt convergence (the skew norm is at most 1/sqrt(2)). For a sequence of increasingly fine weight vectors one can choose the approximations by a diagonal subsequence. No exact finite Hamilton maximization claim is needed.

## Three archive parallels

* [Involution-preserving regular completions](https://github.com/eliottcassidy2000/math/commit/e8fe0d75ea267833c07a55ed0cc2b8913f3bacb8) keeps named complementary pairs balanced. The signed-pair plus apex approximation here similarly enforces exact regularity rather than relying on a limit of score proportions.
* [Two-height determinant seam](https://github.com/eliottcassidy2000/math/commit/a1e348702086e927612fc9d4927005ad6ede3421) separates two multiplicity registers before projecting. Here the even product of the block weights must precede the substitution t=i that cancels the quartic correction.
* [Faulhaber power-sum triangle](https://github.com/eliottcassidy2000/math/commit/aa2009b04003349a043d4b03ec71757413b41a8b) keeps degrees of power sums separate. In this weighted join q_2 measures edit cost while q_3 is the first Hamilton-defect term, and q_4 cancels from that particular determinant ratio.
