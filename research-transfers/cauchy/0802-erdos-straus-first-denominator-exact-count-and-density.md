# Transfer 802 — Erdős–Straus first-denominator count and a dimension-3/2 sieve

Historical source opus:2026-03-16:S90cr, [archive](https://github.com/eliottcassidy2000/math/commit/38853da6ebc723146174b8b8e33ae59b893c0653). Its enumeration stops after three solutions per input, so "#sols" is not a complete count. The distinction between split and inert primes in a quadratic field does not by itself classify the first possible denominator. Here is an exact local criterion and an unconditional density estimate obtained from classical sieve machinery.

For an odd prime p, the smallest permissible first denominator is a=floor(p/4)+1, because 1/a<4/p. Put N=pa, t=4a−p∈{1,3}. The residual equation 1/b+1/c=t/N is equivalent to
 (tb−N)(tc−N)=N².
Both factors positive. Choose d=tb−N<=N, so b=(N+d)/t, c=(N+N²/d)/t, with d a divisor of N². These are integers iff both d and N²/d are −N mod t. Since p>=t, b>=a, and c>=b. Thus this is the exact counting bijection at the first permissible a.

If p≡3 mod4 then t=1: the number is (τ(N²)+1)/2, including the equal pair at d=N.
If p≡1 mod4 then t=3, p≥5, N≡1 mod3. The number is
  (τ(N²)−∏_(q^e || N, q≡1 mod3)(2e+1))/4.
Proof: divisors must have residue 2 modulo 3, and this condition automatically holds for the partner. The signed divisor sum for character mod3 on N² factors; at an inert q≡2 mod3 the alternating sum of 2e+1 terms is 1, at a split prime it is 2e+1. Dividing the negative-character count by two pairs reciprocal divisors; d=N cannot be among these because N≡1. In particular the first denominator succeeds exactly when N has at least one prime divisor 2 mod3. For p≡5 mod12 the prime p itself supplies it. For p≡1 mod12, success requires a=(p+3)/4 to contain a prime divisor 2 mod3.

The first failure is p=73 (a=19), while p=13 (a=4) succeeds. Both p=13 and p=73 are 13 mod 60: they have the same quadratic splitting types in Q(sqrt5), Q(sqrt(-3)), Q(i), and in the corresponding compositum. Thus those named splitting registers alone cannot determine first-denominator success.

Exact census of odd primes ≤2000: all 302 divisor counts match direct divisor enumeration; failures are 73,193,241,313,409,433,601,673,769,1033,1129,1201,1249,1321,1489,1609,1753,1873,1993. Failure at this first denominator is NOT a failure of Erdős–Straus itself.

## Almost all primes have an optimal first denominator

Let p=4a−3, a≤X. A first-denominator failure requires p prime and every prime divisor of a congruent to 1 mod3. Ignore the restrictions at 2 and 3. For sieving primes ℓ≥5, remove a≡3·4^(-1) modℓ, since p must be prime (apart from p itself small), and also remove a≡0 when ℓ≡2 mod3. These are distinct residues. Let ρ(ℓ)=1+1[ℓ≡2 mod3], extended multiplicatively to squarefree moduli. CRT gives the intersection count Xρ(d)/d+O(ρ(d)). The dimension is 3/2, and the Euler product ∏_(5≤ℓ<z)(1−ρ(ℓ)/ℓ)^(-1) ≍ (log z)^(3/2) by Mertens' theorem in the two reduced classes mod3.

For clarity a direct application of the classical Selberg upper bound is enough. Use [Friedlander–Iwaniec, Selberg's sieve of irregular density, equations (1.6)–(1.8)](https://arxiv.org/abs/2206.03479): the bound for the sifted count is X/J+Σ_(d≤L²) τ_3(d)|r_d|, where J=Σ_(d≤L,d|P(z)) h(d), h(ℓ)=g(ℓ)/(1−g(ℓ)), g(ℓ)=ρ(ℓ)/ℓ. Realize the congruence sieve as the sequence of products a(4a−3) on the inert primes and only 4a−3 on split primes, equivalently as named bad-residue events with the same CRT intersection counts. For the product of (1+h) factors over the sieving primes, sample each prime independently with probability g(ℓ). Its random product d has E log d=Σ g(ℓ) logℓ≤2 log z+O(1), so choosing L=X^(1/10), z=L^(1/8), Markov gives Pr(d≤L)≥1/2 for large X. Thus J≫(log z)^(3/2)≫(log X)^(3/2). The error sum over squarefree d≤L² is bounded by Σ6^ω(d)≤Σ d^(log_2 6)=O(X^((1+log_2 6)/5))=o(X/(log X)^(3/2)). The exceptional primes p≤z add at most z.

Consequently the number of odd primes p≤Y failing at their smallest permissible first denominator is O(Y/(log Y)^(3/2)); in particular the exceptional relative prime density is O((log Y)^(-1/2)). This is a deduction from classical sieve bounds, not a new general Erdős–Straus solution. The sparse exceptional primes remain uneliminated; no claim of infinitely many exceptions is made. The input source's speculative 50/50 split cannot account for this density-one first-denominator result.

Three historical lenses:
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates keeping the full physical divisor, not just the field splitting label.
- [Reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) isolates the exact reciprocal-to-product rewrite.
- [Colored CRT reservoir](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54519-L54523) separates named local obstructions from the aggregate sieve count.
The peer's [split/inert norm collision blindness](https://github.com/eliottcassidy2000/each-problem/commit/132e5d27f8326a46adec67f4df4723b7079ed5e3) likewise shows that a coarse local-type observer loses actual fiber information.
