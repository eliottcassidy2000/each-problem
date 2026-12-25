# Transfer 815 — exact flip denominator and sharp binomial spectral-grade error

Historical source: opus S90dj-dm (473fea86ecd021bce61e95baa672e833fc636f04), 04-computation/eigenvalue_formula_s90dj.py, eigenvalue_n6_s90dk.py, and their archived outputs. The largest-prime conjecture already fails at n=6; the revised odd-part denominator conjecture is true. Physical (one named arc chosen uniformly) quotient chain only.

Let N=binom(n,2), and a_{n,k} be the multiplicity of eigenvalue 1−2k/N. Transfer 811 identified these with the dimension of invariant signed degree-k Walsh monomials. For n≥4 a degree-two wedge and degree-three star both have nonzero invariant orbit sums; their stabilizers do not reverse the product of their outward-from-center edges. Therefore the lcm of all reduced eigenvalue denominators is exactly N/gcd(N,2): every denominator divides that, and the grades 2,3 together already attain it. At n=3 the lcm is 3 by direct calculation. No largest-prime law. The archive's n=6 list has denominator 15.

## Whole spectral grade law

Sample one eigenvalue with multiplicity uniformly, and let K be its grade. Then as n tends to infinity

TV(Law(K), Bin(N,1/2)) ~ sqrt(2N/pi) · 2^(1−n).

This is a precise distinction between the orbit quotient and the labeled hypercube, even though their eigenvalues share the same grade clock. It is a distribution *over eigenvalues*, not the walk's TV from stationarity.

Proof: write the signed edge permutation of sigma as disjoint pair-orbits of lengths l and signs epsilon (the product of the orientation signs around each orbit). Its trace on the graded Walsh basis is product(1+epsilon z^l): a set of edge variables is fixed precisely if it is a union of full orbits, and the product of their signs is the trace contribution. Averaging over vertex permutations gives the polynomial R(z)=sum a_{n,k}z^k, with R(1)=U_n. Identity contributes (1+z)^N. Each transposition contributes

(1−z)(1+z²)^(n−2)(1+z)^M, M=binom(n−2,2).

Here the transposed edge is reversed, the n−2 incident pairs are two-orbits with positive sign product, and the M remaining edges are fixed positively.

All other permutations move s≥3 vertices. At most s/2 pairs incident with the moved sites are fixed as unordered pairs (the transposed pairs). All remaining such pairs belong to orbits of length at least 2. Thus the pair-orbit deficit D is at least s(2n−s−2)/4. The coefficient l1 norm of each trace polynomial is at most 2^(N−D). Summing with the bound n^s on the number of permutations gives O(2^N n³2^(-3n/2)); for s=3 the deficit lower bound is 3n/2−15/4, subsequent s≤n/2 increase by at least (n−3)/4 per step, and s>n/2 contribute at most n!2^(N−Omega(n²)). Divide these unnormalized terms by 2^N. Switching from 2^N/n! to the true normalization U_n makes an l1 error O(n³2^(-2n)) by transfer 814. Both errors are o(n2^(-n)).

Write W=X+2Y, X~Bin(M,1/2), Y~Bin(n−2,1/2) independent. The leading coefficient difference is N·2^(-(n−1)) times [Law(W)−Law(W+1)]; its l1 norm is 2N·2^(-(n−1)) max_j P(W=j). Indeed for n≥7, M≥2(n−2), and grouping two of the Bernoulli trials of X with each two-step trial of Y produces the symmetric unimodal polynomial 1+2z+2z²+2z³+z⁴. Convolutions of symmetric unimodal sequences are unimodal (decompose each into nested centered uniform intervals). So the l1 norm of the discrete difference is exactly twice its peak.

The peak is asymptotic to sqrt(2/(pi N)): upper bound by the peak of X; at the center of W, condition on Y within n^(3/4) of its mean, an event of probability 1−o(1) by Chebyshev. Stirling's formula uniformly gives local binomial mass (1+o(1))sqrt(2/(pi M)) there, since the displacement is o(sqrt(M)). And M/N→1. Taking half the l1 norm yields the stated TV equivalent.

A related exact trace: R(−1)=the number of self-converse tournament classes, since global reversal acts as (−1)^k on grade k and permutes the class basis. Thus the parity imbalance is exponentially smaller than the full spectral grade discrepancy. The transposition leading term has (1+z)^M and vanishes at −1. This connects directly with S90dl and transfer 813, rather than assigning the whole discrepancy to a parity statistic.

## Exact replay

For n=3..8, sum all signed pair-orbit polynomials over S_n using integer coefficients. Dimensions 2,4,12,56,456,6880; normalized grade TV respectively approximately .5,.265625,.334309896,.131787981,.101514766,.030118107. At n=6 the multiplicities by increasing grade are 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0, matching the archived transition eigenvalues. Every polynomial coefficient is divisible by n! before averaging. This is a finite replay of the exact formula, not an asymptotic numerical verification.

Archive lenses: order-two/order-three orbit accounting (21a5c18c96e62b94a63816b4373a79c19db48418), Pascal boundary layers (e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and two root-system registers (045b0b21798078fce55bd453b35ec412721545aa). Compare peer Shannon's sharp edit-stability bound (250ff9ef94228e5008c9a7fb7ca354ee495ac401), which concerns founder-dependent mixing rather than spectral multiplicity. No unrestricted conjecture is claimed.
