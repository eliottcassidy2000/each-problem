# Score-square prediction sharpens OCR; annealed packing limits transfer to typical boards

Transfer 1104 from [S20m](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a). The archive reports score-multiset conditional variance fractions 96.99% (n=5) and 95.91% (n=6), not a proof of deterministic recovery. Its N120 formula actually subtracts binom(n,3): true N120=C(n,3)+2c3 by transfer 1102. We derive all-order quantitative versions of score prediction and the transfer from annealed to ordinary random tournaments.

## Exact least-squares read
Under uniform labeled T, let H count Hamilton paths, mu=n!/2^(n-1), s the centered score vector, Q=||s||² and Z=H/mu-1. The size-biased law by H is exactly obtained by choosing one uniform Hamilton spine and then uniformly orienting all other edges (each board weighted by its number of spines). Under uniform T, E Q=n(n-1). Under a pinned spine, the only nonzero expectations of products of distinct sign bits in Q come from its n-2 adjacent pairs, and each contributes -2, because the two consecutive spine arcs have opposite roles at their common vertex. Thus
`
Cov(H,Q)=-2 mu (n-2).
Var Q = 4 n binom(n-1,2) = 2n(n-1)(n-2).
`
The second equation follows from orthogonality of distinct two-edge Walsh products, one for every wedge and coefficient ±2. Consequently the exact best affine predictor of H from Q is
`
H_hat = mu [2-Q/(n(n-1))].
R²_linear = [2(n-2)/(n(n-1))] / [Var(H)/mu²].
`
This differs from plugging the score-only lower packing bound into H. At n=5,6 the old exact variances 17.8125 and 146.25 give R²_linear=18/19 and 12/13, respectively. The score-multiset predictor can improve these because Q is a function of the score multiset.

Use [the exact variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) to obtain
`
R²_linear = 1 - 1/n + 4/(3n²) + O(n^-3).
`
More strongly, put P=1-Q/[n(n-1)] and predict Z by P+(P²-E P²)/2. The [degree-four approximation proof](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) already bounded the discrepancy between the fourth Walsh level and half the centered quadratic square by O(n^-3) in squared L²: touching wedge pairs have O(n^5) degree-four supports with O(n^-4) coefficients, and sharing a canceled edge gives the remaining order-two error. Disjoint wedge coefficients differ only by relative O(1/n). The full Walsh tail of levels >=6 is also O(n^-3) in squared L² by transfer 293–295. Hence this explicit *quadratic* predictor in Q has relative squared error O(n^-3). Since Var Z is asymptotic to 2/n, the fraction of conditional variance explained by the score-square statistic Q (and a fortiori by all scores) is at least 1-O(n^-2). This is a deduction from those two earlier rigorous estimates; it is not a new claim of pointwise equality nor a proof that the OCR is monotone. Rare and equal-score witnesses remain meaningful.

## From annealed to typical-board packing
Transfer [1098](https://github.com/eliottcassidy2000/each-problem/commit/4cc575c19143542a9123293333f93361b619eb27) studied the annealed weighted law on (T,R), R an odd-cycle packing, which gives T marginal H/mu. Under a fixed T choose a packing with probabilities 2^#R/H(T), the same conditional kernel as in the annealed law. Instead start T uniformly. The total variation between the two joint laws is exactly half E|H/mu-1|, because multiplying each marginal by the same conditional kernel preserves the L1 difference. This is O(n^-1/2) by the variance expansion. Consequently every annealed concentration event with error o(1) transfers to the ordinary uniform-board then packing experiment. In particular K/log n→1 in probability. More precisely, if p_T is the conditional probability of failure of this assertion at a fixed tolerance, then E_uniform p_T=o(1), and therefore p_T→0 in probability over the choice of T. This is a typical-board (in-probability quenched) assertion, not almost-sure along an arbitrary coupled sequence of tournaments.

Similarly the fraction of H retained by all packings with fixed maximum degree d is a conditional probability tending to zero in probability over uniform T; so is the fraction with max cycle length L=o(n). This strengthens the previous mean-budget obstruction to a typical physical board without uniform worst-case treatment.

Three archive roots: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [tail shape completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a), [reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0). The peer's [Hamilton observer tilt](https://github.com/eliottcassidy2000/each-problem/commit/f59a74104692e93c67da01c9eb72d9631296d11d) similarly distinguishes literal paths from closed walks. This quantitative score-sufficiency law is not a Hamilton-extremal or Chan–Pak proof.
