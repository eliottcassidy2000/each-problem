# A sharp simultaneous overlap floor for a step and its double

Let n=2m+1, S a skew half-set, r(d)=|S∩(S+d)|. The [one-step rail polynomial](https://github.com/eliottcassidy2000/each-problem/commit/06c9a2b1d30d59ef82c0b0b08eae9dd348dd23ba) has the following joint refinement, valid also at composite order:

**For every d≠0, 2r(d)+r(2d)≥m−1. The minimum of max(r(d),r(2d)) over S and d is exactly ceil((m−1)/3).**

For a unit d, label the positive half by bits b_1,…,b_m, with the negative half complemented. On the m−1 adjacent positive positions write e_i=[b_i=b_(i+1)]. Then r(d)=Σ e_i and, for m≥2,

```
r(2d) = m−2 − Σ [e_i≠e_(i+1)] + (1−e_(m−1))
      = m−1 − 2B + e_1,
```

where B is the number of one-runs of e. In the first identity the m−2 length-two pairs on each half give one selection each exactly when their endpoints have equal bits. Across the middle seam there is one extra pair iff b_(m−1)≠b_m. Across zero the opposite endpoints never contribute. Since B≤Σe_i, the unit bound follows. Sharpness: take k=ceil((m−1)/3) isolated ones in the length m−1 word e, starting with 0 when m≥3 (there is room because 2k≤m−1 for m≥3). This gives r(d)=k and r(2d)=m−1−2k≤k. For m=2 take either one-bit word, and for m=1 both overlaps are zero.

For nonunit d let g=gcd(n,d), ℓ=n/g. The zero rail contributes the same inequality with baseline (ℓ−3)/2, including ℓ=3. Each other rail pairs with its negative. Write e_i for equality of consecutive bits on a chosen ℓ-cycle. Its paired contributions to r(d),r(2d) are respectively Σe_i and ℓ−Σ_cyclic[e_i≠e_(i+1)]. Thus its baseline is ℓ since the number of cyclic changes is at most 2Σe_i. Adding rail baselines gives (ℓ−3)/2 + (g−1)ℓ/2=(n−3)/2 as claimed.

For unit d the joint law is literal: set L=m−1. For k>0 one-positions forming B runs, the counts with e_1=1 and e_1=0 are respectively 2 binom(k−1,B−1) binom(L−k,B−1) and 2 binom(k−1,B−1) binom(L−k,B). The factor 2 selects b_1. This follows by composing the positive lengths of the one-runs and placing the mandatory inter-run zeros; when e_1=0 one more zero is required at the start. The all-zero word gives two masks. The calculation concerns the actual cyclic difference overlaps, not tournament homology or prime gaps.
