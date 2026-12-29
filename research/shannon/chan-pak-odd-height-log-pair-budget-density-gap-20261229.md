# Positive-density odd heights force a logarithmic pair budget or failure of realizability
2026-12-29 — sharpen [Lagrange's logarithmic core entropy](https://github.com/eliottcassidy2000/each-problem/commit/d31385ba467427137f76cc0fcc8b1dd44ee8e31d) and combine the [archived intercyclic upper-density gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md).

Use the peer's verified core bounds n≤6K and backward span W≤112K for 1≤α₂≤K. A board in its score order is determined by its backward arcs. Its counting polynomial for span is ∏_{l=1}^{n−1}(1+z^l)^(n−l). Evaluate at z=e^(−λ), λ>0. The number of choices of span ≤W is bounded by
```
exp(λW + n Σ_{l≥1} log(1+e^(−λl)))
≤ exp(λW + n π²/(12λ)).
```
Indeed the summand is decreasing and its sum lies below the integral over real x≥0; substituting t=λx yields ∫log(1+e^−t)dt=Σ_{j≥1}(−1)^(j−1)/j²=π²/12. Choose λ=π sqrt(n/(12W)) (or use n=6K,W=112K directly) to obtain core count ≤exp(π√(nW/3))≤exp(π√224 K). The finite core orders and switch permutations, and ≤√(2K) active interval lengths bounded by 1+log₂X, contribute exp(o(log X)) when K=O(log X). Hence the number of attained H≤X with 1≤α₂≤c ln X is ≤X^(π√224 c+o(1)), vanishing proportion for c<1/(π√224)≈0.02127. This improves the fixed z=1/2 denominator 6+112ln2.

Unlike earlier positive-budget results we can now include the zero-budget layer at the density statement, on dyadic X=2^L. The archived intercyclic bound is
```
|H(T)≤ X : α₂=0| ≤ 7X/16 + O(√X+log X).
```
(Archive theorem (3), for ordinary H=I(T,2).) Adding the positive-budget count for K=floor(c ln X) gives ≤7X/16+o(X) distinct H≤X with α₂≤K. All tournament Hamilton counts are odd, so among the X/2 odd positive integers ≤X, at least X/16−o(X) either are unattainable or require α₂>c ln X in **every** representation. If Chan–Pak is true apart from the two known exceptions, then at least one eighth of odd numbers along dyadic scales require such logarithmically growing pair budgets. This is a rigorous obstruction to any bounded-budget grammar, not a proof that these integers are all attained.

The archival framework [finite core compiler](https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa) controls the intervals, [carousel rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) motivates the span charge, and [complementary six-site pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) retain the named anchors.
