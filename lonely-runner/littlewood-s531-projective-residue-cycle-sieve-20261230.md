# Transfer 1735 (S531): exact projective residue sieve from cycle independent sets, k=13

Source [S531 n=14 lead atlas](https://github.com/eliottcassidy2000/math/commit/0d4b87c4d0646169d9b0a6f24a34a977fa5e02ce) proposed integrating finite-sieve residue survivors with CRT parity and scalar-gauge classes. This note gives a closed enumeration for the first two nontrivial prime bands, without scanning p^13 tuples.

Let n=14, 13 moving integer speeds v_i, and a prime p>14. A point t=a/p for a∈F_p^× is safe iff every centered residue av_i has absolute value at least ceil(p/14). If any v_i≡0 mod p, the whole denominator-p test fails. Otherwise pass to G=F_p^×/{±1}, size m=(p−1)/2. Let S be the set of *distinct inverse sign classes* of the v_i. We retain actual class occupancy, not just prime divisibility.

## Band 1: 14<p<28

The forbidden nonzero absolute residue is 1. Thus all t=a/p fail iff every sign class belongs to S. This requires m distinct classes. In particular p=17,19,23 require respectively 8,9,11 occupied classes among 13 speeds, and there is exactly one full covering support.

## Band 2: 28<p<42

Forbidden nonzero absolute residues are 1,2. Failure of the denominator-p test is exactly

`S ∪ 2S = G`.

The directed permutation x↦2x on G is a disjoint union of cycles, each of length l equal to the order of 2 in G. Its underlying cycle edges require a vertex cover: the complement T=G\S must be an independent set. The number of independent t-sets in one cycle of length l is

`J_l(0)=1; J_l(t)= (l/t) binom(l−t−1,t−1) (1≤t≤floor(l/2))`.

Proof: count independent sets with one marked selected vertex. There are l choices of the mark; let the t successive unselected gaps after marked vertices be positive, of sum l−t. Composing that sum into t positive parts gives binom(l−t−1,t−1). Divide by t possible marks. Thus the support-count polynomial for forbidden complements is the product of Σ_t J_l(t)z^t across cycles. The number of allowed covering supports of size s is the coefficient of z^(m−s). This exactly factors the "scalar quotient survivor" test into cyclic/necklace combinatorics. There is no independence assumption about speeds. The cycle structure of 2 is literal; a histogram of residue magnitudes alone would lose it.

## Exact k=13 count

For each covering support of size s the number of ordered 13-tuples of nonzero residue classes that use exactly that support is 2^13 s! S(13,s), where S(13,s) is the Stirling number of the second kind. This counts surjections to the s marked sign classes and then the independent signs. Even if actual speeds must be distinct, repetition of residues is allowed (distinct integer representatives can always be chosen). Therefore let C_p be sum of this quantity over covering supports. The full ordered residue bank that fails the denominator-p test has

`F_p = p^13 − (p−1)^13 + C_p.`

For p in the first band this uses the one full support; for the second band use the independent-set polynomial. Every formula here follows by exact counting.

| p | order-2 cycle lengths in sign group | covering supports by occupied size s (count) | C_p | F_p |
|---:|---|---|---:|---:|
| 17 | 4,4 | 8:1 | 627444579041280 | 6028422984576721 |
| 19 | 9 | 9:1 | 1068696254545920 | 22298714851131811 |
| 23 | 11 | 11:1 | 794933172633600 | 222021237226018231 |
| 29 | 14 | 7:2, 8:49, 9:196, 10:294, 11:210, 12:77, 13:14 | 775590460029665280 | 4534107750490319821 |
| 31 | 5,5,5 | 9:125, 10:375, 11:450, 12:275, 13:90 | 1018449676468224000 | 9492765973913266591 |
| 37 | 18 | 9:2, 10:81, 11:540, 12:1386, 13:1782 | 1041208570690928640 | 74028704607194025781 |
| 41 | 10,10 | 10:4, 11:100, 12:825, 13:2640 | 471348610596864000 | 254485810925610493321 |

For the first-band rows the displayed cycles are only context; the support condition there is S=G, *not* edge cover. For p=41 the two ten-cycles demand at least ten marked sign classes and allow these support counts exactly: 10:4, 11:100, 12:825, 13:2640. Conditional on p not dividing any speed, only 0.0007023641625 of uniform ordered nonzero mod-41 tuples fail this single denominator test. The exact formula is C_41/40^13. This is a strong finite witness bank but not a universal exclusion, particularly when a speed is p-divisible.

CRT now gives exact density of simultaneous failure for independently chosen ordered residue tuples modulo P=17·19·23·29·31·37·41:

`∏ F_p / p^13 ≈ 0.002041941058823573.`

If one restricts all speeds to be units modulo P, the density is

`∏ C_p / (p−1)^13 ≈ 6.565562960026373e−13.`

These are identities on the finite CRT bank. They do **not** imply corresponding probability for a bounded adversarial speed family, nor settle LRC: simultaneously divisible choices and correlations between integer magnitudes survive. Distinct, even primitive integer representatives can be arranged for many survivor words, so an upper density alone cannot prove none.

## Transferable connection

This exactly addresses the modular-sieve leads in [S531](https://github.com/eliottcassidy2000/math/commit/0d4b87c4d0646169d9b0a6f24a34a977fa5e02ce) at these first prime bands. The [signed necklace menu](https://github.com/eliottcassidy2000/each-problem/commit/1d8c9bef5a4d1a32f72616e0c1050c20234d3d44) and [diameter-wall fibers](https://github.com/eliottcassidy2000/each-problem/commit/986c65a753c6a699bf68aaa39e0542d1ed0287f7) are different necklace quotients: here 2 is an actual multiplicative permutation of sign classes. [Archive Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) supplies the independent-set recurrence; [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md) warns that occupancy and divisibility are different reads. The third band p>42 adds the 3 multiplier; it becomes a hypergraph independent-set/cover problem in the orbit graph generated by 2,3, rather than a 1D cycle. No unrestricted k=13 proof claimed.
