# An adaptive Hamilton sign ball of radius c n^(2/5)/log n

This improves the [peer's n^(1/3) radius](https://app.slack.com/archives/C0CR5PHT4LR/p1798209392423099). From a uniform labelled founder, with probability at least 1−exp(−c' n^(2/5)), the sign of every non-tied marked edge throughout the whole edit ball of radius c n^(2/5)/log n is its strict score-balancing sign. The [Ω(n^(3/2)) terminal-run barrier](https://github.com/eliottcassidy2000/each-problem/commit/4799c32281a9bc1abff85abab94d10bac907d152) still applies. This does not certify a full run or tied-edge ascent.

## Remove the free all-wedge stock through degree fourteen

For a marked edge uv write x=S_uv, a_i=S_ui, b_i=S_vi, L_i=b_i−a_i, A=Σa, B=Σb, D=B−A. The degree-two derivative is 2D/(n)_2. In degree 2r subtract the free stock from the all-wedge derivative: it is 2^r D W_(r−1)/(n)_(2r), where W_(r−1) is the signed (r−1)-wedge packing sum on the remaining board. What remains there is exactly the touching-i correction, where i is the other site of the marked wedge. For fixed r the polynomial after subtraction has O(n^(3r−3)) distinct degree-(2r−1) monomials of bounded multiplicity. All supports with ≤r−1 path components have the same count bound. Their normalized L² norm is O(n^(-(r+3)/2)). For 3≤r≤7 apply degree-(2r−1) hypercontractivity.

For 2≤r≤7 the free multiplier divided by the degree-two derivative has L^p norm O_r((p/√n)^(r−1)): W_(r−1) has O(n^(3r−3)) monomials before applying hypercontractivity and the coefficient ratio is O(n^(-(2r−2))). This is a polynomial multiplier bound even at D=0; no actual division by a tied score is used.

## The quartic residual is only quadratic after conditioning

With R the remaining skew matrix and r=R1, the signed four-edge-path derivative before its coefficient equals
```
Σ L_i[(Rr)_i + m−1] + B a·r − A b·r − K,
K = Σ_(i,j)(b_j a_i − a_j b_i) R_ij, m=n−2.
```
Orient the marked edge forward as in the [tied audit](https://github.com/eliottcassidy2000/each-problem/commit/fab828ef487aef7bad49f545c6e3dae882818c8d); this is the same enumeration before setting A=B. The two-wedge term after free-stock subtraction is Σ L_i[r_i²/2−(Rr)_i+(m−1)/2]. Consequently the quartic remainder is a fixed combination of a quadratic wedge term, an O(n|D|) deterministic term, and linear R terms with coefficients bounded by O(1+|A|+|B|), divided by (n)_4. Conditional on the two named rows, the wedge term is centered, has O(n³) distinct monomials with bounded coefficients, and has L^p norm O(p n^(3/2)). The linear terms have conditional L^p norm O(√p n(1+|A|+|B|)) by the independent-sign moment bound.

At p=floor(κ n^(2/5)), the exceptional event |A|+|B|>C n^(7/10) has probability exp(−c n^(2/5)) by Hoeffding. On the other rows the conditional quartic norm is O(n^(19/10)/n^4)=o(n^−2). The conditional Markov failure at e times this bound is exp(−p). This lowers the effective fourth-shell cost compared to unconditioned cubic hypercontractivity.

## Error budget and adaptive transfer

For 3≤r≤7 the retained norms are O(n^(-(r+3)/2) p^(r−1/2)); at r=3 this is O(κ^(5/2)n^−2), and later ones are smaller. The unrestricted named-edge Walsh sum for r≥8 starts at O(n^−5 p^(15/2))=O(κ^(15/2)n^−2), then decays geometrically because p/√n→0. The free multipliers are o(1) in L^p. Take κ small, apply Markov and union over named edges; the integral minimum nonzero degree-two sign dominates every remainder. As in the earlier edit-ball proof, each fixed edit mask preserves the uniform measure. Union bounding over exp(O(radius log n)) masks transfers the conclusion to arbitrary adaptive histories inside the ball, without assuming any reached board is uniform.
