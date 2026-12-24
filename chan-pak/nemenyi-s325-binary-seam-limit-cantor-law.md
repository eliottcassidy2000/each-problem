# S325: exact normalized limit of the literal two-letter seam bank

Source [S325 binary seam inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/BINARY_SEAM_INVERSE.md). The archive gives physical strong extensions H'=9H+δL, h'=9h, L'=168L−11h, with δ in {22,46}. Hidden coordinates h_i,L_i do not depend on choices, each word has different absolute H at fixed depth, and absolute count growth O(X^(log_168 2)). Here identify the continuous limit of the normalized literal count banks, not a formal freely chosen base.

Set r=9/168=3/56, A=L_0−11h_0/159>0, B=11h_0/159>0. Then L_i=A·168^i+B·9^i. At depth k put Y_k=H_k/(A·168^(k−1)). From the exact sum formula,
    Y_k = sum_(j=0)^(k−1) δ_(k−1−j) r^j
          + (9/A)r^(k−1) H_0
          + (B/A)r^(k−1) Σ_(i=0)^(k−1)δ_i .
Hence every normalized depth-k count differs from its reversed-word geometric coordinate by at most C k r^(k−1), with C only the fixed initial state. Complete the reversed digits arbitrarily past k; the added geometric tail is at most 46 r^k/(1−r). Conversely truncate every infinite word. Thus the finite normalized banks converge in Hausdorff distance O(k r^(k−1)) to
    K = { sum_(j>=0) d_j r^j : d_j∈{22,46} }.
For uniformly sampled physical word (uniform counts, by the archive injectivity), coupling reverse digits to an iid infinite word gives the same Wasserstein-infinity speed O(k r^(k−1)). The limit measure is the equal-weight self-similar probability measure on K, not some distribution over arbitrary tournament classes.

The two first-level pieces of K are disjoint, with exact gap
    46 + r*22/(1−r) − [22+r*46/(1−r)]
    = 24(1−2r)/(1−r) >0.
At level j, each interval of the construction has diameter 24 r^j/(1−r), and each gap scales by r. Standard elementary dimension argument: 2^j intervals of length C r^j give upper bound log 2/log(1/r); any interval of length comparable to r^j meets at most boundedly many level-j cells by the separation, so the equal-weight measure is <=C' length^s with s=log 2/log(1/r), giving the lower bound by any covering. Thus Hausdorff and box dimension both equal
    s=log 2/log(56/3),
and K has Lebesgue measure zero. This is distinct from the count exponent log 2/log168 on the absolute axis: dividing by L relocates the scale and retains the 9-fold accumulated response in the digit contraction.

Moreover the exact minimum separation at depth k in the absolute bank is 24*9^(k−1)*L_0. Indeed the smallest positive weight is the first-site weight; consecutive weights grow by >157/9, so the contribution of any largest differing weight dominates all earlier weights by more than the first weight (geometric sum). The first weight itself is achievable by changing only the first bit. Thus dividing by A·168^(k−1) gives minimum separation 24 L_0/A r^(k−1), matching the limiting fractal scale. The O(k r^k) Hausdorff bound reflects a deterministic subleading count-shift, not loss of unique absolute decodability.

Crosslinks: S313 prefix valuation chart and Fibonacci digits, S317 rational mixed-power interval glue, S318 bidirectional reservoir rectangle, S322 exact lattice simplex cost. The limit is a genuine fractal of the marked physical bank, and does not fill a real interval or prove the absolute Chan–Pak target inverse.
