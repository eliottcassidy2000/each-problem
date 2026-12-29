# Growing Lucas stencils on the even tournament prime-power tape

Follow-up to the reviewed [fixed-observer law](https://github.com/eliottcassidy2000/proven-conjectures/commit/0eb7dbc61a113d30aff2d36e7c6f5523ffd42ccc), responding to the need for a genuinely uniform dyadic bank. This is a theorem for the normalized even A000568 low-bit tape, not the consecutive-prime Gilbreath input.

Let b(j) indicate j=2 or j=p^a with p≡3 mod4. For a nonempty set E of distinct integral offsets in [0,X], K=|E|, put Z_E(X)=#{1≤n≤X: XOR_{e∈E} b(n+e)=1}. Then
```
Z_E(X) = K X/(2 log X) · [1+o(1)+O(K loglog X/log X)]
```
uniformly in these choices. This gives asymptotic for K=o(log X/loglog X). A stronger bound for the Lucas support E_t={a: a is a binary submask of t}, 0≤t≤X, r=popcount(t)≥1, K=2^r, is
```
Z_(E_t)(X) = K X/(2 log X) · [1+o(1)+O(K(1+loglog X/√r)/log X)].
```
If the set is a consecutive binary block stencil t=2^s(2^r−1), so E={0,2^s,...,(2^r−1)2^s}, error further improves to O(K/log X). In particular all dyadic times t=2^s≤X are covered uniformly.

## Basic uniform sieve proof

Replace b by indicator of primes 3 mod4. The omitted higher powers and isolated2 affect at most O(K√X) sites by a union bound (sum over exponents a≥2). For each 0≤e≤X, PNT in fixed progression modulus4 yields #p≡3 mod4 in (e,e+X]∼X/(2log X) uniformly in e: endpoint errors are o(X/log X), and the logarithmic integral over any such interval has this asymptotic. Thus sum of raw multiplicities is uniformly (1+o(1))KX/(2log X).

At one site whose shifted prime multiplicity is m, 0≤m−(m mod2)≤2binom(m,2). Therefore cancellation loses ≤twice total pair intersections. The standard uniform Selberg upper bound, e.g. Lemma 2.3 of [Lichtman–Teräväinen, On the Hardy–Littlewood–Chowla conjecture on average](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA), gives for distinct shifts ≤X an absolute O(S(d)X/log²X) bound at d=|e−f| with S(d) the usual prime-pair singular series. Only d divisible4 can occur in the two-prime3mod4 read. For even d,
```
S(d)=2C₂ ∏_(p|d,p>2) (p−1)/(p−2) ≤ d/φ(d) ≪ loglog X,
```
where C₂=∏_(p>2)(1−1/(p−1)²); the inequality follows by cancellation of the local factors. The uniform last bound follows by splitting prime divisors at log X: the product over smaller primes is O(loglog X) by Mertens, the larger ones contribute a bounded factor because log d≤log X. Combine with pair count K² to prove the first formula, including the negligible relative power error O(log X/√X). No prime-pair asymptotic is used.

## All Lucas subset-sum stencils

Write set bits as b_i, i=1,...,r; a uniform member of E_t is Σ_i η_i 2^(b_i), independent fair bits. For odd a the collision probability P_a=Pr(e≡f mod a) for independent uniform e,f is
```
P_a = (1/a) Σ_(j mod a) ∏_(i=1)^r cos²(πj2^(b_i)/a).
```
By Hölder with r equal exponents and invertibility of powers of2 modulo odd a,
```
P_a ≤ (1/a) Σ_(j mod a) cos^(2r)(πj/a)
    ≪ 1/a + 1/√r.
```
For the last bound use Gaussian decay in squared distance from j/a to the nearest integer and compare the grid to its Gaussian integral.

For 0<d≤X, primes p>Y=log X contribute O(1) to the singular series (number at most logX/logY and each factor 1+O(1/Y)). For small odd primes expand the product as
```
∏_(2<p≤Y,p|d)(1+1/(p−2)) = Σ_(a|P(Y),a|d) w(a),
w(a)=∏_(p|a)1/(p−2), P(Y)=∏_(2<p≤Y)p.
```
Hence the average S(d) over unordered distinct stencil pairs is bounded by an absolute constant times the average of the nonnegative expansion over all ordered pairs incl equality, at most
```
Σ_(a|P(Y)) w(a) P_a
≪ ∏_(2<p≤Y)(1+1/[p(p−2)])
  + r^(-1/2) ∏_(2<p≤Y)(1+1/(p−2))
≪ 1+loglog X/√r.
```
The first product converges absolutely; the second is O(logY) by Mertens. Thus total pair-mean loss is O(K²(1+loglogX/√r)X/log²X), proving the improved formula. Near maximal relevant r~log₂ log X this expands the sufficient range to K=o(log X/√loglog X).

For contiguous bits, differences are 2^s h,1≤h<K, with at most K occurrences each. Since odd prime factors depend only on h, S(2^s h)≪h/φ(h). Use h/φ(h)=Σ_(a|h)μ²(a)/φ(a), so Σ_(h≤K)h/φ(h)≤K Σ_(a≥1)μ²(a)/(aφ(a))=O(K) by convergent Euler product. Total pair losses are O(K² X/log²X), proving the last improvement.

This is a growing-depth, correlated-bit theorem, stronger than merely fixed-time sparse-tape asymptotics. It does not give Gilbreath's half-gap boundary, nor ordinary Collatz orbit parity. The conditions are about support size (popcount), not just depth. Related archive roots: [period-four Gilbreath receipts](https://github.com/eliottcassidy2000/math/blob/main/research/euler-gilbreath-period-four-dyadic-receipts.md), [even-sector low bits](https://github.com/eliottcassidy2000/math/blob/main/research/euclid-a000568-every-even-cycle-sector-first-two-bits.md), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). The [Rule90/150 cyclic primary theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7648deafa9adfb311b8582352152a32c695aafb9) handles exact operator phases; here the actual prime-correlated stencil uses those addresses and a uniform arithmetic sieve.
