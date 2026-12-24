# Math transfer 404–406: exact fourth Mersenne bit and all-depth pack filter

Sources: [S72, marked triad discriminants](https://github.com/eliottcassidy2000/math/commit/a1e8d50acdbbc6112222e1c3e395704ef2ba6191), [S72b, Walsh energy versus deterministic detection](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7), and [S72c, named transitive-triple rank](https://github.com/eliottcassidy2000/math/commit/46d2d79a28fac879932927cd780f97c83ed832c2). These are observer analogies: keep literal incidence rather than an aggregate or a numerical association. No homology classification is used.

For n=2^a−1 let Y=Z_n(T)/2^(n−a) be the normalized signed Hamilton sum. For a≥3 put q=2^(a−2), so n=4q−1. Let c_j count directed j-cycles, and let P count unordered disjoint pairs of odd cycles whose two lengths sum to 2q+2. Then

    Y ≡ 15 + 12 c_(2q+1) + 8 (c_(q+1)+c_(3q+1)+P) (mod 16).

All four residues 3,7,11,15 occur for every a≥3. At a=2 the two possible values mod 16 are 15 (transitive) and 3 (cyclic).

## Pack transform and valuation filter

Use the existing [exact defect-polynomial transform](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994). For a pack F of r disjoint odd cycles write d=sum_C(|C|−1). Its contribution to the signed count is 2^(r+d) Z_(n−d)(T_transitive). Indeed its contribution to the forest level k is (−1)^k 2^r S(n−d,n−k); substitute k−d and note d is even. The [transitive series](https://github.com/eliottcassidy2000/each-problem/commit/36250fc71cdd43cd570ac0178eeb19211acaa64c) is 1+tanh t. For K=2^a−d, its use in the normalized sum gives the exact contribution

    2^(r+a) (2^K−1)(2B_K) / K.

By [Von Staudt–Clausen](https://dlmf.nist.gov/24.10#i), 2B_K is a 2-adic unit. For a nonempty pack, 0<d<2^a so the contribution has valuation r+a−v₂(d). Thus modulo 2^h one need retain only packs with r+a−v₂(d)<h; this is a support-of-terms statement, not a bound on the number of actual packs. It is analogous to the [aligned two-strip variance](https://github.com/eliottcassidy2000/math/commit/5a61702482e9ea211f2a84b7583764627fe5c077): first price the bulk cancellation, then keep the small surviving support. It does not transfer an analytic discrepancy estimate.

For h=4, a single cycle survives only at d=q,2q,3q; two cycles only at d=2q; three or more do not survive. At d=2q the one-cycle contribution is 4 times (2^(2q)−1)·2B_(2q), which is 12 mod 16. The other three surviving types each cost 8 times an odd unit. The baseline empty term is (2^(2^a)−1)·2B_(2^a), hence 15 mod 16.

For the two Bernoulli assertions just used, 2B_K≡1 mod 16 when K=2^b≥4. Faulhaber at 8 shows 2B_K≡(sum_{x=0}^7 x^K)/4 mod 16: the B_(K−1) term vanishes and earlier Bernoulli terms have valuation at least 9−2−1=6. The sum is 4 mod 64: explicit fourth and eighth powers give this at K=4,8, while at K≥16 all odd powers are 1 and all even powers zero mod 64.

## All four residues

On a block of t vertices, reverse the endpoint edge of the transitive board. For j odd the number of j-cycles in that block is binom(t−2,j−2), and they all share the reversed edge. Use ordinal blocks so no cycles cross. For q≥4, transitive gives 15, a single block of length q+1 gives 7, and a single block of length 2q+1 gives 3. Taking both blocks (and transitive padding) is possible since 3q+2≤4q−1. The added shorter cycle count flips the bit of weight 8; the new qualifying pairs number q/2 modulo 2 because each eligible odd cycle length on the short block and its complementary length on the large block have odd multiplicity. Since q/2 is even, the two blocks give 11. For q=2, explicit seven-site masks 8,2,12,0 in lexicographic smaller-to-larger bit order have signed sums 48,−144,176,−272, respectively, giving 3,7,11,15 after division by 16. These can be checked by singleton-initialized signed Hamilton subset DP.

The single-half-scale parity in the [third-bit result](https://github.com/eliottcassidy2000/each-problem/commit/6be9dad32c7c18d7081828669e13f8dccdf87e54) therefore refines to quarter-scale cycles and one disjoint-pair register. No claim is made that counts of individual short cycles alone recover the new bit, or that all these witnesses are strong.
