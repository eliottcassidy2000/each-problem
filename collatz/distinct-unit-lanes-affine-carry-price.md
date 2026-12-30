# Distinct unit lanes sharpen the affine carry price to exponent 1/9

This strengthens Euler's escaping-component correction, which used the spacing of all odd integers. Let x_0,…,x_(m−1) be distinct positive odd accelerated Collatz values, all at least B≥1. For j≥1,
`x_j≡2^(−k_j) mod 3`
where k_j is the preceding acceleration exponent. Thus every such x_j is divisible by neither 2 nor 3. Let n_+,n_- count the post-initial visits in residues 1,5 modulo 6 respectively. These are the counts of even and odd preceding halving exponents respectively; the labels are retained rather than pooled.

Reorder within each residue class. Its i-th smallest visit is at least B+6(i−1). For each sign the reciprocal sum is therefore at most B^(−1)+(1/6)log(1+6n_sign/B), by the integral comparison, also a valid upper bound when empty. Giving the initial term its own B^(−1) proves
```
Π_(j<m) (1+1/(3x_j))
 ≤ exp(1/B) · [(1+6n_+/B)(1+6n_-/B)]^(1/18)
 ≤ exp(1/B) · (1+3(m−1)/B)^(1/9).
```
The second inequality is AM–GM. If only one lane is occupied the exponent is 1/18. The exponent 1/9 is sharp for the arithmetic information “distinct members of these two residue lanes” alone: take initial stretches of both progressions. That does not show sharpness for a realizable Collatz orbit.

Thus when the existing named-ternary averaged first-return argument has a multiplicative correction of precisely this product, the sharp unweighted O(g^m/m^(3/2)) price becomes O_B(g^m/m^(25/18)), improving the odd-only exponent 4/3. At the critical g^(−m) reweighting this accommodates any extra fixed polynomial overhead exponent strictly below 7/18. The proof concerns the specified affine correction only, not a bound on other step-dependent charges or a pointwise marked transport theorem. Repeating orbits do not meet the distinctness hypothesis. The separate [terminal price identity](https://github.com/eliottcassidy2000/each-problem/commit/8b9d1bdfbabbce98a4efb4f7ce2b823e7df00186) still requires actual post-cutoff exposure.
