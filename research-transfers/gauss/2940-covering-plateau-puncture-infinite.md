# S2940 — infinite one-hole covering plateau from a Farey patch
Sources: https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba and https://github.com/eliottcassidy2000/each-problem/commit/f716c8d0d9a88d0c945ea07be03bc4a511476367.

Theorem. For every n>=9 with n=3 mod 6, put k=n-3, W=n(n-1), Q=W+1, T=n/Q. For S=([1,n-2] minus {k}) union {2k,W}, M(S)=max_t min_{v in S}||vt||=T. S is primitive and a divisibility cover of 1,...,n (k is covered by 2k, n-1 and n by W). This extends the exact finite ties to all heights, and refutes uniqueness of the proposed covering-minimizer if that minimum is T. It does not establish a lower bound for arbitrary covering sets.

Proof. Use neighboring fractions a/b<c/d in Farey order m=n-2=k+1. They satisfy bc-ad=1 and b+d>m. A strict-safe t for the retained core in this gap must be farther than T/b and T/d from the two endpoints whenever neither denominator is k. Thus b+d<1/T=n-1+1/n implies b+d=n-1. Write L=n-1 and t0=(a+c)/L. Wt0 is integral, and endpoint bounds give - (1/L-T)/b < t-t0 < (1/L-T)/d. Since W(1/L-T)=T, W blocks every such t (strictly or on the boundary).

For a gap touching a/k, the other denominator d>=2, gcd(d,k)=1. Since k is a multiple of 6, d>=5. A strict-safe t has |t-a/k|>T/(2k) by speed 2k and |t-a/k|<(1-kT)/(kd) by speed d. This would require d<2(1/T-k)=4+2/n<5, impossible. The same argument holds on either side. This exhausts all gaps and all Farey endpoints by continuity: any strict open safe set must contain an interior point.

At t=T, every v in [1,n-2] satisfies T<=vT<=1-T; 2k T lies in [1+T,2-T] for n>=9, since (2n-7)n>=Q iff n^2-6n-1>=0, and (2n-5)n<=2Q. W T=n-T. Speed 1 attains T. Hence equality. In particular n=9,15,21,... gives an actual infinite family, not a bounded numerical pattern.

The underlying sufficient test: deleting a denominator k from [1,m], replacing it by ck (c positive integer, ck>m), cannot open a strict-safe interval at threshold T if there is no unit d mod k with m-k<d<c(1/T-k), d<=m. Proof is the same two endpoint inequalities. This is a local Farey obstruction and does not rely on any statistical approximation.
