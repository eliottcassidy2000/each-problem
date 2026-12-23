# Growing odd-primorial filters of the MRB series: exact limit defect

Archive replay S52 (2026-10-24), [MRB residue note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session52_saturation_residues_metagraph_20261024/mrb-supersingular/RESEARCH.md). Extension: the mod-15 mask is now a growing primorial sieve, and the order-of-limits loss is computed exactly.

## Theorem (ordinary convergent sums)

Write a(n)=exp(log(n)/n)-1, P(x)=product of odd primes <=x and

    F(x)=sum_{n>=1, gcd(n,P(x))=1} (-1)^n a(n).
    R(n)=a(n)-log(n)/n.

For each finite x the series converges, because its signed mask has period 2P(x) and zero mean. Then

    lim_{x->infinity} F(x)
       = 2 exp(-gamma) log 2 + sum_{j>=1} R(2^j).

But the pointwise limiting mask selects powers of two (including 1, whose coefficient is zero). Its series is

    sum_{j>=1} a(2^j) = 2 log 2 + sum_{j>=1} R(2^j).

Consequently exchanging the infinite-series limit with the growing-sieve limit changes the answer by precisely

    2(1-exp(-gamma)) log 2 > 0.

## Proof

Since 0<=log(n)/n<=1/e, Taylor's theorem bounds R(n) between zero and exp(1/e)(log n)^2/(2n^2). Thus the signed R-part converges absolutely uniformly over masks, and dominated convergence leaves exactly the even powers-of-two indices 2^j, j>=1. The difference between this limit and its value at finite x is O((log x)^2/x): any other surviving n has an odd prime divisor >x and hence n>x.

For the conditional part, finite inclusion-exclusion gives

    L(x)=sum_{d|P(x)} mu(d)/d *
       [log(d) sum_{k>=1}(-1)^k/k + sum_{k>=1}(-1)^k log(k)/k].

Both inner series converge. The first is -log 2 and the second is eta'(1), where eta(s)=sum (-1)^(k-1) k^(-s); the derivative identity follows by uniform Dirichlet convergence near s=1. Put rho(x)=prod_{3<=p<=x}(1-1/p). Differentiating the finite product, or marking one prime at a time, gives

    sum_{d|P(x)} mu(d)/d = rho(x),
    sum_{d|P(x)} mu(d) log(d)/d
          = -rho(x) sum_{3<=p<=x} log(p)/(p-1).

Therefore the exact conditional contribution is

    L(x)=rho(x) [eta'(1)+log(2) sum_{3<=p<=x} log(p)/(p-1)].

Mertens' first and third theorems imply sum_{3<=p<=x} log(p)/(p-1)=log x+O(1) (the correction from p to p-1 is summable), and rho(x)=(2 exp(-gamma)/log x)(1+O(1/log x)). See [T. Tao, Mertens' theorems](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/) for the estimates. Hence L(x)=2 exp(-gamma) log 2+O(1/log x). The R-part above completes the proof, including an O(1/log x) convergence bound.

Finally sum_{j>=1} j/2^j=2. Subtracting the two limits proves the claimed positive defect.

## Generalization and checks

The same argument applies to any profile c log(n)/n + r(n) with absolutely summable r, and the defect is multiplied by c. The r(1) signed value must be retained on both sides if nonzero. This is a conditional summation law rather than a property of one special digit expansion.

Approximate values (direct dyadic summation, not certified intervals):
- dyadic Taylor remainder 0.197421233556546;
- growing wheel limit 0.975769349622605;
- pointwise dyadic series 1.583715594676437;
- defect 0.607946245053832.

The niche cross-structure is the archive's two-sign Fortunate primorial mask, the 2-primary dyadic survivor chain, and the S52 mod-15 parity sidecar: finite mask convergence does not grant uniform tail control. The complete linear contribution needs the marked prime logarithm, not only the surviving fraction. This is also a concrete analytic counterpart to the archive's finite phase-reader distinction between a Boolean mask and weighted lifted state.

No claim of a modular identity for the MRB defect, MRB irrationality, or a new Ogg-prime classification.
