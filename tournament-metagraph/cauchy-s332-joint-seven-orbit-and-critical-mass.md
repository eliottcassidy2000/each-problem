# S332: full joint 7-adic orbit and exact critical scalar mass

Source [S332 commuting diamond](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/COMMUTING_DIAMOND.md) gives actual strong ready states x_m=D^m x_0 where D=[[39,−8],[11,−2]], x_0=(3,1), and proves full scalar H-residue coverage at every 7-power. Here classify the lost joint register and the exceptional scalar mass. All claims concern the literal repeated diamond, not all ready states or all absolute targets.

## Exact joint coverage
The archived finite calculation gives period48 on all nonzero pairs mod7 and D^48=I+7B_tilde with B_tilde mod7 = B=[[3,5],[1,5]], invertible (det=3 mod7). For all k≥1, the joint orbit modulo 7^k has EXACT period 48·7^(k−1). Indeed D^(48·7^r)=I+7^(r+1)B mod7^(r+2) by binomial lifting. For any multiple 48t with t≠0, its first change on a primitive vector occurs at 7-adic valuation 1+v7(t) because B is invertible. Reduction to mod7 fixes the 48 factor, proving the exact period. There are 48·7^(2k−2) primitive pairs, so the orbit occupies precisely 7^(−(k−1)) of them.

A target primitive pair has an exact constructive test: select its unique base index m0 mod48, then at each lift from congruence modulo 7^a to modulo 7^(a+1), choose the increment c·48·7^(a−1). The desired two-component residual divided by 7^a must be c·B x_(m0) mod7. This is a one-dimensional line of seven candidates, so c is either uniquely determined or impossible. It proves membership and produces the unique index modulo the exact period. This is a joint obstruction invisible to all scalar residue coverage.

## Scalar multiplicity on a full period
Fix scalar residue h modulo 7^k. For every k≥1, if h≡0 mod7 its number of occurrences in one full period is exactly 6. If h≠0 mod7, six base phases always contribute one each, and a single critical base phase accounts for all extra mass.

To prove this, for each v=x_(m0) mod7 consider the phase H(t)=(D^(48t) x_(m0))_1. Its first-digit derivative divided by 7 is (Bv)_1=3H+5e. For H=0 all six admissible nonzero e have nonzero derivative. For H≠0 there are seven e, exactly one yielding derivative zero, namely e=−3H/5. At each regular phase H(t) is a bijective digit lift of its compatible residues (same step argument as source S332); thus exactly one lift per phase.

The six critical indices m0 are 0,8,16,24,32,40; their first coordinates modulo49 are 3,44,41,46,5,8 respectively. At modulus49 each of those six residues has 13 occurrences, and every other residue exactly six. This follows since the critical phase has H(t)≡H(0) mod49 for all t, contributing all seven lifts. Check: 49·6+6·7=336=48·7.

### Exact critical branch normal form at every depth

For a critical phase fix the integer lift v=x_(m0) and define the analytic 7-adic function
```
g(t)=[((I+7B_tilde)^t v)_1−v_1]/49,   t∈Z_7.
```
Its convergent binomial expansion is
```
g(t)=t(B_tilde v)_1/7 + binom(t,2)(B_tilde² v)_1
       + Σ_{j≥3} 7^(j−2) binom(t,j)(B_tilde^j v)_1.
```
All terms are integral power-series functions of t, with higher terms divisible by 7 coefficientwise: for j≥3, j−2−v7(j!)≥1 and tends to infinity. Thus g is a restricted analytic power series over Z_7. The quadratic coefficient mod7 is c=(B²v)_1/2=−3v_1/2, a unit, because B has trace1 and determinant3 and (Bv)_1=0. Consequently g' has exactly one zero t* in Z_7 by ordinary Hensel lifting of its mod7 simple linear root (derivative g'' mod7=2c is a unit). Taylor expansion around t* gives
```
g(t)=g(t*)+(t−t*)² U(t), U(t)≡c mod7,
```
where U remains integral analytic by division of the power series. Choose the integer representative c in {1,...,6}. The square root sqrt(U(t)/c)≡1 mod7 exists as an integral analytic function by the convergent binomial expansion. The new variable s=(t−t*)sqrt(U(t)/c) has derivative 1 mod7 everywhere and reduces to t−t* mod7, so it is a bijection on every residue quotient by Hensel lifting. Hence the branch is **exactly a translated unit multiple of squares**, not a uniform lift.

Put H*=v_1+49g(t*) in Z_7. For k≥2, if h≡v_1 mod49, the exact additional multiplicity from that phase is
```
7 · #{s mod 7^(k−2): s² ≡ (h−H*)/(49c) mod 7^(k−2)}.
```
Otherwise it is zero. The factor 7 comes from counting t mod7^(k−1) in the full period while the square constraint is modulo 7^(k−2). For k=2 the square modulus is 1 and this recovers seven extra occurrences. For general modulus 7^a the number of square roots is 7^floor(a/2) at zero; for nonzero valuation 2u<a with a unit square quotient it is 2·7^u; for odd valuation or a nonsquare unit it is zero. The zero and nonzero cases follow by writing s=7^u y and Hensel-lifting the two nonzero square roots mod7. This classifies the scalar mass as six uniform tracks plus one possible quadratic branch, with the center and unit determined by the original actual phase.

Three archive roots: S332 exact zero-phase Hensel digit, S327 common-clock unit orbit (group coverage versus actual phase), S328 missing-prime phase repair. Lagrange's sharp inverse-duration shape dictionary and Shannon's marked higher-moment separation likewise expose joint constraints invisible to a scalar. This theorem still concerns only one exponentially growing count ray; it neither fills absolute targets nor resolves Chan–Pak.

Finite literal recurrence controls through 7⁴: [{"k":1,"len":48,"joint":48,"hist":{"6":1,"7":6}},{"k":2,"len":336,"joint":336,"hist":{"6":43,"13":6}},{"k":3,"len":2352,"joint":2352,"hist":{"6":319,"13":6,"20":18}},{"k":4,"len":16464,"joint":16464,"hist":{"6":2269,"20":126,"55":6}}]. All joint periods agree; scalar histograms show the extra quadratic masses.
