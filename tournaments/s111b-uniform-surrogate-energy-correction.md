# S111b transfer: exact correction onset and uniform surrogate-error tail

Actual [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd) reports exact D_8(2)=49752 vs surrogate 49760; the difference is 8. In its normalization D_n(2)=n! E[(H/EH)^2]. The correct squared Walsh shell relative energies from [transfer 608](https://github.com/eliottcassidy2000/each-problem/commit/8b86745679d288fa515fff8f0fb8a991b810f5fc) are B(g,k)/(n)_(2k) for g=n-2k>=1. Hence the exact total difference surrogate minus actual is
 
 Delta D_n = sum_{k=1..floor((n-1)/2)} (n-2k)! [2(n-2k)^k - B(n-2k,k)].

All terms are nonnegative (transfer 609 injection), and only k>=3,g>=2 contribute. This proves exact onset n=8, with sole active term 2! * 4=8. The corrected total is 49752, variance 131/560 in agreement with source. At n=9,10 the defects are 96 and 992, by k=3 deficit 4 binom(g+1,3) and k=4 deficit 16 binom(g,2)+48 binom(g,3)+32 binom(g,4). This is not evidence of a connection between distinct n=8 combinatorial failures.

Uniform tail: pair the factors (g+i)(g+2k+1-i) of (n)_(2k), for i=1..k. Each product is at least n(g+1) (minimum at i=1), hence g^k/(n)_(2k)<=n^-k. For all k>=K, total RELATIVE squared-energy surrogate error is therefore <=2 n^-K/(1-1/n). This exact estimate is not the deterministic high-degree path-count tail; it concerns squared energy over random tournaments and comparison to the archived surrogate. It is enough to derive arbitrary fixed inverse-n asymptotic orders just by finite algebra on shells.

In particular the k=3 relative difference is
4 binom(n-5,3)/(n)_(6) = 2(n-7)(n-6)/(3(n)_(5))
= 2/(3n^3)-2/n^4+O(n^-5).
At k=4 the numerator has leading coefficient 4/3 times g^4, and contributes 4/(3n^4)+O(n^-5). All k>=5 together O(n^-5) by the paired-factor bound. Thus normalized surrogate overstatement is 2/(3n^3)-2/(3n^4)+O(n^-5). No hidden interaction or 8-specific factor is needed; first deficit is an ordinary two-spare, three-pair shell. This extends the earlier exact archived n=8 failure to an all-orders controlled random-energy correction. It does not resolve the deterministic t=1 gap for the fixed cospectral founders.
