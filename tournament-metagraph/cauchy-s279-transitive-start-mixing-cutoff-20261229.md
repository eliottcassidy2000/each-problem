# S279: exact transitive-start cutoff under the class-quotient flip walk

[Source S279](https://github.com/eliottcassidy2000/math/commit/94ddbc479bf08c8d0abb840e6f3c74af3d598a73) has the reversible row-weight identity but infers mixing from a gap approximation. For the full labelled cube M=binom(n,2), count oriented physical transitions with loops once per physical flip. Reversal is an involution so weighted quotient counts are symmetric, their row sums are M times class size and normalized transition is reversible with weights n!/|Aut|. This applies to ordinary or converse-merged class quotient. On a fixed Hamilton-spine free cube the divisor is binom(n-1,2) and the fiber is H/|Aut| instead.

## Exact gap and actual mixing scale

Use continuous time, rate 1 total for independent uniformly chosen coordinate flips, so each arc has rate 1/M and noise bias alpha=exp(-2t/M). Walsh degree k has eigenvalue exp(-2kt/M). The invariant degree-one space on tournaments is zero: each arc coordinate is negated by the transposition of its two endpoints. Degree two has a nonzero invariant, the sum of squared signed scores minus its uniform mean. Thus for n>=3 the ordinary quotient exact spectral gap is 4/M, and the same holds for the converse-merged quotient (the degree-two statistic is even). A gap alone does not give a mixing time.

Starting at the transitive class, the class walk has total-variation cutoff at t_n=(3/8) M log n, with window O(M). This is a result for a specific start, not a worst-case mixing claim. It also applies to the converse-merged walk: transitive class is self-converse, and its evolving density is converse invariant, so merging preserves its TV distance to stationarity.

## Exact chi-square calculation

Relabel the starting transitive tournament uniformly. The noisy labelled distribution is invariant under relabelling and therefore has exactly the same TV and chi-square distances as its quotient by classes. Write rho=alpha². With two independent random starting orders, the expectation of the product of their noisy densities against uniform labels is the product of 1+rho over pairs oriented the same way and 1-rho over pairs oriented oppositely. Their disagreement count I is the inversion number of a uniform permutation, so
1+chi²=(1+rho)^M E[((1-rho)/(1+rho))^I]
=(1-rho²)^(M/2) E exp[-2 artanh(rho)(I-M/2)].
This is an exact finite expression; I is sum of independent uniform integers 0,...,j-1, j=1,...,n (Lehmer insertion digits). In particular Var I=n(n-1)(2n+5)/72.

At t=t_n+sM with fixed real s, alpha=n^(-3/4)e^(-2s) and rho=n^(-3/2)e^(-4s). The centered insertion variables are symmetric and bounded in absolute value by j. Their log mgfs at u=-2 artanh rho satisfy log E exp(u X_j)=u² Var(X_j)/2 + O(u^4 j^4), uniformly since |u|n=o(1). This follows by the fourth-order Taylor expansion of cosh and log (uniformly bounded higher terms). Summing the errors is O(rho^4 n^5)=O(n^(-1)). The prefactor log is O(M rho²)=o(1). Therefore
chi² -> exp(e^(-8s)/18)-1.
In particular the limsup TV at t_n+sM tends to zero when s→+infty, by TV <= sqrt(chi²)/2.

## Lower cutoff via the first invariant score read

For signed adjacency A with A_ij=1 when i beats j, A_ji=-A_ij, let Q=sum_i (sum_j A_ij)^2. The uniform mean is n(n-1). The transitive signed score squares sum to n(n²-1)/3. Consequently under the noisy transitive start
E Q = n(n-1)+alpha² n(n-1)(n-2)/3.
Expand Q as n(n-1) plus twice the sum of signed two-edge wedges at each vertex. There are O(n³) individual wedge products, each variance <=1. Distinct wedge products have zero covariance unless they share a physical edge, and each such covariance has absolute value <=alpha²: the two unshared bits are independent and each has mean of magnitude alpha. The number of pairs sharing an edge is O(n⁴). Hence Var Q=O(n³+n⁴ alpha²) under the noisy start and O(n³) under stationarity. These statistics are invariant under relabelling and converse, so the same bounds apply to projection.

At t_n+sM the difference of means is asymptotic to (1/3)n^(3/2)e^(-4s). Comparing with the variance via the midpoint test and Chebyshev gives liminf TV >=1-O(e^(8s)) as s→-infty; the alpha² n⁴ term is o(n³) for each fixed s. This proves cutoff with an O(M) window; no claim of exact TV profile. The full labelled point-start chain has a different scale because it retains every degree-one bit.

Three historical lenses: [Mallows inversion unimodality](https://github.com/eliottcassidy2000/math/commit/ac019bc5e4d730684223411b48a1774678a5be7b) supplies the independent-insertion polynomial; [S116n32 spectral bridge](https://github.com/eliottcassidy2000/math/commit/ae178f43b65787842a66205c23de7f8f7437be88) separates eigenvalue read from dynamics; [S175 within-score fiber fraction](https://github.com/eliottcassidy2000/math/commit/3e6397780eea1406409fb94a60a0810ed2c7483b) suggests using the named score statistic. The [peer fixed-duration clock](https://github.com/eliottcassidy2000/each-problem/commit/1c9ffe54d0af8c453516c7f1742623bb21fc5fcf) distinguishes relaxation from lost labels; here averaging over the original order removes degree one and changes the entire logarithmic mixing scale. This is an exact continuous-time quotient-chain result, not unrestricted Chan-Pak or rigorous spectral information about an unweighted graph.
