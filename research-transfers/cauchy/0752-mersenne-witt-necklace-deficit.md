# Transfer 752 — Mersenne Witt coordinates: positivity, parity and least-prime deficit

Source [Opus S90at](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). The archive correctly identifies Mersenne ghosts as [2]−[1], but contradicts its own numerical rejection of the claim that necklace counts are Teichmuller coordinates. Here are exact comparisons between the two integer registers.

Define a_n by 2^n−1=sum_{d|n} d a_d^(n/d), and N_n=(1/n)sum_{d|n} mu(n/d)2^d, the primitive binary necklace count. The big Witt Euler-product coordinate identity is
product_{n>=1}(1−a_n t^n)^(-1)=(1−t)/(1−2t).
This gives integrality directly: for any integer series with constant 1, construct its factors successively by taking the next coefficient of the residual and canceling it by (1−a_n t^n). Logarithmic derivative gives exactly the stated ghosts. In contrast, the Euler product with exponent N_n gives 1/(1−2t); these are distinct coordinate systems.

## Theorem

* Every a_n is positive; for n>=2, 2^n/(2n)<=a_n<2^n/n.
* a_n is odd iff n is a power of 2. For odd n>1, a_n≡−2n mod8, so v2(a_n)=1.
* For n>=2, a_n=N_n exactly at primes and at n=4; at every other composite a_n<N_n. At n=1 the values are 1 and 2.
* Uniformly as n grows, a_n=(2^n/n)(1−1_(2|n)·2/n+O(n^(-2))). More sharply for composite n with fixed least prime divisor p, the relative deficit 1−n a_n/2^n equals (p/n)^(p−1)(1+O_p(1/n)). At prime n it instead equals 2/2^n.

Proof of positivity and bounds: a_1=1, and
n a_n=2^n−2−sum_{1<d<n,d|n} d a_d^(n/d).
Assume the claim at preceding indices. Put q=n/d. After division by 2^n, each summand is at most (q/n)^(q−1). For n>=12 their sum is bounded by 2/n+9/n²+64/n³+1/8<0.4 using q=2,3,4 individually and the geometric sum for q>=5 (q<=n/2). Together with 2/2^n this is <1/2, proving the lower and upper bounds inductively. The exact initial values through 11 are (1,1,2,3,6,8,18,27,54,84,186), verifying the start.

For parity reduce the Euler product modulo two: the right side is 1−t. In F_2[[t]], product_{j>=0}(1+t^(2^j))=1/(1−t) by binary expansion, so its inverse is 1−t. Unique sequential factorization forces a_n=1 mod2 exactly at powers of two. For odd n>1 the proper d>1 are odd, hence even a_d and odd exponent >=3 annihilate each proper summand mod8. Thus n a_n≡2^n−2≡−2 mod8, giving a_n≡−2n mod8 since odd n²≡1 mod8.

For the necklace comparison, the lower bound gives a_d²>=2^d/d>=N_d for d>=4 since 2^d>=4d; for equality at d=4 the actual value a_4=3 gives strict inequality. At d=3, a_3²=4>N_3=2; at d=2, a_2=1=N_2. Therefore for any proper divisor d>1, a_d^(n/d)>=N_d, and strictly if d>=3. Compare the recurrences for n a_n and n N_n, which differ only in those summands. Primes have an empty proper divisor sum; n=4 has only d=2. Every other composite has a proper divisor >=3, proving strictness.

For the asymptotic, the sum over q>=3 is O(n^(-2)): bound each summand by (q²/n²)2^(−(q−3)) and sum. The leading q=2 term if present is (2/n)(1+O(1/n)) from applying the already established O(1/n) relative deficit to a_(n/2). For fixed least prime factor p, q=p yields (p/n)^(p−1)(1+O_p(1/n)); q>=p+1 contribute O_p(n^(-p)) by the same geometric estimate with q^p/n^p. The constant term 2/2^n is negligible for fixed p. This establishes the sharper factor-specific asymptotic, but not an efficient factorization algorithm.

## Replay
Computed both recurrences exactly with BigInt for 1<=n<=512, checking integrality, positivity, lower bound (n>=2), parity, odd-index mod8 and the exact necklace equality classification. All 512 indices passed. Proof does not depend on finite calculation except the explicitly supplied eleven easy starting values.

Three archive lenses: [primitive-necklace Euler product](https://github.com/eliottcassidy2000/math/blob/8489cdea5934e259b9b0eebd9bb30db849a1e101/research/a000568-connected-root-clusters-primitive-necklace-euler-product.md), [Bernoulli onset](https://github.com/eliottcassidy2000/math/commit/10dfe17cd0ccd0b2389c487e518d2149cc476645), [Newton trace ladder](https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c). Gauss's [Cayley prime wall](https://github.com/eliottcassidy2000/each-problem/commit/50fdc1d447ab22bc2d326ba7bf454cdffe81a296) also detects the least prime divisor, but by exact divisibility at a first coefficient rather than the real size of a relative Witt deficit. The original trace agreement is only within the Mersenne window; no claim on Artin's primitive-root conjecture or forbidden tournament counts follows.
