# One-apex exact-height obstruction: central defect compiler at the bottom shell

The [independently checked all-modulus rectangular word compiler](https://github.com/eliottcassidy2000/each-problem/commit/f9c4c223430d4fa42204fdb985dd057aa0885dc3) realizes every odd-compatible residue with strong one-apex tournaments. The [independently reviewed log(2)/2 density ceiling](https://github.com/eliottcassidy2000/each-problem/commit/ee62947a5648d3735467219da01f6325a05fcbb3) shows that the exact height spectrum nevertheless omits a positive proportion. Here is a different quantitative fixed-height obstruction: an all-order second-height gap and an exact finite central-band grammar at each bounded normalized deficit.

## Setup and existing minimum

A word b_0,...,b_(s-1), b_i in {0,1}, records contact of an apex with a transitive spine in increasing order (1 means apex beats vertex). Consider an effective nontrivial word beginning with 1 and ending with 0, so its tournament is strong of order s+1. Initial 0s and terminal 1s in a general word are removable ordinal spectators. The exact inversion formula is
```
H = 1+ sum_(i<j) b_i(1-b_j) 2^(j-i-1) + #adjacent 10.
```
In particular every path count is odd. The balanced-interior minimum 1 0^a 1^b 0 is already proved in the [feedback-word audit](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/audit/AUDIT.md) and [ternary-ray width fence](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md). No novelty claim for that minimum. For s=2m>=6 its value is M_s=(2^(m-1)+1)^2, and for s=2m+1>=7 it is M_s=(2^(m-1)+1)(2^m+1). The endpoints contribute 2^(s-2); an interior bit b_i contributes 2^(i-1) if zero, 2^(s-i-2) if one, from the two outer endpoints.

## The exact second height and two minimizers

**Theorem.** For s=2m>=6 the second DISTINCT height is M_s+2^(m-2); for s=2m+1>=7 it is M_s+3*2^(m-2). The first height has multiplicity one (even s) or two (odd s) among effective words. The second has exactly two words in either parity, mirror-complements of each other. These are fixed-order labeled contact word multiplicities, not a claim about nonisomorphic tournament multiplicities.

Proof. The per-bit endpoint excess over the minimum is |2^(i-1)-2^(s-i-2)| if the more expensive choice is taken, and zero otherwise. Every additional interior weighted inversion contributes nonnegatively. The natural minimizing interior word has zeros then ones, both nonempty, hence exactly two adjacent 10s overall. Any word with at least two adjacent 10s has nonnegative adjacency excess. A word with only one adjacent 10 is 1^a0^b, a+b=s, a,b>=1. Its height is (2^a-1)(2^b-1)+2>=2^(s-1)+1, attained at either extremal a. This exceeds the claimed second height for even s>=6 and odd s>=7.

For even s the least positive endpoint penalty is 2^(m-2), attained only at the two positions immediately surrounding the central switch. For odd s the central bit ties, while the two positions surrounding it have least positive penalty 3*2^(m-2). Choosing no more than one least-penalty bit, and otherwise the minimizing choices (including the compatible center bit when odd), preserves an interior of the form 0^a1^b. Such a change is realized by shifting the central switch outward by exactly one; both options attain the second height. Any other nonminimal word either incurs a strictly greater endpoint cost, or a positive interior inversion or adjacency excess. This proves gap and multiplicities. The degenerate s=2,3 have only one effective height, s=4 has minimum 9 with three words and second 11, and s=5 has min 15 and second 17 with two words each.

Thus even fixed lengths have a missing interval immediately after the perfect square M_s, of width 2^(m-2)-1, and odd lengths have the corresponding product and larger first gap. These gaps concern fixed effective order; adjacent length ranges overlap, so we do NOT assert the missing interval is missing across all orders.

## All bounded low shells have an exact finite compiler

Fix real C>=0, and look at H<=M_s+C*2^(m-2). Take m sufficiently large depending only on C, so the one-descent words are excluded. Write the left and right interior coordinates by their distance j>=0 from the central split (even case) or central tie (odd case). The excess price in units 2^(m-2) at distance j is
```
even s: w_j=2^(j+1)-2^(-j)
odd s:  w_j=2^(j+2)-2^(-j).
```
Each distance has two independently named positions; the odd central bit has zero price. All non-minimizing choices must occur where w_j<=C. Since w_j>=2^j (for j>=0), there are at most 2(1+floor(log_2(max(1,C))))+1 potentially variable bits (the last one only in odd lengths). For each possible central word w in this fixed-width bank let Lambda(w) be the sum of the prices of the flipped positions, and let Q(w) be the weighted inversion sum plus adjacent 10 count in that actual central word. Outside that window all earlier *interior* bits are zero and all later interior bits are one, so no interior inversion involves any outside bit. The two outer adjacent 10s stay intact. The exact formula is
```
H-M_s = 2^(m-2) Lambda(w) + Q(w),
Q(w)=H(w)-1 >=0.
```
Both Lambda,Q are independent of m, with parity and window explicitly fixed. Conversely each central word extends by its forced zeros/ones to a physical effective word for all sufficiently large m. Membership in the shell is exactly Lambda+Q/2^(m-2)<=C. For each fixed C the set of accepted central words stabilizes: those with Lambda<C eventually pass, those with Lambda=C pass iff Q=0, and those with Lambda>C never pass. The limiting finite price bank has at most 8(max(1,C)+1)^2 candidates. Distinct height multiplicities also stabilize along each parity: two different affine pairs (Lambda,Q) can collide for at most one value of 2^(m-2); identical pairs always collide. The cutoff may depend on C; no uniform estimate is claimed for shells whose C grows with m. This is an exact finite compiler for the entire fixed-normalized low shell, not only the first two extrema. It isolates which order and physical bits pay the exact-height tariff.

## Replay and sources

Enumerating all 524,272 effective words for s=6..20 via x<-2x+b and H<-H+(1-b)(x_old+b_prev) matches both first distinct values and multiplicities exactly. At s=6,7,8,9 the min/second pairs are (25,27),(45,51),(81,85),(153,165). The low shell at C=8 already has 15 words/9 distinct heights for even s=12,14,16,18 and 12 words/6 heights for odd s=13,15,17 in this finite replay; stabilization follows from the proof, not these samples.

* [Feedback-word Hamilton spectrum audit](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/audit/AUDIT.md) fixes the exact adjacency bonus and prior minimum.
* [Ternary-ray birth/width fence](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md) prices the endpoint contribution but does not by that bound give this entire central defect grammar.
* [Spectrum basins and prime omissions](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/05-knowledge/results/spectrum_basins_20261020e/spectrum.md) keeps core order separate from singleton padding.
* The [rectangular modular compiler](https://github.com/eliottcassidy2000/each-problem/commit/f9c4c223430d4fa42204fdb985dd057aa0885dc3) and [reviewed height ceiling](https://github.com/eliottcassidy2000/each-problem/commit/ee62947a5648d3735467219da01f6325a05fcbb3) are the distinct modular and exact-height comparisons.

Question for next session: classify collisions of (Lambda,Q) in the finite grammar as C grows, or prove such local shell gaps persist after comparing adjacent effective orders. Neither global one-apex density 1/2 nor the unrestricted Chan–Pak conjecture is proved.
