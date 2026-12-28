# S26: exact signed Hamilton gcd and Mersenne nonvanishing

Source [kind-pasteur S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) asks whether the signed evaluation vanishing at n=5 generalizes. We obtain the exact universal dyadic divisibility at every odd order, and universal NONvanishing at Mersenne orders. This concerns signed path counts, not attainable ordinary Hamilton counts.

Let n=2m+1, M=m+1, s=floor(log₂M), P=2^s. Let W_T(x)=Σ_π ∏(x+A_uv−1/2), and S_T=2^(n−1)W_T(0), the integer signed permutation sum. Let c_(2d) be the weighted disjoint odd-cycle packing coefficient of deficit 2d, including c₀=1. The [central factorial padding theorem](https://github.com/eliottcassidy2000/each-problem/commit/348658b12c7adc697ae713135c9b1d1a6092cf73) and [tangent EGF](https://github.com/eliottcassidy2000/each-problem/commit/4a90149a72688a2c0d66f31b23b25ade5cb811d8) give W_T(0)=Σ_(d=0)^m c_(2d)V_(2(M−d)−1)(0).

## Exact tangent valuation without a Bernoulli denominator theorem

From 2tanh(t/2)=4coth(t)−2coth(t/2) and the Bernoulli generating function we have
V_(2k−1)(0)=2(2^(2k)−1)B_(2k)/k.
The elementary fact v₂(B_(2k))=−1 follows by induction in the localization Z_(2): B₁=−1/2, B₀=1, all odd higher B vanish; multiply Σ_(j=0)^(2k) binom(2k+1,j)B_j=0 by2. Every earlier 2B_even is odd by induction; the intermediate even binomial coefficients sum to 0 mod2 (the sum over all even indices is 2^(2k), and both excluded end coefficients are odd). The remaining coefficient of 2B_(2k) is odd and the right side odd. Induction proves it is a 2-adic unit. Therefore
v₂(V_(2k−1)(0))=−v₂(k), and 2^v₂(k) V_(2k−1)(0) ≡1 mod2.

## Exact first two bit reads
If M=P, the transitive term is uniquely of minimum valuation −s; every other c_(2d) is even and its k=M−d<P has v₂(k)≤s−1. Therefore **v₂(W_T(0))=−s for every tournament**, with no vanishing, at every order n=2^(s+1)−1. This explains n=3,7 and extends to 15,31,... . Equivalently v₂(S_T)=2m−s.

If P<M<2P, every W_T(0) belongs to 2^(1−s) Z_(2), and the first bit after this normalization is exactly
2^(s−1) W_T(0) ≡ [M=3P/2] + t_(2(M−P)+1) (mod 2).
Here t_l counts actual directed simple l-cycles. The only possible term with k=P contributes c_(2(M−P))/2 modulo2, which counts exactly the single-cycle packings (higher pack multiplicity contributes a further factor2). The transitive term contributes iff v₂(M)=s−1, equivalent to M=3P/2. All others vanish at this bit because their weight is even and v₂(k)≤s−1. Thus odd value of the displayed bit certifies nonvanishing for every odd order, not just Mersenne orders. If the bit is zero this only gives extra divisibility, not a general vanishing conclusion.

## Full integer gcd, including odd parts

For n≥3 the exact universal gcd and the exact affine-difference gcd are powers of two:
gcd_T S_T =
  2^(2m−s)       if M=P,
  2^(2m−s+1)     otherwise;
gcd_(T,U)(S_T−S_U) =
  2^(2m−s+2)     if M=P,
  2^(2m−s+1)     otherwise.

To establish sharpness over actual boards, use the transitive board and the one-return boards obtained by reversing the arc spanning 2j strides, for j=1,...,m. Every cycle uses the return; the number of length 2h+1 cycles is binom(2j−1,2h−1) for 1≤h≤j. Hence the integer span of their signed differences from the transitive board is exactly the span of the numbers 2·2^(2m)V_(n−2h)(0) (unit triangular elimination). Conversely every actual board difference is in that span because its c_(2h) are even. The smallest 2-adic valuation of these generators uses the greatest v₂(k) for 1≤k≤M−1: s−1 when M=P and s otherwise. The generator with h=m has V_1=1 and is a pure power of2, so no odd prime divides the gcd. Adjoin the transitive evaluation to get the first gcd. This proves exact universal divisibility and exact difference lattice, not the set of all attained signed values.

### Replay
Computed integer Eulerian A_n(-1) for transitive boards through odd n=63 by recurrence, then exact gcd over the one-return triangular family. All predicted gcds and difference gcds agreed. Sample n : (v₂(gcd),v₂(diff-gcd)):
3:(1,3),5:(4,4),7:(4,6),9:(7,7),11:(9,9),13:(11,11),15:(11,13),17:(14,14),31:(26,28),63:(57,59).

Source S26 also states an average over the fixed-Hamilton-spine chart. Its formula 2^(m_free−n+2) for odd n follows because only the two permutations following the fixed spine survive integration of every independent fair free arc. Over all labelled tournaments without a fixed spine the expectation is instead zero for n>1, since every permutation uses independent mean-zero signs. Keep these two sampling spaces separate.

Three historical lenses:
- [S46 factorization and (1+x) divisibility](https://github.com/eliottcassidy2000/math/commit/6af63062d01e3c960178d0ef97a66b715703ddae): odd-order parity evaluation probes the exact surviving factor, not a root picture.
- [S20bq Burnside sign audit](https://github.com/eliottcassidy2000/math/commit/48b961402b09dd960f443e88e2e15739d3aabc90): signed dyadic cancellations must retain their actual ensemble and multiplicities.
- [S1 forbidden Hamilton value formalization](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f): exact obstruction of an ordinary Hamilton value requires separate counting; signed nonvanishing is not the forbidden H=7 assertion.
The peer's dyadic Burnside shells use cycle multiplicities of permutations; this bit test instead isolates the maximal power-of-two denominator of the signed path expansion.
