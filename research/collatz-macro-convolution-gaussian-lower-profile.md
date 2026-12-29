# Gaussian lower profile for macro convolution mixing

Follow the [aligned-character lower bound](https://github.com/eliottcassidy2000/each-problem/commit/b124acf17053592e845f5440b87057a5d0041e28) and the [uniform upper bound](https://github.com/eliottcassidy2000/each-problem/commit/c542631fdc0cfb5939fa5a6781a6a96eec02ec63). For fixed coprime P>Q>0, P odd, put beta=Q/P and rho=product_{j>=1}|cos(pi beta^j)|. After an affine unit change, h independent address sums are distributed as X=sum_{i=0}^{k-1} D_i(P/Q)^i modulo P^k with independent D_i~Bin(h,1/2). The product rho is positive, since no beta^j equals 1/2 and the logarithmic tail converges.

Let chi_s(X)=exp(2 pi i Q^s X/P^s), s=1,...,k. Rotate each by a constant phase so its mean under the bank is positive real, take real parts X_s, and put T=sum X_s. Then

    TV >= 1 - O_{P,Q}(1/(k rho^(2h))).

Moreover along any sequence with sqrt(k) rho^h -> lambda in (0,infty), T/sqrt(k/2) under uniform output converges to N(0,1) and under the bank to N(sqrt(2)*lambda,1). Consequently

    liminf TV >= 2 Phi(lambda/sqrt(2)) - 1.

Here Phi is the standard normal CDF. This is a lower profile for one statistic, not a full mixing cutoff.

Proof. Under the bank X_s is a deterministic sign times cos(A_s), where A_s=2 pi sum_{i<s}(D_i-h/2) beta^(s-i). Its mean is rho_s^h with rho_s the truncated product. Put gamma=|cos(pi beta)|<1. For s<t split A_t=C+F into shared digits i<s and fresh digits i>=s. The fresh phase is symmetric, independent of X_s and C, and |E cos F|<=gamma^h. Conditioning gives
    |Cov(X_s,X_t)| <= 2 gamma^h E|cos C-1|
                    <= gamma^h E C²
                    <= const h gamma^h beta^(2(t-s)).
Thus variance is O(k) uniformly in h. Under uniform output the different conductors are orthogonal and variance is k/2. Threshold at k rho^h/2 and use Chebyshev to prove the first statement.

Uniform CLT: with the filtration of residues mod P^s, X_s are bounded martingale differences of conditional second moment 1/2, because averaging over the new radix-P digit kills both the character and its square (P odd, Q a unit). Apply the bounded-increment martingale CLT to the normalized sum.

Bank CLT: use the independent digit filtration, and set M_s=E(X_s | D_0,...,D_(s-2)). It is a deterministic signed coefficient of magnitude gamma^h times a cosine of the older centered phase. The conditional second moment of X_s differs from 1/2 by at most |cos(2 pi beta)|^h/2, uniformly in the older digits. As h->infty, the centered increments X_s-M_s are bounded with conditional variances 1/2+o(1), hence the martingale CLT applies. For the predictable remainder, two older-phase cosines at gap d have covariance O(min(1,h beta^d)) by deleting shared digits in the later phase and using the Lipschitz bound for cosine. Therefore Var(sum M_s)=O(k gamma^(2h) log(h+2))=o(k). The centered sum of those predictable parts is negligible on the sqrt(k) scale, proving the bank CLT about its own mean.

In the stated window h=Theta(log k). The tail estimate log(rho_s/rho)=O(beta^(2s)) implies that after discarding the first O(log k) terms the means are uniformly (1+o(1))rho^h. The discarded terms sum to O(log k), so E T/sqrt(k/2)->sqrt(2)lambda. The threshold halfway between the two limiting means gives the displayed Gaussian TV lower bound. Integer h rounding is retained by making the assertion subsequential with the specified lambda.

This strengthens the earlier O(k log(h+2)) variance bound. It distinguishes full support (the [finite carry transfer](https://github.com/eliottcassidy2000/each-problem/commit/f4eda02be4202207b9d865cfffac48782d79202e)) from detectability and mixing; no inference is made about one selected physical Collatz orbit.