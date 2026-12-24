# Mar7 KP S26: exact lowest-bit vanishing gate at every odd order

Source [kind-pasteur Mar7 S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3), asks whether n5 odd directed-triangle count forcing zero W(0) generalizes. [Rotation320](https://github.com/eliottcassidy2000/each-problem/commit/0e376c0b3273aee192646d9f8aaa7f79830da9ac) gives the sharp denominator but not the parity of the reduced numerator on the non-Mersenne intervals. We now identify that parity by ONE cycle length, and give explicit reversals of the proposed triangle rule.

Let n=2N−1 odd, a=floor(log2 N), W_T(0) the signed Hamilton weight with arc weights +/-1/2. If N is a power of two, the earlier proof says 2^a W_T(0) is odd for every board, so vanishing impossible. If N is not a power of two, define L=2(N−2^a)+1 (odd, >=3). Then the sharp normalized signed trace satisfies the exact mod-two law
**2^(a−1) W_T(0) ≡ 1[N=3·2^(a−1)] + C_L(T) (mod2).**
In particular this single cycle parity decides whether the signed trace has the largest possible reduced denominator at its order; if the right side is odd then W(0) cannot vanish. If it is even, vanishing is not generally forced.

## Proof from the actual packing defect register

Rotation319/320 gives
2^(n−1) W_T(0)=Σ_j D_j (-1)^((n−2j−1)/2) E_(n−2j),
D0=1, D_j=Σ_{pack excess2j}2^l, and D_j divisible by 2^(2j+1) for j>=1. The latter after division has residue C_(2j+1) mod2: only SINGLE-cycle packs can contribute to the lowest bit (all multicyle packs contain at least one extra occupied site). The tangent valuation is v2(E_(2m−1))=2m−2−v2(m).

To evaluate 2^(a−1)W mod2 divide the displayed integer by2^(n−a). For j0, valuation is n−1−v2(N), so it contributes1 iff v2(N)=a−1, exactly N=3·2^(a−1) in the specified non-power-of-two interval. For j>=1, valuation bound is n−v2(N−j). Among positive integers below N, the only one of valuation a is 2^a, so exactly j*=N−2^a can contribute to the lowest bit. Its normalized residue is D_j*/2^(2j*+1) mod2, which is C_L(T) mod2 as above. All other terms are even. Signs are irrelevant modulo2. This proves the complete gate, without assuming a random tournament or a coefficient regression.

The special orders n=2^(a+1)+1 have L=3. For a>=2 the indicator term is zero, so odd C3 then FORCES nonvanishing, reversing the n5 behavior. Also C3=binom(n,3)−Σ_v binom(d_v,2); for these n, binom(n,3) is even and binom(d_v,2) mod2 is the second binary digit of d_v. Thus the exact signed-trace numerator parity on these orders equals XOR of those second score bits. This turns a path-count quantity into a literal binary score observer, not a statement that arbitrary bits determine integer W.

## Local arc flip update

For the same special L=3 orders, reversing u→v changes C3 by d_u−d_v−1 (the signed triangle-difference formula, with all scores before the flip). Consequently the gate flips exactly when the two preflip degrees have the same parity; if they differ, the gate stays fixed. More generally at arbitrary L, the change of C_L mod2 is the parity of the total number of directed simple (L−1)-edge paths from u to v or v to u in the other arcs, since cycles through the flipped edge are precisely those closed paths in the appropriate direction. This is a named local update rule; no degree-only replacement is claimed for longer L.

## Literal examples that distinguish the order thresholds

n5: N=3,a=1,L=3, so W(0)≡1+C3 mod2, compatible with the archived odd-triangle zero at that small order.
n7: N=4 power of two, 4W odd, no zeros.
n9: N=5,a=2,L=3, so 2W≡C3 mod2. Odd C3 cannot vanish; even C3 alone does not decide.
n11: N=6,L=5, so 2W≡1+C5.
n13: N=7,L=7, so 2W≡C7.
n15: N=8 power of two, 8W odd, no zeros.

Explicit directed-neighborhood bit masks at n9 with SAME C3=24:
T=[166,216,458,305,197,150,425,8,179], W=0, C5=114,C7=251;
U=[172,277,192,310,69,22,43,378,117], W=3, C5=121,C7=294.
Literal zero at n11: [968,357,585,178,103,1285,424,1078,668,250,863], C3=48, C5=427 odd, C7=2531, W=0. These are exact counterexamples to interpreting a single cycle parity as sufficient for vanishing generally. Endpoint subset DP with signed ±1 edges, divided by2^(n−1), verifies the values. One can verify all masks are tournaments by complementary pair bits. The full characterization of W(0)=0 at permissible orders is not claimed.

Roots Mar7 S26 odd-triangle vanishing, S29 sharp tangent denominator, S294 pivot flux, S280 signed defect. Peer [Euler dyadic matching contrast](https://github.com/eliottcassidy2000/each-problem/blob/9b1b9625c38a70fb90ce52dfb1db0f5333504d08/chan-pak/fermat-s6155-euler-matching-contrast-dyadic-tariff.md) and [binary cycle-space exact code](https://github.com/eliottcassidy2000/each-problem/commit/9e347ed774d340f34f0fa80a872e59ba2deda14f) similarly separate the physical integral parity bit from an aggregate amplitude. No ordinary Hamilton coverage or absolute convergence assertion.
