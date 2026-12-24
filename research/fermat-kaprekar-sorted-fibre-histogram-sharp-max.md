# S6103 — complete sorted Kaprekar fibre histogram and sharp maximum

**Proved, all bases and widths n≥2.** Put d=floor(n/2), S=B−1, m=d+(n mod2). The maximum number of sorted digit multisets mapping to one Kaprekar image is exactly
(q+1)^(m−r)(q+2)^r, q=floor(S/m), r=S mod m,
and precisely binom(m,r) distinct images attain it. At fixed base B and growing width n, almost all DISTINCT images have the maximum sorted fibre 2^(B−1). For even B, the proportion of odd images tends to one (not one half): even image fraction (B−1)/d+O_B(1/d²). This does not establish tournament-realizability for all those images.

Source [November 23 exact Kaprekar gap sidecar and binary physical image](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_kaprekar_decimal_20261123/KAPREKAR-IMAGES.md).

## Exact histogram by a small partition of B−1

The ordered gap vector c_0≥⋯≥c_(d−1) determines the image injectively. Set z_0=B−1−c_0, z_i=c_(i−1)−c_i (1≤i<d), z_d=c_(d−1). These are precisely all weak compositions of S into d+1 parts. The source's sorted fibre formula becomes ∏_(i=0)^(m−1)(1+z_i), so in even width z_d is inactive, in odd width all parts are active.

For a full histogram, enumerate t =0,..,S in even width (inactive part S−t), or only t=S in odd width. For each multiset of positive active parts with multiplicities a_j (j≥1), Σj a_j=t, ℓ=Σa_j≤m, the number of distinct images with this pattern is (m)_ℓ/∏a_j! and their sorted fibre size is ∏(j+1)^a_j. Add multiplicities over patterns yielding the same product. This gives an exact finite partition compiler for every width, including zero image. The number of images sums to binom(d+S,S), as required.

At a maximum every budget unit is active: if the inactive part were positive, moving one unit to any active part strictly increases the product. Products for fixed sum increase by moving one unit from z_i to z_j when z_i≥z_j+2, since z_i(z_j+2)−(z_i+1)(z_j+1)=z_i−z_j−1>0. Hence each active part is q or q+1, exactly r are the larger. This proves the maximum and its exact multiplicity, without a scan of B^n words.

Once m≥S the maximum is 2^S, achieved when S active coordinates equal one and all others zero. The maximum-image fraction is binom(d,S)/binom(d+S,S) in even width and binom(d+1,S)/binom(d+S,S) in odd width. At fixed B these equal 1−S²/d+O_B(d^−2) and 1−S(S−1)/d+O_B(d^−2), respectively, by expanding the finite products of factors in d. Thus the exceptional fibre shapes have vanishing fraction even though image counts grow polynomially.

## Odd value census: three different ensembles

For even base B the output is odd iff c_0 odd, equivalently z_0 even. Number of odd distinct images is
Σ_(c odd,1≤c≤B−1) binom(d−1+c,c).
The largest even c is B−2, so its term dominates the even image count to order d^(B−2); the whole image has leading d^(B−1)/(B−1)!, giving even fraction (B−1)/d+O_B(d^−2). (For B=2 the expression is exact up to the stated expansion.) The maximum-fibre images of odd parity, at m≥S, have z_0=0 and number binom(m−1,S). These are image-weighted statements.

For a uniformly random UNSORTED input word, the exact probability of odd image is
B^(−n) Σ_(l odd,1≤l<B)(B−l)[(l+1)^n−2l^n+(l−1)^n].
Indeed choose min and max digits at separation l; inclusion-exclusion requires each extreme to occur. With fixed even B the probability tends to one exponentially, since a word containing both 0 and B−1 has odd range and the chance either is missing is at most 2((B−1)/B)^n. This ensemble is not the uniform distinct-image or the uniform sorted-input ensemble. Odd bases have no odd Kaprekar images.

## Replay and scope

Enumerated 12,819 sorted inputs across B=2..8, n=2..7 (42 cases), checked each image fibre against the composition product, and checked sharp maxima. To reproduce, enumerate nonincreasing digit arrays, collect counts of their paired differences, and compare the histogram compiler. Three archive hooks: binary Mersenne product image, width-two Heegner sign clock, sharp half-width suffix reader. [Heraclitus's real ternary fibre thinning](https://github.com/eliottcassidy2000/each-problem/commit/c5a3ffe151aa3e278e373c0ff8acd72ee7442e63) distinguishes sorted, signed, and full records; here the sorted fibre histogram is exact while unsorted weighting changes the probability law dramatically. No general long-width Kaprekar iteration or Chan–Pak theorem follows.
