# The whole skew spectrum of a one-feedback tournament

This extends the [Pfaffian matching jet](https://github.com/eliottcassidy2000/each-problem/commit/41d166b2c99c6c91af3cd2be2fff2401a643d5af) and the fixed-determinant residue idea. It concerns the **skew adjacency sign matrix**, not the ordinary 0/1 adjacency spectrum or the named score tower.

Put the root first and the m vertices of the transitive interior in their unique order. Let b_i be one if the root beats i, and s_i=2b_i−1. Define R_d=sum_(i=1)^(m−d) s_i s_(i+d). Then two such boards have identical full skew characteristic polynomial if and only if
```
R_d−R_(m−d) agree for every 1≤d<m/2.
```
These are the coefficients of the negacyclic autocorrelation, equivalently the nontrivial paired coefficients of S(z)S(z^-1) modulo z^m+1, where S(z)=sum_i s_i z^(i−1). In particular a negacyclic shift (move the first sign to the end and negate it) preserves the whole skew spectrum; it need not preserve the Hamilton count. Aperiodic homometry is sufficient but not necessary.

## All principal-minor coefficients

Every even principal minor without the root has squared Pfaffian one. With the root and 2k−1 old sites, its Pfaffian is their alternating sum of s_i. On squaring and summing over the old sites, the diagonal contribution is (2k−1) binom(m,2k−1). A pair i<j with d=j−i contributes minus twice s_i s_j times the signed number of ways to choose 2k−3 additional sites: a site between i,j has weight −1, and a site outside has weight 1. Thus the coefficient of lambda^(m+1−2k) is
```
binom(m,2k) + (2k−1) binom(m,2k−1)
− 2 [z^(2k−3)] sum_(d=1)^(m−1) R_d (1−z)^(d−1)(1+z)^(m−d−1).
```
Use zero for the negative-power read at k=1. All accessible powers in the last term are precisely the odd powers through degree m−2. Under z→−z the factor indexed by d exchanges with the one indexed by m−d. These m−1 factors form a basis for polynomials of degree at most m−2: divide by (1+z)^(m−2) and obtain the distinct powers of (1−z)/(1+z). Thus the odd part reads exactly the claimed differences, with no genericity condition.

## Actual adjacent-odd collisions within this stock

For strong contact words b_1=1,b_m=0, the Hamilton count is one plus twice the rooted odd-cycle count. An inversion b_i=1,b_j=0 contributes weight two at j−i=1 and 2^(j−i−1) otherwise (select an even subset of the interior sites). The following exact pairs are skew-cospectral:
```
m       contact word                 H          paired word                  H
4       1100                         11         1000                         9
16      1100000100011000              44701      1011100111110000             44699
18      101010101110001010            119055     100010101010010100           119057
20      11000110101100001100          658585     10110100111000111000         658587
```
The census enumerated every strong word at m=3 through 21, grouped by the exact differences and checked ±2 in the attained H set. These four lengths are the only lengths in that range with a hit (a single witness is listed at each hit, not all pairs). Independent Hamilton subset DP reproduces the displayed counts at m=4,16,18. The m=20 counts are evaluated by the exact inversion formula. This leaves all even tournament orders through 22 without a ±2 skew-cospectral pair in this one-feedback class, but no all-order exclusion is claimed. These are not necessarily cospectral for the ordinary adjacency matrices and do not preserve the score tower.

Three archive lenses: [S90dq transpose zero-mode closeout](https://github.com/eliottcassidy2000/math/commit/e47a79ce873ecd50b981641dbbbdceee87cfbd8b) distinguishes spectral gauges from physical paths; [S90dr CRT spectral decomposition](https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281) suggests keeping paired modes before projection; [S90ds multi-invariant table](https://github.com/eliottcassidy2000/math/commit/561b2f76d516389fc3168016af6a435bf4a7e955) is a check against confusing integer agreement with a structural invariant. No archived denominator or cross-problem numerological conjecture is used.
