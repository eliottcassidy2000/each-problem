# S293: exact saturation of uniform-context ideals under neutral padding

Cauchy chronological session 177. Frozen [S293 exact module ideal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/control/MODULE_IDEAL.md) proves g(C)=gcd_k (k−1)!F_k(C) over all uniform physical contexts. [Neutral cycle-opening](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session293_cycle_returns_20261113/opening/PROOF.md) warns that H-neutral sites need not be context-neutral. We give a universal exact saturation bound and an infinite literal family that attains it at arbitrarily many steps.

## Theorem: neutral padding can only increase the ideal, then stabilizes
Let Q(t)=Σ_k F_k binom(t,k) be the labeled-slot polynomial of a nonempty tournament C, β=ord_0 Q≥1, h=Q(1)=H(C). Let C_s be its ordinal sum with s singleton vertices in any fixed ordinal positions around its SCCs (Q_s=t^s Q). The ideal g_s=g(C_s) has g_s|g_(s+1)|h, and for each prime p|h with a=v_p(h), its p-adic valuation is constant for every s≥max(0,a−β). Thus the full ideal stabilizes by max_{p|h} max(0,a−β). A neutral operation preserves H but may increase the uniform-context arithmetic obstruction for many consecutive steps.

Proof: multiplication of a Newton term by t gives
t binom(t,k)=k binom(t,k)+(k+1)binom(t,k+1),
hence F'_k=k F_k+k F_(k−1), so
D'_k=k D_k+k(k−1)D_(k−1),   D_k=(k−1)!F_k.
Take D_0=0. Every D'_k is an integer combination, proving divisibility, and D'_1=H. Fix p^a as above. Because the slot polynomial is integral in ordinary power basis by the odd-cycle packing formula, Q(t) divisible by t^β. For s≥max(0,a−β), every sample Q_s(j) with p|j vanishes modulo p^a. For p∤j the sample depends periodically on s with period φ(p^a), since j is a unit. Thus the entire finite-difference sequence modulo p^a is periodic in s beyond the threshold, and so is gcd of its scaled differences with p^a. To determine this gcd only finitely many differences are needed, because (k−1)! is eventually divisible by p^a. The valuation is also nondecreasing by the preceding divisibility law and bounded by a. A periodic monotone integer sequence is constant. This proves the bound.

This is also a constructive terminal valuation formula: use samples Q(j) on integers j not divisible by p and sample0 on multiples of p, truncate where (k−1)! is divisible by p^a, and take scaled finite differences. Choose any period multiple s≥threshold to realize exactly those samples. No approximate numerical limit is required.

## Sharp infinite ramp
Take the literal strong order7 core C with outgoing rows
(98,8,107,65,47,10,50).
Direct path-cover enumeration gives H=45 and
Q(t)=t^7+14t^5+26t³+4t.
Its binomial-basis coefficients F_1,…,F_7 are (45,702,4062,11760,18480,15120,5040). In particular β=1.

Form the ordinal product of r copies of C, followed by s singleton vertices; Q_{r,s}(t)=t^s Q(t)^r, H=45^r, β=r. Then the EXACT ideal is
g(C^r→TT_s)=3^[r+min(s,r)].

To prove the 3-primary statement, if 3|t then v3(Q(t))=v3(t), since Q(t)/t≡1 mod3. If 3∤t then t² mod9 is1,4,7; the polynomial x³+14x²+26x+4 vanishes modulo9 at all three values, so v3(Q(t))≥2. Thus every integer sample of Q_{r,s} is divisible by 3^min(r+s,2r), hence so is every finite difference and scaled difference. At t1 the valuation is2r; at t3 it is r+s. The first three scaled differences have (k−1)! units at3, so if all three had greater valuation, Q_{r,s}(3)=Σ_(k≤3) F_k binom(3,k) would too, a contradiction. These two samples prove exactness for every r,s.

For p=5, Q(2)=792 is a unit mod5, so t^s Q(t)^r evaluated at t2 is a unit. Were the ideal divisible by5, the first two differences would vanish mod5, contradicting this sample. No other prime can divide H=45^r. Hence the full gcd formula follows.

As a consequence s=0,…,r adds precisely one 3-adic digit each step, saturating exactly at r=max(v3(H)−β). The universal stabilization bound is sharp at unbounded delays. The H-neutral chain alters the exact arithmetic obstruction in ALL future uniform contexts even though its current H remains 45^r. It cannot be used as a free interface-preserving repair.

## Exact controls
The literal core profile was independently obtained by subset endpoint counting then slot convolution. Direct finite differences at r=1,…,12 and all 0≤s≤r give the displayed ramp (e.g. r4 valuations4,5,6,7,8). 1,846 labeled/sampled boards through order8 were also checked under five singleton additions; all ideals divide the next and remain divisors of H. Three order7 examples strictly gain from3 to9. No minimality of the core order is claimed. The all-r proof, not these controls, establishes the sharp delay.

## Bridges
S281 unit-context preparation, S290 exact two-unit repair invoice and S292 shared arithmetic clocks distinguish current H from future ownership. Hardy's [ordinal-power ideal law](https://github.com/eliottcassidy2000/each-problem/commit/a9e75d49ec0fda4708501df0486080c4a3539953) gives the unpadded multiplicative behavior; our theorem calculates the previously separate neutral-slot clock. Shannon's newly derived marked-root valuation budget is the complementary mechanism for breaking an obstruction rather than growing it. This is a context-ideal result, not an attainable-positive-semigroup or Chan–Pak proof.
