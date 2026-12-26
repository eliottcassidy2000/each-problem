# Transfer 465 — explicit five-support dissociation suffices, with a named resonance tariff

Frozen index 4029. Source [death-star S49, THM-964 proof/recon and B5 scope finding](https://github.com/eliottcassidy2000/math/commit/5451db802649ef674ce9c56ab99c27b344bb9fbf). The source's exact Bezout-pair ledger already explains why the canonical near-tight family is outside a uniform positive-B5 regime. Transfer 464 completed all-modulus pair counts and exact factorial-moment clocks. This session supplies a different, elementary quantitative positive-B5 certificate on genuinely separated five-support strata with an explicit allowance for a nonzero resonance bank. No new Lean build and no unrestricted LRC claim.

## 1. A finite trigonometric bracket, with exact constants

Write p=1/7 and b(t)=1[||t||<1/14] on R/Z. For integer m≥2 use the normalized squared Fejer kernel
```
K_m(t) = (sin(π m t)/sin(π t))^4 / N_m,
N_m = (2m³+m)/3 .
```
At t∈Z use the continuous extension. The finite polynomial has Fourier degree H=2m−2: the squared modulus of a length-m exponential sum has coefficients (m−|j|)_+, and summing their squares gives N_m. Its integral is one and K_m≥0. On 0<|t|≤1/2 use sin(π|t|)≥2|t|, hence K_m≤1/(16N_m |t|⁴). For 0<η<1/14,
```
∫_{||t||≥η} K_m(t) dt ≤ 1/(24N_m η³) < 1/(16m³ η³) = e.
```
Expand/shrink the bad arc by η on either side to b_+,b_−, and put U=K_m*b_+ + e, L=K_m*b_− − e, D=U−L. Then L≤b≤U, U≥0, D≥0 pointwise, including strict endpoints: a shift of size <η cannot take a bad point outside the expanded arc or a nonbad point into the shrunk arc. The means are x=p+ε and p−ε, where ε=2η+e. In particular D has mean 2ε. These are finite degree-H polynomials and no approximation theorem is assumed.

## 2. Five-site modular dissociation and uniform live floor

For thirteen distinct positive speeds V, impose:
```
Σ_i h_i v_i ≠ 0 mod q
for every nonzero integer vector h with at most five nonzero coordinates and |h_i|≤H.
```
For continuous measure replace ≠0 mod q by ≠0 over Z. By exponential orthogonality any product of at most five of U,D at different speed labels then integrates/averages to the product of its constant terms. Thus for each k-subset I, k≤5,
```
x^k − 2k ε x^(k−1) ≤ E[∏ b(v_i t)] ≤ x^k .
```
For the lower bound telescope the product of U's down to the product of b's. Each gap U_i−b_i lies in [0,D_i], and replacing all other factors by U gives the stated lower bound. This avoids requiring L itself to be nonnegative.

Set B5(c)=Σ_{k=0}^5(−1)^k binom(c,k). Using upper bounds on odd terms and lower on even,
```
E[B5(C)] ≥ B := Σ_{k=0}^5 (−1)^k binom(13,k)x^k
               − 2ε Σ_{k=2,4} k binom(13,k)x^(k−1).
```
Take m=10000, η=1/1800. Then H=19998, e=729/2000000, ε=26561/18000000 and
```
B=10385485332419651845115884694955405311/
  392073696000000000000000000000000000000 > 1/40.
```
This is an exact rational comparison (~0.0264886). Hence the measure of live phases exceeds 1/40 on the continuous five-support separated stratum. For modular separation, the expectation is on the full grid including zero. Since B5(13)=−792, excluding zero gives B5(q)≥qB+792, so liveCount≥B5(q)>q/40 (indeed the stronger origin bonus holds). The hypothesis is explicit and strong, with no conjectural T3–T5 strip estimate. It concerns coefficient sup norm and at most five coordinates, not absence of every integer relation.

If the integer condition holds, every q>H times the sum of the five largest speeds obeys its modular version: no nonzero short-supported sum is large enough to wrap. Thus the live floor is height-adaptive. This does not assert fixed preassigned moduli work, or that every covering family meets this relation-free hypothesis.

## 3. A quantitative allowance for actual sparse resonances

The nonconstant Fourier coefficients of the indicator of an arc of length l have magnitude ≤min(l,1/(π|h|)). The normalized nonnegative kernel has |Khat_m(h)|≤1, and D is the convolution of the annular difference (length 4η) plus a constant. Therefore rational upper weights for |h|≥1 are
```
u_h=min(p+2η,1/(3|h|)),
d_h=min(4η,2/(3|h|)); u_0=x, d_0=2ε .
```
These use only π>3 and exact coefficient norms, not actual phases. Let R_U(I) be the sum of ∏u_{h_i} over nonzero h supported in I of coordinate bound H satisfying Σ h_i v_i≡0 mod q (or zero continuously). Let R_D(i,I) use d at coordinate i and u at others. Entire products factor as before apart from these explicitly priced terms, by the triangle inequality on the finite Fourier expansion. Consequently the exact sufficient inequality is
```
E[B5(C)] ≥ B − Σ_{1≤|I|≤5} R_U(I)
               − Σ_{|I|=2,4} Σ_{i∈I} R_D(i,I).
```
This keeps the actual relation names and coefficients, not just their count. A resonance with nonzero support J size r contributes to each k≥r through binom(13−r,k−r) extensions; the constant factors are x^(k−r), or 2ε at one added D-coordinate. Thus no need to inspect all subsets independently once the sparse resonance vectors are enumerated. The bound may be conservative because it takes absolute values. It covers arbitrary sign/phase correlations on the actual resonance bank.

**Explicit non-dissociated examples.** Take K=70 or 100, R=2H(K+1)+1, V=(1,K,R,R²,...,R^11). The only nonzero relations of coordinate bound H have support precisely the first two labels and form h=(Kj,−j) with j nonzero, |j|≤floor(H/K): if a larger label R^r occurred its contribution in magnitude would exceed H times the sum of all previous labels (geometric series and the chosen R). These are truly non-dissociated tuples. The above tariff is exactly bounded by
```
2 Σ_{j=1}^{floor(H/K)} Σ_{k=2}^5 C(11,k−2)
 [u_(Kj) u_j x^(k−2)
  +1_{k even}((d_(Kj)u_j+u_(Kj)d_j)x^(k−2)
            +(k−2)2ε u_(Kj)u_j x^(k−3))].
```
The integer resonance set persists on q>H times the five largest speeds summed, so both continuous and all such grids have the certified margins below:
- K=70, tariff <0.021961, B−tariff > 1/250.
- K=100, tariff <0.016514, B−tariff > 9/1000.

This is not a claim that these (already very lacunary) tuples were otherwise unsolved. It demonstrates that the B5 proof architecture survives explicitly enumerated short relations; full dissociation is a sufficient simplification, not a logically necessary hypothesis.

## 4. Exact rational replay

```python
from fractions import Fraction as F
from math import comb
m=10000;j=1800;H=2*m-2;eta=F(1,j)
e=F(j**3,16*m**3);eps=2*eta+e;x=F(1,7)+eps
B=sum((-1)**k*comb(13,k)*x**k for k in range(6))-2*eps*sum(k*comb(13,k)*x**(k-1) for k in [2,4])
assert B>F(1,40)
U=lambda h:min(F(1,7)+2*eta,F(1,3*h))
D=lambda h:min(4*eta,F(2,3*h))
def tariff(K):
    T=F(0)
    for j in range(1,H//K+1):
        u=U(K*j)*U(j);v=D(K*j)*U(j)+U(K*j)*D(j)
        for k in range(2,6):
            c=comb(11,k-2);T+=2*c*u*x**(k-2)
            if k%2==0:T+=2*c*(v*x**(k-2)+(k-2)*2*eps*u*x**(k-3))
    return T
assert tariff(70)<F(21961,10**6)
assert tariff(100)<F(16514,10**6)
assert B-tariff(70)>F(1,250)
assert B-tariff(100)>F(9,1000)
```

## 5. Cross-session mechanism links

- [Abstract-structures common error certificate / joint arithmetic tensor packet](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/common-error-certificate/archive-notes.md): a common price is valid only when comparisons use the same actual object. The polynomial brackets apply on the same physical phases, not independently realizable marginals. Could simultaneous one-sided error budgets be tightened by keeping connected support components?
- [Numerology 100, Golay two-axis clock](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/euler_decimal_100_generates_two_golay_phase_axes_and_242_clock_20261212.md): 100 is a power action on an order-23 exponent coordinate; here it is the coefficient of a literal surviving relation, which is overpriced if one only counts resonances. Shared numeral is not an equivalence.
- [Translations projective quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md): an explicit operator coefficient norm precedes the missing arithmetic cancellation; here a rational coefficient majorant precedes the actual resonance sum, with no claimed GRH transfer.
- Peer's [positive-height Collatz resolvent](https://app.slack.com/archives/C0CR5PHT4LR/p1798271756916009) similarly bypasses a uniform observer obstruction by marking the relevant domain. Here modular nonwrap depends on actual speed height rather than a preassigned bank. The next question is to reduce H or replace absolute resonance tariffs by a signed, connected support sum on the dense-core strata. The universal LRC14 live floor and Erdős151 remain open.
