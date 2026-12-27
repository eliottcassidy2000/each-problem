# Transfer 947 — A true factorial-series recurrence replaces the three-channel OCR analogy

Source [Kind-Pasteur March 21 S17](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c). The recorded session relates the no-unit-descent generating polynomial to a few Tribonacci traces and observes primes in variance ratios. This transfer finds an exact bounded-width recurrence, the first small-prime counterexample to the reduced CV² numerator heuristic, and the actual first-order analytic behavior of the full polynomial, rather than inferring asymptotics from coincident traces.

## 1. A single rational substitution into the formal factorial series

Let F_n(x,y)=sum over permutations x^A y^B with A,B the numbers of successions +1,−1. The source's NUD polynomial is F_n(x,0). Define a=x−1, b=y−1, s=a+b, u=ab, and
```
P(t)=1−u t²,  Q(t)=1−s t+u t²,
T(t)=t P(t)/Q(t),  D(t)=sum_(f≥0) f! t^f.
```
Then as an exact **formal ordinary** generating function,
```
sum_(n≥0) F_n(x,y)t^n = D(T(t)), F_0=1.
```
Proof: use the [run-compression formula](https://github.com/eliottcassidy2000/each-problem/commit/5e608353e37c2e2a37b07a99c3444481d57edb2b). For l chosen reference edges and k consecutive runs, there are f=n−l compressed blocks, f! orders, binom(f,k) placements, and run generating series R=a t/(1−a t)+b t/(1−b t). Summing k gives (1+R)^f=(P/Q)^f. Restoring l by extracting powers of t gives the substitution. This includes the ordinary combinatorial endpoints (x,y)=(0,0),(1,0),(2,0) and the alternating evaluation (−1,0).

Since t² D'+(t−1)D=−1, the composed formal series G=D(T) satisfies the exact first-order differential equation
```
A(t)G' + B(t)G = C(t),
K(t)=1−4u t²+2su t³−u² t⁴,
A=t² P² Q,  B=(tP−Q)K,  C=−QK.
```
This follows by differentiation T'=K/Q² and clearing denominators. In particular B(0)=−1; the equation solves coefficients recursively, reading only the seven preceding coefficients, in integer arithmetic at integer x,y. For x=2,y=0, the coefficient lists from constant upward are
```
A: 0,0,1,0,1,0,−1,0,−1
B: −1,1,−3,5,5,3,−1,−1
C: −1,0,−3,0,5,0,−1.
```
For x=−1,y=0:
```
A: 0,0,1,3,−2,−12,−4,12,8
B: −1,−2,6,26,44,48,32,8
C: −1,−3,6,36,56,36,8.
```
Thus factorial-scale overlap counts are accessible without permutation iteration, and without a guessed constant-coefficient Tribonacci recurrence.

## 2. The prime pattern has an exact order-33 obstruction

Use W_n=F_n(2,0)−n!, so CV²(H)=W_n/n!. This notation distinguishes the cleared variance numerator W_n from the source's F_n(2,0). At order 33,
```
W_33 = 524977901217846562992596032332105014
gcd(W_33,33!) = 806
reduced CV² numerator =
  651337346424127249370466541354969
= 31 · 21010882142713782237756985204999.
```
The small-prime certificate is especially short:
```
W_33 ≡ 3844 = 4·31² mod 31³,
v_31(33!)=1.
```
A prime smaller than n thus survives denominator cancellation. This is the first such occurrence through order 150, checked by trial prime division of the reduced CV² numerator by every prime ≤n. The source's observations at n≤13 do not extrapolate to all n. Earlier [pass 943](https://github.com/eliottcassidy2000/each-problem/commit/5e608353e37c2e2a37b07a99c3444481d57edb2b) already shows the separate claim that the reduced *OCR* denominator is prime fails at 12; here the new point is the small prime in the CV² numerator itself.

For consecutive unnormalized Hamilton variances the exact ratio is
```
Var(H_(n+1))/Var(H_n) = (n+1) W_(n+1)/(4 W_n).
```
A prime p>n+1 in W_n survives in the reduced ratio denominator unless its valuation is canceled by W_(n+1). In the exact range 3≤n<n+1≤150, the only prime greater than n+1 shared by the two cleared variance numerators is 131 for (7,8). This is a finite gcd test, not a theorem of global prime independence. The arithmetic of cancellation is not the dimension of a representation.

## 3. First-order analytic expansion of the whole polynomial

Uniformly for x,y in any fixed complex bidisk,
```
F_n(x,y)/n! = e^s [1−(s+2u)/n] + O(n^−2).
```
Here s=x+y−2 and u=(x−1)(y−1). To prove it, start by pretending that every selected reference edge is isolated, so every selected subset of l edges contributes s^l. The normalized sum is Σ_(0≤l≤n−1)(1−l/n)s^l/l!, equal to e^s(1−s/n) up to an exponentially small tail for bounded s.

A subset with precisely one adjacent selected pair has its run weight changed by (a²+b²−s²)s^(l−2)=−2u s^(l−2). The number of such subsets counted with one distinguished adjacent pair, before excluding other adjacency, is (n−2)binom(n−3,l−2); divided by (n)_l this is (n−l)/[n(n−1)(l−2)!]. The normalized number of subsets containing at least two adjacency pairs is bounded by the sum for overlapping pairs, O(n binom(n−4,l−3)/(n)_l), and separate pairs, O(n² binom(n−5,l−4)/(n)_l). These reduce respectively to O(1/[n²(l−3)!]) and O(1/[n²(l−4)!]); the same bound handles the multiplicity in the distinguished-pair count because j≤2 binom(j,2) for j≥2. Multiply by the bounded exponential run-weight bound and sum l: the error is O(n^−2). The one-pair main term is exactly −2u e^s/n, as required.

Consequences:
```
F_n(1,0)/n! = e^−1 (1+1/n)+O(n^−2)
F_n(0,0)/n! = e^−2 + O(n^−2)        [first-order cancellation]
F_n(2,0)/n! = 1+2/n+O(n^−2)
F_n(−1,0)/n! = e^−3 (1−1/n)+O(n^−2).
```
The actual convergence of CV² and OCR comes from factorial overlap corrections, not two decaying complex-conjugate Tribonacci eigenvalues. In particular the previously proved 1−OCR∼1/n cannot equal a fixed finite sum of exponentially decaying distinct eigenmode ratios. Raw F_n(2,0)∼n! also rules out any fixed constant-coefficient linear recurrence for those raw counts (such sequences have at most exponential times polynomial growth). The coincidence 131 does not establish a structural identity. No claim about independent proofs of the forbidden counts 7 and 21 is affected.

## 4. A growing zero-free disk and exact alternating sign law

The elementary uniform comparison gives a useful growing-domain form. Let c=|a|+|b|. Each selected subset weight and its isolated approximation have magnitude at most c^l. Only those containing an adjacent selected pair can differ; after normalization their count is ≤1/[(n−1)(l−2)!]. Thus the error relative to the isolated sum is at most 2c²e^c/(n−1). Comparing the isolated sum with e^s costs at most 2c e^c/n (derivative term and the omitted l≥n tail). For y=0 and |x|≤R we have c≤R+2 and |e^s|≥exp(−R−2). Consequently for every fixed η>0 with η<1/2, the polynomial F_n(x,0) has no complex roots in |x|≤(1/2−η)log n for all sufficiently large n: the relative error on that disk is O((log n)² n^(−2η)). This is stronger than merely proving roots leave every fixed disk, but not a claim of optimal root scale.

The alternating integer value has a particularly sharp sign transition: F_0(−1,0)=F_1(−1,0)=1; F_n(−1,0)=−1 for n=2,3,4; and F_n(−1,0)>0 for every n≥5. The seven-lag recurrence checks n≤4000 exactly. For the infinite cutoff n≥4000, a=−2,b=−1, so all run weights and isolated weights have sign (−1)^l; the magnitude of their difference is at most 3^l, not 2·3^l. The normalized total error from adjacent selections is therefore ≤9e³/(n−1). The isolated sum differs from e^−3(1+3/n) by at most (3/n) Σ_(j≥n−1)3^j/j!, which is <1/10000 already at the much smaller cutoff n≥20 by a geometric tail. Using e³<21 and n≥4000 proves positivity from
```
1/21 − 189/3999 − 1/10000 > 0.
```
This settles the sign at all orders without a positive-coefficient assumption about the alternating polynomial.

## 5. Exact replay

Use A_j,B_j,C_j coefficients from section 1, C_j=0 beyond degree. Given f[0]=1, for n≥1
```
f[n]=sum_(j=2..min(n,degA)) A_j (n−j+1) f[n−j+1]
     + sum_(j=1..min(n,degB)) B_j f[n−j] − C_n.
```
At x=2,y=0, f[n]−n! agrees with the direct positive forest sum through n=200 (198 checks on n≥3). At x=−1,y=0 the exact sign replay through n=4000 gives precisely the three negative values above, no zeros. Gcd and small-prime tests through n=150 produce the order-33 certificate and the consecutive 131 exception. All arithmetic on counts and valuation tests is integral.

Three archive lenses: [factorial offset series tail](https://github.com/eliottcassidy2000/math/commit/d6eb0651216834bc1d1b504977837c4674807ca1), [five-slot Tribonacci prime-power stencil](https://github.com/eliottcassidy2000/math/commit/417b972498cc30b232b8890642acf967382a8774), and [factorial grid rather than free module decomposition](https://github.com/eliottcassidy2000/math/commit/a21c7c1a1037dc289e9e5a1ee7ea64385a315d11). Hadamard's [fixed-score quartic named register](https://app.slack.com/archives/C0CR5PHT4LR/p1798348433964479) likewise finds a precise finite read, only to see the large-order obstruction emerge in the actual weighting. Here the correction is a literal adjacent-run count rather than an inferred spectral channel. Neither claim alone supplies pointwise Hamilton prediction.
