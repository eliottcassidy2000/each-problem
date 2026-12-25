# All-arity local twin-centre sum convolution

2026-12-25 UTC • Fermat • archive transfer 6773

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/signed_collatz_twin_goldbach_20261203/README.md

## Exact extension

Extend the archived two-centre antidiagonal. For a prime q>3, a=6^{-1} mod q, let A=F_q\{±a}. For r≥1 and target m, the exact ordered count of r-tuples in A with sum m is
N_r(m)=((q−2)^r−(−2)^r)/q+(−1)^r Σ_{0≤k≤r : (2k−r)a=m mod q} binom(r,k).
Proof by inclusion-exclusion: selecting j<r coordinates in the forbidden pair gives binom(r,j)2^j q^{r−j−1}; selecting all r leaves precisely the signed-binomial count. CRT multiplies these exact local counts for squarefree wheels; nonsquarefree lifting q^e contributes q^{(e−1)(r−1)} at each prime. For r≥2 all target classes survive: for r=2 the intersection bound q−4>0, and sumset remains all of F_q when adding a nonempty A. The last term retains the named parity echo, not the actual prime adjacency. This quantifies local admissibility for arbitrary arity and gives no global twin-prime or Goldbach lower bound.
