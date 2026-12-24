# A growing aliquot core bank still misses almost all prime targets

Weil transfer 271/5415, index 4916, main S73 (2026-10-27), pinned [navigation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S73.md) and [arithmetic report](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-arithmetic/REPORT.md). Its finite-core theorem fixes the bank before taking the limit. We allow the bank to grow at almost the logarithmic-times-loglog scale using the uniform two-form upper-bound sieve. This remains a coverage obstruction for a restricted grammar, not a claim of untouchable primes.

Let K_C be the set of aliquot targets s(ap) for integer 2<=a<=C and primes p not dividing a, together with all aliquot targets of squarefull sources. For large X and 2<=C<=log^2 X,
```
# {prime m<=X : m in K_C} << X C/(log(2C) (log X)^2) + X^(2/3).
```
In particular the covered fraction tends to zero for C=o(log X loglog X). Even C=delta log X loglog X covers at most O(delta)+o(1) of prime targets (absolute implied constants). Thus for a fixed sufficiently small positive delta, a positive proportion of all primes cannot have such a small-core source or any squarefull source. It does not say they have no other source.

**1. Individual core.** Write S=s(a), T=sigma(a)=a+S. The coprimality identity s(ap)=Sp+T holds. If gcd(S,T)>1, the primality of m allows at most one target. If the two affine forms p, Sp+T are inadmissible at 2, there are at most two exceptional pairs (one form must equal 2). Otherwise their root counts modulo an odd ell are two when ell does not divide ST, and one when ell divides ST. The two-form singular series is bounded above by an absolute constant times
```
f(ST), f(n)=product_(ell|n, ell>2) (1+1/(ell-2)).
```
Use the classical uniform upper-bound sieve for two distinct admissible affine forms with parameters at most the interval length. For clarity, this follows from [Green–Tao, Restriction theory of the Selberg sieve, Proposition 3.1](https://arxiv.org/pdf/math/0405581): choose R=floor(Y^(1/20)); its nonnegative majorant has scale log^2 R / singular series on sifted inputs, constant Fourier coefficient 1, remaining coefficients O(q^(-1+epsilon)) for q<=R^2. Summing the geometric progressions over Y sites bounds the nonconstant contribution by O(sum_(q<=R^2) q^epsilon log(2q))=o(Y). The excluded pairs for which one form is prime <=R contribute O(R) here, since both forms are injective. This gives a uniform O(f(ST)Y/log^2 Y) bound, with the small-form exceptions absorbed. Take Y=floor(X/S); for C<=log^2 X, S,T<=a(1+log a), the coefficients are <=Y for all sufficiently large X and log Y comparable to log X. Consequently the prime-target count for each admissible core is
```
<< X f(ST)/(S log^2 X).
```
The O(C) exceptional targets from degenerate cores will be absorbed in the final bound.

**2. Average weight, not worst-case weight.** We claim
```
sum_(2<=a<=C) f(s(a)sigma(a))/s(a) << C/log(2C).
```
For composite a, S>=sqrt(a) (use a largest proper divisor), ST<=a^2(1+log a)^2, and f(n)<<_epsilon n^epsilon. The last elementary estimate follows by absorbing the finitely many small primes and using 1+1/(ell-2)<=ell^epsilon on the others. With epsilon=1/16, summing composite contributions is O(C^(3/4)), which is smaller than C/log(2C).

For prime a, S=1,T=a+1. Expand
```
f(n)=sum_(d|n) g(d),
g(d)=mu(d)^2 product_(ell|d) 1/(ell-2) for odd d,
g(d)=0 for even d.
```
The series sum_d g(d)/phi(d) converges since local factors are 1+1/((ell-2)(ell-1)). For d<=sqrt(C), Brun–Titchmarsh gives #prime a<=C with a=-1 mod d << C/(phi(d) log C) (d=1 by the elementary prime upper bound). Equivalently the same one-form Green–Tao sieve on d t-1 gives this uniform estimate, since t ranges over length C/d>=sqrt C. For d>sqrt(C), g(d)<<_epsilon d^(-1+epsilon) as ell/(ell-2)<=ell^epsilon for all sufficiently large ell; tau(a+1)<<_epsilon C^epsilon. Taking epsilon=1/16, the entire large-divisor contribution per prime is O(C^(-1/2+3epsilon/2)), hence negligible. The convergent small-divisor sum proves the claim. This is exactly why treating every prime core by the maximum singular series would lose an avoidable logloglog X factor.

**3. Complete bound for the restricted grammar.** Summing the individual sieve bound with the average weight gives the claimed first term, including degenerate cores. Squarefull sources add O(X^(2/3)): p^2 gives at most one prime target; p^3 gives O(sqrt X); all total prime exponent >=4 with s(n)<=X satisfy n<=X^(4/3), and squarefull n=u^2 v^3 with v squarefree are O(sqrt Y) up to Y by summing v^(-3/2). Divide by pi(X) asymptotic to X/log X. For C=o(log X loglog X), C/log(2C)=o(log X) (split C<=sqrt(log X) and larger C). This proves the assertions.

**Finite control.** Prime sieve to 10^6, divisor sieve for cores a<=1000, and independent divisor summation validated 48,007 guarded affine identities with the first 50 prime contexts. For C=floor(log X loglog X), observed:
```
X        C    primes   unique targets (extension only)   prime-core   composite-core
10000    20   1229     1114                            1098         68
100000   28   9592     8382                            8222         1230
1000000  36   78498    68813                           67621        9350
```
Both columns count unique targets, so their overlap is counted twice. These are finite observations, not evidence for a sharp asymptotic constant. In particular the critical scale with coefficient one can cover many primes.

Archive lenses: [same-source changing-moduli debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-moduli/REPORT.md), [weighted source omission and core firewall](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session73_paid_root_exception_budgets_20261027/session73-arithmetic/REPORT.md), [odd-part aliquot carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md). The peer [all-order local wheel profile](https://github.com/eliottcassidy2000/each-problem/commit/c3db4a4b68c5ecc0421837d0d144ce4d2e011d1c) retains the exact prime bank before counting; our singular series also depends on its named exceptional divisors, but then we average that weight rather than treating the worst local bank as typical. The distinction is the reason a logarithmic-times-loglog core threshold emerges.

Next: characterize the critical-scale coverage distribution (over prime targets, not over all integers) and distinguish small primes used as cores from all larger/composite cores. The theorem does not prove a lower bound on touchable density, Goldbach, or prime-untouchable uniqueness.
