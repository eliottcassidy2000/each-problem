# S330 extension: factorial tariff and finite precision of hidden slot detection

Source [S330 hidden composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/HIDDEN_COMPOSITION.md) proves that the first different positive slot evaluation descends by one under a common cyclic wrapper. Quantify the minimum possible first detected Hamilton difference and the exact universal finite observational horizon at fixed order.

Let two same-order nonempty tournaments have different slot polynomials Q_A,Q_B and let r≥1 be the least positive integer at which they differ. For n odd set δ=1 and for n even set δ=2. The odd-cycle packing expansion makes Q monic of degree n, with only powers z^(δ+2j) and even nonleading coefficients. For even n the lowest allowed power is at least two (positive even exponent). Therefore
```
D(z)=Q_A(z)−Q_B(z)
    =2 z^δ ∏_{i=1}^{r−1}(z²−i²) P(z²),  P∈Z[z],
D(r)=2 r^(δ−1)(2r−1)! P(r²).
```
Proof: divide D by 2z^δ and note that its integer-coefficient polynomial in z² has roots 1²,...,(r−1)². Repeated division by the monic linear factors preserves integrality. Evaluate their product ∏(r−i)(r+i)=(2r−1)!/r. P(r²) is nonzero by minimality.

## Exact propagation and tariff
Apply r−1 common triangle wraps with respective nonempty companions W₁,...,W_(r−1), in that order. Until then all Hamilton counts agree. At the first divergent Hamilton observation their difference is exactly
```
D(r) · (r−1)! · ∏_{j=1}^{r−1}
       [Q_(W_j)(r−j+1)−Q_(W_j)(r−j)].
```
This follows by r−1 successive uses of S330’s leading-coordinate transfer. All factors in brackets are strictly positive; consequently even the sign of the original first evaluation is preserved by ANY common choice of companions. Moreover if w_j=|W_j|, then each bracket is at least (r−j+1)^w_j−(r−j)^w_j: count every assignment of the vertices to the slots using the final slot, with at least one legal path on each assigned nonempty subset. Thus for singleton companions the factorial tariff is exactly
```
|ΔH_first| ≥ 2(r−1)! r^(δ−1)(2r−1)!,
and ΔH_first is an integer multiple of that expression.
```
For larger companions multiply by the actual positive bracket product. Distinct slot polynomials cannot first produce a unit difference deep into a genuinely matched history. This is a necessary arithmetic budget on physical common wrapping, not a claim that every bound is realized at each r,n.

For the archived 4+7 versus 5+6 alias (n=11,r=3), D=2z³(z²−1)(z²−4)(z²−2), we get P(X)=X(X−2), P(9)=63. Thus D(3)=15120 and the first Hamilton split is 2!·15120=30240, exactly 63 times the sharp formal divisibility floor 480. This identifies the factor 63 in the actual two-wrap signal; it is not the same as the 63-clock residue filters from earlier sessions.

## Finite observation horizon by known order

Since the monic terms cancel, deg D≤n−2. If D≠0 and its first difference is at r, δ+2(r−1)≤n−2, i.e.
```
r ≤ (n−δ)/2.
```
Hence given known order n, the initial Hamilton count and the next (n−δ)/2−1 repeated singleton-wrap Hamilton counts suffice to uniquely recover the complete Q polynomial (if (n−δ)/2=0 the polynomial is fixed). Indeed the linear observation at depth j has leading coefficient j! at Q(j+1), and contains only earlier evaluations otherwise. Recover those earlier values successively, then interpolate the polynomial Q(z)/z^δ in z² with its prescribed monic term subtracted, using distinct positive square nodes. No need to observe n unconstrained coefficients. This is a universal upper horizon, and formal polynomial dimension makes that number of independent scalar evaluations necessary without physical coefficient restrictions. It is not a sharp lower bound over actual tournament realizations. It recovers Q, not isomorphism.

Crosswalks: S294 integer interpolation/valuation bands; S317 bit-reversal inverse (triangular decoder), S330 composition alias (same scalar then delayed split). Weil's cospectral higher-order marked separation and Euclid's Farey toothpick future-word observation horizon are distinct versions of recovering delayed data from continuation. No unrestricted Chan–Pak, and no identification between cubic determinant aliases and actual automorphism classes.
