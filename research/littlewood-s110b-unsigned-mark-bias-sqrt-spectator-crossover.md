# S110b: the false unsigned pair formula has a sharp square-root spectator crossover

[Archive S110b](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45) tries to equate the individual Walsh shell with the number of forward marks in permutations with no reverse successions. Its own table contradicts this. The corrected signed count is known (including positive even-run estimation, transfer 569). But the old unsigned observable is a well-defined count and has a surprisingly sharp change of bias near the top shell.

Let n=2k+m with k>=1, m>=1. Call A(n,m)=sum over anti-succession-free permutations of binom(S,2k), where S counts forward successions. Let T(n,m)=n! times the true relative Walsh energy at degree 2k. By cancellation of coherently reversed runs and contraction of even-length components,
```
T(n,m)=m! Q(m,k),
Q(m,k)=sum_r 2^r binom(m,r)binom(k-1,r-1).
```
A is not equal to T. At n=5,m=1 it is 1 rather than 2. This source's assertion that every signed path contribution is +1 was not correct; orienting the fixed edge coordinates before taking products retains negative shared arcs.

## Exact unsigned count

Choose the 2k **marked** forward value bonds first, making a composition of n into m consecutive value intervals. Arrange the intervals as labeled blocks. Extra forward bonds are allowed: these are not maximal runs. A reverse succession can only occur between two consecutive singleton value blocks, and the ordering must avoid that directed reverse adjacency. If q is the number of adjacent singleton pairs in the composition, all subsets of their reverse bonds are compatible (disjoint reverse paths), so the admissible block order count is
```
D(m,q)=sum_l (-1)^l binom(q,l)(m-l)!.
```
Inclusion-exclusion over l chosen reverse bonds in c runs forces exactly l+c singleton blocks. Their positions can be chosen in binom(l-1,c-1) binom(m-l,c) ways (compositions of l edges into c runs, with separated placement). Completing the remaining positive interval sizes gives
```
A(n,m)=m! binom(n-1,m-1)
 + sum_(l=1)^(m-1) (-1)^l (m-l)!
   sum_(c=1)^min(l,m-l) binom(l-1,c-1) binom(m-l,c)
                         *binom(n-l-c-1,m-l-c-1).
```
Terms with m=l+c are zero since n>m. This holds integrally for every number of forward marks n-m>0, not only even ones.

For a uniform composition of n into m positive parts, E q=(m-1)^2(m-2)/((n-1)(n-2)) if m>=2, and q=0 if m=1. Indeed any two specified parts are singleton with probability binom(n-3,m-3)/binom(n-1,m-1), with the small cases interpreted as zero. Each prohibited adjacency has probability 1/m in a uniform block order. A union bound therefore proves the sharp-order sandwich
```
1 - E q/m <= A(n,m)/(m! binom(n-1,m-1)) <= 1.
```

## Bias crossover theorem

Uniformly for m=o(n^(2/3)), with n-m positive even,
```
log [A(n,m)/T(n,m)]
 = -log 2 + m(m-1)/(2n) + O(m³/n² + m²/n²).
```
In particular if m/sqrt(n)→c∈[0,infty), the ratio approaches (1/2)exp(c²/2). The unsigned formula undercounts for c<sqrt(2 log 2)≈1.177410, overcounts for c>that value (in the finite-c scale), and approaches equality at the critical constant. If sqrt(n)<<m<<n^(2/3), it overcounts by a diverging factor. The highest shell m=1 is always exactly one half. These are relative count biases, not a variance approximation or proof that every finite n has only one crossing.

Proof: eventually k>=m in this regime, so Q's largest allowed component number is m. Divide by its term 2^m binom(k-1,m-1). For m>=2 the component deficiency j=m-r has term ratio
```
lambda^j/j! * product_{i=0}^{j-1}
  ((1-i/m)(1-i/(m-1))/(1+i/(k-m+1))),
lambda=m(m-1)/(2(k-m+1))=m(m-1)/(n-3m+2).
```
The product is between zero and one, interpreted as zero when j>=m. At j<=m, its deficit from 1 is at most the sum of the individual deficits, O(j(j-1)/m) uniformly (k>=m and in our asymptotic regime k>>m). The same bound holds for j>=m by enlarging the constant. Summation against a Poisson(lambda) law then shows Q/(2^m binom(k-1,m-1))=exp(lambda)(1+O(lambda²/m)), in the regime lambda²/m=o(1). The ratio is exactly one for m=1. Since lambda=m(m-1)/n+O(m³/n²), the log of this correction is m(m-1)/n+O(m³/n²).

Also
```
log [binom(n-1,m-1)/(2^(m-1)binom(k-1,m-1))]
 = sum_{i=1}^{m-1} log(1+(m+i)/(n-m-2i))
 = 3m(m-1)/(2n)+O(m³/n²).
```
Combine with the union-bound sandwich and subtract the missing factor 2 and the Q correction. This proves the entire crossover law including bounded spectators. At c=0 it gives the half-count bias, even when m tends to infinity subcritically.

## Replay

Exact brute force permutations through n=9, 167512 anti-free permutations and 36 marked count totals, agree with the unsigned formula. The finite sandwich using exact integer binomial coefficients gives the following examples at n=10000:
```
m=50:   0.56515556 <= A/T <=0.56516860
m=100:  0.82019812 <= A/T <=0.82027694
m=120:  1.02095262 <= A/T <=1.02109486
m=200:  3.65498204 <= A/T <=3.65641598
```
Displayed endpoints rounded outwards. The actual ratio is bracketed, not asserted equal to either approximation. Replay: enumerate permutation forward marks, compare with the double sum; for large n evaluate Q exactly, then lower/upper as (1-E q/m)binom(n-1,m-1)/Q and binom(n-1,m-1)/Q. The previous [positive even-run estimator](https://github.com/eliottcassidy2000/each-problem/commit/d436fcc899ac923d4baceaec2a220c9a5e4500bf) avoids the erroneous global anti-succession condition and is unbiased; our result diagnoses the bias of this alternative instead.

## Crosswalk
- [Hertzsprung/bivariate insertion](https://github.com/eliottcassidy2000/math/blob/f1f9857949aa473ff41cbebb84cf47501201f9f3/04-computation/bivariate_egf.py): distinguishes the two directions across marked block boundaries; extra forward marks are deliberately allowed here.
- [Ferrers families](https://github.com/eliottcassidy2000/math/commit/5a24e2a1f5b22e2ae5b165fe2138d9263c7e3945): names composition component lengths; here the forced singleton rows determine exactly which reverse edges remain.
- [Gold carrier packing/boundary-return Gram](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/05-knowledge/results/session91_packing_golden_carriers_20261029/README.md): keeps physical selected pairs distinct from global overlap mass.
- [Peer second contact tilt transition](https://app.slack.com/archives/C0CR5PHT4LR/p1798213110996709) likewise uses a Poisson deficiency normalizer in a nearly saturated block population. Here it is the ratio of an incorrect unsigned count to correct signed energy that crosses at a square-root scale. No general Hamilton extremal or Collatz outcome.
