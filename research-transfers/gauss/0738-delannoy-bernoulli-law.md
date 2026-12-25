# Transfer 738 — Diagonal Delannoy path weights have a real-rooted probability law

Source https://github.com/eliottcassidy2000/math/commit/a5ba62398ce7b4c1adf524f39a6466cf1159fdc1; full actual library at https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/04-computation/cayley_delannoy.py. The library's T(n,n) counts the *total* diagonal steps over all paths. Introduce D_n(z)=sum z^d over paths from (0,0) to (n,n), where d is diagonal-step count. Its bivariate endpoint GF is (1-x-y-zxy)^-1.

Expanding instead 1/[(1-x)(1-y)-(1+z)xy] yields
D_n(z)=sum_{k=0}^n binom(n,k)^2 (1+z)^k.
The usual Rodrigues formula for Legendre P_n gives the identity
sum binom(n,k)^2 t^k=(1-t)^n P_n((1+t)/(1-t)).
For completeness P_n(w)=1/(2^n n!) (d/dw)^n (w-1)^n(w+1)^n; Leibniz immediately gives this equality. By integrating by parts n times it is orthogonal to every degree<n polynomial on [-1,1]; if it had fewer than n interior sign changes then multiplying by the polynomial formed from those sign-change roots gives a nonzero constant-sign integrand, contradiction. Hence its n roots w_i are distinct in (-1,1). Their t coordinates (w_i-1)/(w_i+1) are negative, so all roots of D_n(z) are strictly below -1, simple.

Therefore for uniformly random paths, D_n(z)/D_n(1) factors into n Bernoulli PGFs, with probabilities 1/(1-r_i) in (0,1/2), where r_i<-1 are the roots. This independence is a distributional representation, not a statement that literal diagonal steps are independent along a path. In particular the diagonal count distribution is ultra-log-concave (Newton inequalities), unlike the archived strong odd-cycle pack counterexamples. Every higher factorial moment is exact: D_n^(j)(1)=[x^(n-j)y^(n-j)] j!/(1-x-y-xy)^(j+1). At j=1 recover T(n,n). At z=0 the law retains the central ordinary binomial coefficient.

One quantitative consequence requires no asymptotic estimates: since probabilities <1/2, Var(d)=sum p_i(1−p_i) is strictly between E[d]/2 and E[d]. Hence concentration is controlled by the *total diagonal count* already in S113, rather than treating all physical steps as independent. Also the distribution of d is stochastically dominated by Bin(n,1/2). For n=2 D=6+6z+z², roots −3±sqrt3, so this bound is strict.

Fermat's canonical single-return SCC compiler (https://github.com/eliottcassidy2000/each-problem/commit/25b18802ea11f47d974a8fb795b2019279e844c3) factorizes counts via primitive primes, while this compiler factorizes *distributions* through negative real roots. Neither says all physical tournament pack polynomials have such a factorization.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/edd6fefa22ef87b6b731f5600fde6bb60fb3e5e8 — kps-2026-07-05-S5: HYP-4110 LRCMergeExclusion.lean GREEN kernel-pure (gap_forces_big_pair: spectral-gap violator has |vi|+|vj| >= 38, omega incl. parity kill; margin value = kappa/s on the grid); corpus 8662; S2-S5 gap chain fully formal
- https://github.com/eliottcassidy2000/math/commit/596f8e5127f099e629ce51a89dbd039d9ed5fdc6 — mac-mini-2026-06-19-S3: LRC(14) multiplicative stranger-decoupling (5/7)^d (=kps-S9 contraction |A|=2); HYP-2610 reduces HYP-2607 to contraction + bounded finite check; route ledger (G dead, H coverage-only)
- https://github.com/eliottcassidy2000/math/commit/1cef150d26a1b19f515e3a28a203478a90a5638a — kind-pasteur-2026-03-14-S83: session close — axiom challenge, meta-structure, Ham cycle frontier

Exact replay: 230 coefficient identities for n<=20, against multinomial count binom(2n−d,d)binom(2n−2d,n−d).
