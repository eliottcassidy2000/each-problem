# Catalan carry fence for three-return squares and exact neutral anchor ledger

**Proved:** the two outstanding short-gap slices c=0,1 of the three-return apex family have square-root, rather than linear, gap windows; the marked neutral-block transfer has an exact rank and a full pair ledger. Partial classification only, not the full Chan–Pak or Collatz conjecture.

## 1. Carry sharpening of the divisor selector

From [the preceding three-return theorem](https://github.com/eliottcassidy2000/each-problem/commit/581a29ce9d77bb059384409d4267dee99c797666), write a even≥4. In the c=0 residual slice put k=b−a≥3 and L=3; in c=1 put k=b−a≥4 even and L=5. A square upper neighbor would require

y²−1=L(2^(a+1)−1)2^k.

[Euler's divisor selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798504510671919) gives consecutive coprime factors (y−1)/2,(y+1)/2. Write t=k−2≥1, z=2^t and M=L(2^(a+1)−1). The odd one is d and the even one z e, so

**z e²+ε e=M,  ε∈{−1,+1}, e positive odd.**

Here d=ze+ε, and M=de; all these implications are reversible. The previous divisor bound priced t linearly in a. We prove a stricter, unconditional fence:

* L=3: t²<4(a+1).
* L=5: t²<5(a+1).

### Proof

The small t≤4 already satisfy both bounds. Assume t≥5. Since M<2L·2^a, the equation gives (z−1)e²≤M and hence

e<sqrt(4L)·2^((a−t)/2) ≤ sqrt(20)·2^((a−t)/2).

First t≤a. Otherwise z≥2^(a+1); e≥3 gives M≥9z−3>2L·2^a. For e=1 the numbers M±1 have 2-adic valuation at most 2 and are strictly greater than 4 (a≥4), hence cannot be z. Also e≠L: substituting gives L z=2^(a+1)−1−ε; for ε=−1 this is a power of two, for ε=+1 its valuation is one, both incompatible with t≥5.

Let q=floor((a+1)/t)≥1. Reducing modulo z gives e≡−ε L mod z, so e≥z−L because e=L has been discarded and z>L. If q=1 then a+1<2t and the upper bound gives e<5·2^((t−1)/2)<2^t−5 for every t≥5. Contradiction. Thus q≥2.

Now retain all q low dyadic blocks instead of only the first. Set E=−ε e. Its equation implies

E≡L+z E² (mod 2^(a+1)).

The map E→L+zE² is a strict 2-adic contraction: the difference is divisible by z times the input difference. Its unique residue solution modulo z^q is the first q terms of the Catalan series

R=Σ_{j=0}^{q−1} C_j L^(j+1) z^j,  C_j=(1/(j+1)) binom(2j,j).

Indeed the formal solution of E=L+zE² has exactly these coefficients, and agrees modulo z^q by repeated contraction. This is a literal carry equation, not an appeal to a probabilistic model.

Take K=4 for L=3 and K=5 for L=5. If t≥Kq, then C_j L^(j+1)≤L(4L)^j≤2^(Kq−2)≤z/4 for every j<q. Therefore R<z^q/2 by geometric summation. Consequently every positive e≡±R mod z^q has e≥R. But q≥2 gives

R≥L² z^(q−1) ≥ 9 z^(q/2),

while a+1<(q+1)t gives e<sqrt(20) z^(q/2). Contradiction. Thus t<Kq≤K(a+1)/t, proving t²<K(a+1).

This improves b≤2a+4 to **b−a<2+2√(a+1)** for c=0 and **b−a<2+√(5(a+1))** for c=1. It is not a bound on a. Both residual families now have only O(√a) possible b per a. At most O(N^(3/2)) pairs through total spine length N, instead of O(N²). The a=1,b,c≥2 slice is separate.

Finite exact check: for L=3,5, even a=4..300, all 1≤t≤a+2, 45,892 integer square-root tests yield no hits, but no claim of absence outside that finite range.

## 2. S23's marked determinant question: exact neutral free-block ledger

The [centered forest coefficient theorem](https://github.com/eliottcassidy2000/each-problem/commit/c5150a67a9474228e24360bbd2a0f0123282b78b) and [nilpotent pointed resolvent](https://github.com/eliottcassidy2000/each-problem/commit/8ec074d66af24979bdc9bf7155fa424ed5cd631b) resolve [S23's](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82) unresolved general even-r theorem, rather than the failed unmarked cofactor ansatz. There is also a concrete closed pair ledger when the k free vertices have neutral reciprocal weights r in both directions and the two anchor tails have arbitrary skew deviations x_i=s_ai, y_i=s_bi. Neither anchor's mutual arc matters. Denote by M(x,y) the alternating subset convolution with those k free vertices. Then

k=0: M=1.

k odd: **M=(k−1)! r^(k−1) Σ_i (x_i+y_i).**

k≥2 even: **M=k!r^k+(k−2)!r^(k−2)[(Σ_i x_i)(Σ_i y_i)−Σ_i x_i y_i].**

Proof. The only available nonzero selected skew edges run from one of the two anchors to a free site. Each anchor must be an endpoint of its selected path, so at most one selected edge incident to it. The two anchors must have distinct components, so the site selected by both cannot coincide. With 0,1,2 skew edges, the count of free components is respectively k,k−1,k−2. Only even counts survive. The anchor orientation factor in each nonzero coefficient gives positive sign in the x,y variables of this convention: the left anchor reversal contributes −x_i, canceled by its subset sign −1, and the right contributes y_j. All free components are isolated, so the coefficient is exactly q!r^q. This proves the displayed formulas.

The even-k bilinear part after removing the constant is the matrix J−I, rank k over Q (and over F_p unless p divides k−1, provided the scalar in front is nonzero). Its eigenvalues are k−1 on the sum direction and −1 on the zero-sum hyperplane. Thus testing only the total tail scores loses k−1 directions; the residual on a pair of equal-score tails is precisely negative dot product. For odd k, only the scalar sum survives. Over characteristic p the actual factorial coefficient may vanish, a separate cutoff from the J−I rank loss.

This explicitly realizes two very different observer modes: the aggregate at odd depth, full pairwise covariance at even depth. The neutral block is a genuinely weighted tournament model, not a Boolean regular-tournament realization. No claim that all integer port heights can be realized in this model's unweighted counterpart. Exact weighted subset DP gives 180 comparisons for k=0..8, r∈{−2,−1,0,1,2}, arbitrary integer skew anchor contacts.

## 3. Archive lenses

* [S23 polynomial coefficient experiments](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82): the recorded n=5 coefficient 2Σ(s_ai+s_bi) is the first nonconstant odd-k case of the neutral ledger, and the failed ordinary cofactor is replaced by a squarefree marked calculation.
* [Fermat-spine independent orientation twists](https://github.com/eliottcassidy2000/math/commit/55a9cd9709719fc5124917338cbeba0e9fc53d74): the next rung's prime acts as a directional square-class test even when composite. The present square-neighbor problem similarly profits from a directional dyadic test rather than an unmarked square-class label; this is not a proof of a Fermat-prime cutoff.
* [One-eighth wedge and cubic Collatz coordinate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/THE-EIGHTH-WEDGE-AND-THE-CUBIC-COLLATZ-COORDINATE.md): one central cell loses the sign without the modulus. Our mod-z test also loses high bits; retaining q blocks and using the Catalan expansion makes the size contradiction possible. No assertion that the carry equation is dynamically conjugate to Collatz.
