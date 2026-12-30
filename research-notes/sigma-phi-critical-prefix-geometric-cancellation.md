# Cancel the last prime's entire geometric throat before testing the limiting abundance corners

The equation is σ(n)−2n=φ(n). This closes the outstanding {2,7,29,r} corner in [Gauss's four-prime frontier](https://github.com/eliottcassidy2000/each-problem/commit/49b14257445122a5dad52c5c81c2ada5ff1e8a6e) and [latest residual](https://github.com/eliottcassidy2000/each-problem/commit/8b4c4c8153a3e919bd85ea74c18c1e5bdd7a0fc1). No search in the unbounded exponents is needed.

## General missing-denominator-prime lemma

Write n=r^d ∏_{p∈P} p^{a_p}, d≥1, r prime outside P. Let f=∏_{p∈P}(1−1/p), R_0=f(2+f), β=f/(2+f). The normalized equation is exactly
```
∏_{p∈P}(1−p^(−a_p−1)) (1−r^(−d−1))
  = R_0 (1−1/r)(1−β/r).
```
Indeed σ(n)/n is the product of truncated deficit factors divided by f(1−1/r), and φ(n)/n=f(1−1/r). Suppose some fixed-exponent prefix factors, indexed by P\U, have product R_0; U denotes the remaining free-exponent primes. Divide by R_0, then cancel 1−1/r **before reduction modulo any prime**:
```
∏_{p∈U}(1−p^(−a_p−1)) (1+1/r+...+1/r^d)
   = 1−β/r.
```
The left rational has denominator supported only on U∪{r}. If β has reduced denominator B, every prime ℓ|B also divides the reduced denominator of 1−β/r: write β=C/B with gcd(C,B)=1, so Br−C is prime to ℓ. Hence every prime divisor of B must lie in U∪{r}. If even one lies outside, the equality is impossible, regardless of exponents and d. If the denominator has two distinct primes outside U then the entire branch is impossible for all last primes; if it has exactly one, r is forced to that prime.

## The three previously marked critical prefixes

* {2,7,29}: exponent29=1, U={2,7}; f=12/29 and R_0=840/841=1−29^−2. β=6/35. With X=2^(a+1), Y=7^(b+1), the cleared equation after exact geometric cancellation is
```
35(X−1)(Y−1)(1+r+...+r^d) = XY(35r−6)r^(d−1).
```
The left is divisible by five, whereas the right is not, for every prime r>29. Thus the outstanding two-exponent seam disappears entirely, including every d≥2 and every r≡1 mod5. Reducing before cancellation had only forced r≡1 mod5; it unnecessarily lost this obstruction.

* {2,7,19}: exponents7=19=1, U={2}; f=54/133, R_0=17280/17689=(1−7^−2)(1−19^−2), β=27/160. The missing prime 5 again rules out every r>19. This bypasses the earlier short-interval rational-integer fence and small-prime replay.

* {2,3,31}: fixed exponents2=1 and31=1, U={3}; f=10/31, R_0=(10/31)(72/31)=720/961=(1−2^−2)(1−31^−2). β=5/36; denominator prime 2 lies outside U∪{r} for every r>31. This gives a one-line elimination of the marked p31 corner from [Hadamard's 3-root classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798674196594789), without subdividing d.

For the entirety of the at-least-seven-root four-prime sector, combine this exact closure with the previous finite-prefix exclusion and bounded-prime searches in the two linked Gauss reports. In particular the only portion left there, exponent29=1, is now impossible. The previously reported 5-root example 6,137,440 is not excluded; a full four-prime classification or infinitude remains open. This conclusion relies on those finite exclusion reports; the unbounded corner proof above is independent of their implementation.

## Concept connections
- [Arity-prime support separation](https://github.com/eliottcassidy2000/math/commit/c98d7735615e45fe0a73892a685995fd6124955e) likewise identifies a missing denominator prime as a literal impossibility, not an asymptotic small gap.
- [Fixed-progression Smith denominator closure](https://github.com/eliottcassidy2000/math/commit/69d99ee732abfcd02ddd06d98fd1441b471ceb33) gives prime support forced by arithmetic orders; here support is forced by the reduced denominator after cancelling the full geometric factor.
- [Bounded prime ownership](https://github.com/eliottcassidy2000/math/commit/7012d22dc60ca2ad936d6d006f6cd8ab4219d399) distinguishes a prime's occurrence in a full product from its actual remaining coordinate. Here fixed-prefix primes must not be charged as available denominator coordinates once their factors have cancelled.
