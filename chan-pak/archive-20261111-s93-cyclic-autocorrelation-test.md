# Only the full nonempty bridge word can have the exact scalar ray

Source: [Opus S93, digits lane P4](https://github.com/eliottcassidy2000/math/blob/e07f05b9fee231e59ba7c474fd52c59bc63d3980/04-computation/experiments/s93_chanpak_wave_20261111/digits/PROOFS_finish.txt). Its condition for a repeated nonempty stay block to give scalar multiplier 2^k is VU=(2^k−1)(Wd+σε). The archive checks only finite lengths for uniqueness of the full support. The cyclic autocorrelation gives an all-length proof.

Regard W⊆Z/k as the positions of bridge letters. Put C_d=|W∩(W+d)| for d=1,…,k; in particular C_k=|W|, and C_1 includes the wraparound adjacency. For k≥2 the archived equation is equivalent to

    Σ_(d=1)^k 2^(d−1) C_d = (2^k−1)C_1.

Indeed expand VU as Σ_(i,j∈W)2^(k−1+i−j) for positions 1,…,k. Terms with i>j split into (2^k−1)2^(i−j−1)+2^(i−j−1). The first part cancels the weighted forward-pair term of Wd; group all remaining terms by the modular difference i−j, representing zero as k. The unweighted adjacency term plus σε is exactly C_1. This now makes the scalar criterion independent of the choice of cyclic cut, although the source's additional endpoint constraint still depends on that cut.

**Sharp sign of the residual.** If W has r points and c cyclic one-runs, then C_1=r−c for a nonempty proper support. The translation distance satisfies |W △ (W−j)|≤j|W △ (W−1)|=2jc by the triangle inequality. Hence C_(k−j)≥r−jc for 0≤j≤k−1. Weighting these bounds gives

    Σ_(j=0)^(k−1) 2^(k−j−1) C_(k−j)
      ≥ (2^k−1)r − (2^k−k−1)c
      = (2^k−1) C_1 + kc.

The finite geometric identity Σ j·2^(k−j−1)=2^k−k−1 is the endpoint correction. Since c>0, every proper nonempty support fails by at least kc. The empty and full supports satisfy the arithmetic identity, and k=1 is immediate. Thus the full word is the only nonempty support capable of the archived exact scalar ray at every length; the separate physical endpoint constraint still applies. This closes the finite-to-all-length gap in P4 for this block language, not the broader affine digit-pair question or Chan–Pak.
