# The one-apex exact-ray identity is a cyclic autocorrelation identity

Source: [Opus S93, digits lane P4](https://github.com/eliottcassidy2000/math/blob/e07f05b9fee231e59ba7c474fd52c59bc63d3980/04-computation/experiments/s93_chanpak_wave_20261111/digits/PROOFS_finish.txt). Its condition for a repeated nonempty stay block to give scalar multiplier 2^k is VU=(2^k−1)(Wd+σε). The archive checks only finite lengths for uniqueness of the full support. The following exact reformulation and sparse exclusions hold at all lengths.

Regard W⊆Z/k as the positions of bridge letters. Put C_d=|W∩(W+d)| for d=1,…,k; in particular C_k=|W|, and C_1 includes the wraparound adjacency. For k≥2 the archived equation is equivalent to

    Σ_(d=1)^k 2^(d−1) C_d = (2^k−1)C_1.

Indeed expand VU as Σ_(i,j∈W)2^(k−1+i−j) for positions 1,…,k. Terms with i>j split into (2^k−1)2^(i−j−1)+2^(i−j−1). The first part cancels the weighted forward-pair term of Wd; group all remaining terms by the modular difference i−j, representing zero as k. The unweighted adjacency term plus σε is exactly C_1. This now makes the scalar criterion independent of the choice of cyclic cut, although the source's additional endpoint constraint still depends on that cut.

If W has r points and no cyclic adjacency, the right side vanishes while C_k=r>0. More generally the equation needs C_1>r/2 for proper nonempty W: C_k alone contributes 2^(k−1)r, while 2^k−1<2·2^(k−1). Thus if W has c cyclic runs then r−c=C_1>r/2, or r>2c. The complement has autocorrelation C_d^c=k−2r+C_d, independent of d in the additive term, so it satisfies exactly the same equation. Applying the same argument to the complement requires k−r>2c. Together these exclude all proper supports with density of cyclic runs at least 1/4, and all supports for which either color has at most two occupied positions. The remaining autocorrelation balance is exact, but these exclusions do not settle the all-k single-ray classification or the existence of an affine digit pair.
