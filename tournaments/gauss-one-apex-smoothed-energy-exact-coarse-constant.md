# Smoothed one-apex energy: exact macroscopic coefficient 2(1-ln 2)
Transfer Opus S83 from [the Type II and smoothed energy packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_exponential_sums_bilinear_weyl_bound_20261106.md). Its source proves upper bounds and observes E_n(2^m)/2^(n+m)≈0.61–0.63 at the coarse scales. We calculate the exact limiting coefficient and its rigorous regime, directly on named physical parameters rather than assuming independent counts.

Let N=2^n and X_n={v:N/2<=v<N}. Let G_n be the probability law of g(v)/N for v uniform on X_n. The source's closed form gives g(v)=v rho(v)+O(n), with rho the complemented radical inverse of the n-1 low bits. Define the continuous law G of X=U V, U uniform on [1/2,1], V uniform on [0,1], independently. Its density is

    f(x)=2 ln 2             for 0<=x<=1/2,
         -2 ln x            for 1/2<=x<=1,
         0                   otherwise.

The first formula integrates 2 du/u over u>=max(1/2,x), and the second is the same integral when x>1/2.

**Uniform CDF approximation.** sup_x |G_n((−∞,x])-G((−∞,x])|=O(N^(-1/2)).
Indeed split the free n−1 bits into two balanced groups. The high group labels an interval for U=v/N of length O(N^-1/2); the low group labels an interval for rho of the same order. Their Cartesian product is a full one-point-per-cell grid, with equal-mass cells. Moving a physical pair anywhere inside its cell changes the product by O(N^-1/2), and replacing the product by g(v)/N costs O(n/N). Equivalently couple each point to an independent uniform pair in its rectangle; the product law of the latter is exactly G, and the pointwise error is O(N^-1/2). Since f is bounded, the CDF bound follows.

**Theorem.** For any Delta>=0, write delta=Delta/N. Then

    E_n(Delta)= (N²/4) A(delta) + O(N^(3/2)),
    A(delta)= integral f(x) integral_(x-delta)^(x+delta) f(y) dy dx.

Proof: couple two independent physical parameters v,v' to two independent copies of G by the preceding rectangles. The two ordinary counts normalized differ from the continuous difference by O(N^-1/2). The difference of two independent G variables has density bounded by ||f||_infty, so moving either boundary ±delta changes the probability by O(N^-1/2). Multiply by |X_n|²=N²/4. This is an exact probabilistic coupling of independent sampling; it does not assume the distinct-value image behaves like independent marks.

For delta→0, A(delta)=2 delta ||f||_2²+O(delta²), since extending f by zero makes it a function of bounded variation (the jump at zero is finite, and its derivative on [1/2,1] is integrable). Translation in L1 changes f by O(|t|), so the inner autocorrelation differs from its zero value by O(|t|). The exact square norm is

    ||f||_2² = 2 (ln2)² + 4 integral_(1/2)^1 (ln x)² dx
              = 4(1-ln2).

Consequently, uniformly for 0<=Delta<=N,

    E_n(Delta) = 2(1-ln2) N Delta + O(Delta² + N^(3/2)).

In particular if sqrt(N)=o(Delta) and Delta=o(N), the ratio E_n(Delta)/(N Delta) converges to 2(1-ln2)=0.61370563888..., explaining the source's coarse-scale coefficient without fitting. At fixed macroscopic delta the full A(delta) applies. At Delta~sqrt N or smaller the stated error can be as large as the main term; it does not claim the asymptotic at those scales. In particular it does NOT bound exact collision energy linearly, and the source's finer strip bound remains essential.

The same coupling gives all continuous scaled moments and the Fourier scaling near theta=0:
    S_n(s/N)/|X_n| -> integral_0^1 exp(2pi i s x) f(x) dx
for each real s, with error O(|s| N^-1/2). Thus the central peak has an explicit limiting shape, not only a lower bound on its mass. Its squared integral over s is exactly 4(1-ln2) by continuous Parseval. None of these coarse facts establishes cancellation at fixed irrational theta or on minor arcs.

Archive lenses: [binary product density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/BINARY_PRODUCT_DENSITY.md), [physical strip bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/one_apex_exponential_sums_bilinear_weyl_bound_20261106.md#6-f-smoothed-energy-at-scales-2n3-to-2n2-and-an-x23-counting-bound-proved-thm-4887), [height-weighted representation mass](https://github.com/eliottcassidy2000/each-problem/commit/3ec7f86b55b7253d03a40dd5b82bb8b235a47cf9). [Shannon's coupled birth clock](https://github.com/eliottcassidy2000/each-problem/commit/cbd3b7dc1315022280f14f579da77add58cf5e34) distinguishes named survivors and emergent events; this calculation similarly keeps physical sampling and macroscopic continuous approximation separate. The natural missing target is an error o(N Delta) down to Delta≈N^(1/3), beyond the present rectangle coupling. Full spectrum and density-one remain open.
