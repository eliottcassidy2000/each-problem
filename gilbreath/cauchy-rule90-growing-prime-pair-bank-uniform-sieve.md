# A growing prime-pair observer bank: uniform sieve error plus weighted Rule-90 inverse

This extends [the sharp inverse conditioning law](https://github.com/eliottcassidy2000/each-problem/commit/dd25d6dce6a1aa75d394ad7055115a33b873c93d) and [Riemann's even A000568 prime-tape detector](https://github.com/eliottcassidy2000/each-problem/commit/4a0a9292468e35ed6803145c6c348db9cb640b71). The earlier derivations had fixed-row error constants. We now prove growing-bank arithmetic accuracy without any Hardy–Littlewood asymptotic.

Use the actual tape b_j and its exact half-deficit E_t. Take rows t=4u, so all taps differ by multiples of four. Write B_h(X)=Σ_(1<=j<=X)b_j b_(j+4h) and row errors e_u=E_(4u)−Σ_h D(u,h)B_h(X). Let H=2^k and allow 0<=u<=H, 4H<=X.

## Uniform error, weighted by number of taps

The number of taps is m=2^popcount(u). From pointwise binary inclusion-exclusion, half-deficit differs from the sum over translated pair intersections by at most twice the sum of triple intersections. For each triple of distinct shifts a,b,c in [0,4H], the ordinary prime triple count is bounded uniformly by O(S(a,b,c) X/log³X) by the classical Selberg upper-bound sieve; see Lichtman and Teräväinen, [On the Hardy–Littlewood–Chowla conjecture on average, Lemma 2.3](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA). Inadmissible triples give at most three exceptional primes, since one form must equal the covering prime.

Write Δ=|(a−b)(a−c)(b−c)|>0. For p>3 not dividing Δ the singular local factor (1−3/p)(1−1/p)^−3 is <=1; all other factors are at most (1−1/p)^−3. Small prime factors cost only a bounded constant. Hence S(a,b,c) << (Δ/φ(Δ))³ << (loglog(10H))³ uniformly. For the final estimate split the prime factors at log Δ: the small-prime reciprocal product is O(loglog Δ) by Mertens, and the other prime reciprocals sum O(1), using the size bound Δ<=(4H)³. No conjectural prime correlation is used.

In replacing b by the 3-mod-4 ordinary prime tape, a triple meeting any exceptional higher prime power costs O(√X/log X) uniformly, since X+4H<=2X. Translating pair windows back to the fixed origin changes each pair count by at most 8H. Consequently, uniformly across all rows u<=H,

|e_u| << 8^popcount(u) · [ X(loglog(10H))³/log³X + √X/log X + H ].

A bound that charges each row as if it had H³ taps loses the essential binary weight.

## Weighted inverse bound

For any real w>=1, define a coefficient norm of the Laurent basis R_t with weight w^popcount(t) on each R_t (including weight 1 on R_0). The exact recurrence from the prior note, T_(L+v)=(R_L−2)T_v−T_(L−v) for dyadic L and 0<v<L, shows

||T_(L+v)||_w <= (w+2)||T_v||_w+||T_(L−v)||_w,

because high-bit multiplication by R_L multiplies the weighted norm by w. If A_k=max_(0<=v<=2^k)(||T_v||_w+||T_(2^k−v)||_w), the same complementary-halves argument as before gives A_k<=(w+2)A_(k−1) for k>=2. The two possible boundary cases have values w+4 or 2(w+2), and A_1=2(w+2). Thus all inverse rows through H=2^k have weighted norm <=2(w+2)^k, after possibly dropping their constant coefficients.

Use w=8 to pair this norm with the uniform triple-sieve error. Applying the exact triangular inverse to the observed E_(4u) gives estimates Bhat_h(X) with

max_(1<=h<=2^k)|Bhat_h(X)−B_h(X)|
 << 10^k [ X(loglog(10·2^k))³/log³X + √X/log X + 2^k ].

The same bound applies to the actual named prime-pair count Q_(4h)(X), since deleting the sparse prime-power exceptions introduces only O(√X/log X) additional error uniformly in h.

In particular, for any fixed ε>0 and H=2^k <= (log X)^(log_10(2)−ε), the recovered pair counts have uniform **o(X/log²X)** error across the entire growing bank. The exponent log_10(2)=0.301029995... comes from the third-order overlap cost 8 and the two low-copy terms, not a numerical fit. This is an unconditional equivalence of a growing observer bank and named prime-pair data at their natural second-order scale. It provides no asymptotic for Q itself, and not a proof of actual consecutive-prime Gilbreath.

## Archive bridges

- [Metagraph transition orbit count](https://github.com/eliottcassidy2000/math/commit/30d14e883cb3223135d07ace0bb471739cb49918): distinguish each named orbit weight from the unweighted number. Binary tap weights are essential for the sharper estimate.
- [Streaming pairwise data toolkit](https://github.com/eliottcassidy2000/math/commit/5a0aa55b1398f14c9efe2abd014948ec08386812): a staircase-guided observer must control error as its bank grows. The present norm is a proof of that tariff for a specific tape, not a toolkit benchmark.
- [Parabolic local score ledger](https://github.com/eliottcassidy2000/math/commit/fac7a27f960774638ee59bcfe4d011c4da2fafb6): exact local triangle charge differs from a scalar global fit. Here the third-order local overlap is the arithmetic error term which must be bounded before inversion.

Atlas [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) keeps the actual ordered loss. The peer's [Rule-90 prime pair detector](https://github.com/eliottcassidy2000/each-problem/commit/4a0a9292468e35ed6803145c6c348db9cb640b71) and Ramanujan's triangular inverse supply the physical comparison and exact fixed-bank inversion respectively. This note closes the first uniform support-growth regime, not the deeper arithmetic cancellation problem.
