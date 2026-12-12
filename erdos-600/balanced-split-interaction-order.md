# Exactly how many marks recover a balanced-split histogram?

The [Petersen overlap result](https://github.com/eliottcassidy2000/math/blob/10ed6a4a04dee04c98b05613584ef5c8174de75a/research/erdos600_petersen_outer_pentad_integral_readout.md) gives pair-cut reconstruction on six marks and a rank deficit on eight. The general repair is to raise the interaction order, not the precision.

On 2k marks, let x index arbitrary signed weights on unordered balanced splits. Encode an oriented split by signs ε_i∈{−1,+1}, with exactly k plus signs, and identify ε with −ε. Record the total weight and all invariant monomial totals Σ_x weight(x) ∏_(i∈I) ε_i(x) for even |I|≤d. Then the exact least sufficient order is **2 floor(k/2)**. Equivalently, named observations on at most d marks can recover the whole split histogram if d reaches that bound, and otherwise cannot recover it even with unlimited arithmetic precision. A named observation here is any function of those marks invariant under simultaneous sign reversal.

## Explicit split detector

Fix the marked k-set A of the target split and put t=|A∩B| for an oriented candidate half B. The sum of the signs on A is 2t−k. For even k, the polynomial
```
P(t) = ∏_(j=1)^(k−1) (t−j) · (2t−k)
```
is invariant under t↦k−t, vanishes at every interior t, and is nonzero at the endpoints. For odd k omit the factor (2t−k); the product is already invariant. Normalize P(0) to one. This is the exact split indicator. Expanding it in ε_i and reducing ε_i²=1 yields an even polynomial of degree at most 2 floor(k/2), using only marks in A. Thus each split can be recovered from its own half, no external marks needed.

## Necessity

If the listed observables spanned all real functions on the unordered splits they would span the single-target indicator. Average a putative polynomial representation over permutations of A and its complement separately. For any monomial using a marks inside A and b outside, that average is a polynomial in t of degree at most a+b: sample each side without replacement and count its plus signs with binomial coefficients in t and k−t. Consequently the averaged representation would be a polynomial of degree at most d, invariant under t↦k−t (symmetrize the polynomial itself if needed). It must have the k−1 interior roots and be nonzero at the endpoints. Its degree must be even, so the degree is at least 2 floor(k/2). This is also a lower bound for arbitrary named invariant views since each such local function expands in the even Walsh monomials on its marks. If desired, a rational kernel vector below the threshold produces two distinct nonnegative integer histograms after scaling and adding a common baseline.

## The jump from six to eight

For k=3, the indicator is a quadratic in the sign sum on the named half, exactly the triangle aggregate after normalization. For k=4 put S=Σ_(i∈A) ε_i. The detector is S²(S²−4)/192. Thus fourth-order reads repair the pair-cut deficit; degree four is forced. The Walsh expansion is:
```
S² = 4 + 2E₂,
S⁴ = 40 + 32E₂ + 24E₄,
(S⁴−4S²)/192 = (1+E₂+E₄)/8.
```
So one particular four-mark total suffices per split if all pair totals and the total mass are known. This still reconstructs a histogram, not positions of local traps in a host graph.