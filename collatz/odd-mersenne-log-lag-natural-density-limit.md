# Logarithmically growing odd-Mersenne clock lag has the exact ascent-bank natural-density limit
2026-12-28 · extension of [bounded-lag equivalence](https://github.com/eliottcassidy2000/each-problem/commit/e3accc25c14ce00f294bd7d1f42c0b795877423c) and [the all-initial-ascent Haar bound](https://github.com/eliottcassidy2000/each-problem/commit/284898ec48f0faea4249c37e93c7865ed301437b).

Let e run over positive odd integers, M_e=2^e−1, P_e=(3^e−1)/2. Let μ be the Haar mass, among odd exponent addresses, of the entire initial-ascent fixed-word contracting bank established earlier. It has the rigorous bound μ<0.47652 and finite lower count μ≥73401/177147.

**Theorem.** Put H(e)=floor(log_3 e). The relative *natural density* of odd exponents for which some positive odd x<M_e hits P_e within at most e+H(e) accelerated odd steps exists and is exactly μ. Thus more than 52.348% of odd exponents (in relative natural density) admit **no** such original-height cooled-endpoint rival even with logarithmically growing extra time. This is not a statement about meetings elsewhere, unbounded faster lag, or general Collatz convergence.

More generally the same conclusion holds for every nondecreasing integer H(e)→∞ with H(e)≤c log e+O(1) for a fixed c<1/log(57/20) (natural logarithms).

## 1. Uniform physical validity
The proof of bounded-lag equivalence supplied explicit sufficient size conditions for a given H:
e>3B, 2^e>3^H(2^(B+1)+1), and (3/2)^H 2^(−e)+1/(2·3^e)<1/8,
where B=ceil(2+H log_2(3/2)). All hold for sufficiently large e uniformly whenever H=O(log e). Thus every desired cooled-endpoint rival yields an initial-ascent contracting word with relative length h≤H(e), and conversely every actual such initial-ascent undercut reaches the endpoint by that clock.

Conversely every passing cylinder in the **formal** first-passage bank of relative length h≤H(e) is physically valid at sufficiently large e. Indeed A<h log_2(3/2), and the negative-shadow injection bounds the checkpoint r by O(A), hence r<e. The exact leading slope is λ=2^(h+A)/3^h≥(2/3)^h, with λ≤1−3^(−h) because it is strictly contracting. The positive subtraction in the seed formula is at most 2^(A+1). Therefore
x≥(2/3)^h 2^e−2^(A+1)>0
and x<2^e−1 for large e uniformly across h=O(log e). The passing congruence ensures all intermediate inverse divisions are integral, and positivity of the final seed guarantees positivity of every prior inverse state. Thus physical existence and membership in the bank truncated at H(e) agree beyond a finite initial range.

## 2. Uniform counting of the residue cylinders
Each first-passage word of relative length h supplies at most one odd exponent cylinder modulo 2·3^(h−1). The negative-prefix injection gives at most 2^a possible prefixes of excess a, including the empty prefix at cost0. The suffix compositions of excess at most A−a number binom(h+A−a,A−a). As proved in the Haar bound, their sum over a is less than
4 binom(h+A,A) ≤ 4(57/20)^h,
using A≤h log_2(3/2) and the same elementary rational entropy bound. Hence the total number of cylinders supplied through H is O((57/20)^H). This counts all proposed cylinders, so an upper bound for the deduplicated register as well.

Cylinders with incompatible residues are disjoint; compatible cylinders of these nested moduli are contained in one another. Retain only inclusion-maximal cylinders to obtain a disjoint union with exactly the same mass μ_H and at most O((57/20)^H) members. For odd e≤X, one such cylinder's actual count differs from its Haar share times the total odd count by at most one; therefore the discrepancy on their union is O((57/20)^H).

For a fixed G, eventually H(e)≥G, so the lower limit of the desired relative density is at least μ_G. Letting G→∞ gives lower limit ≥μ. Conversely, among e≤X all the relevant words lie in the bank truncated at H(X), giving upper count at most μ times the number of odd e≤X, plus O((57/20)^(H(X))) and a fixed initial error. If H(X)=floor(log_3 X), this error is O(X^(log_3(57/20)))=o(X) because 57/20<3. More generally H(X)≤c log X+O(1) with c log(57/20)<1 suffices. Thus upper limit≤μ, proving the claimed exact natural-density limit.

The distinction matters: the unbounded direct/ascent word union was only controlled in Haar measure, not automatically in natural density. The polynomial-in-X address discrepancy is the additional rigorous ingredient that permits this particular unbounded, but slowly growing, physical time window. It leaves longer lag and other meeting sites open and does not prove ordinary Collatz.
