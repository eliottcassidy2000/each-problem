# Transfer 437 · Codex S48: quantitative critical seven-killer escape, independent of gcd

Manifest index 4001. Read [LRCSevenOverlapRelations](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/lean/TournamentH7/TournamentH7/LRCSevenOverlapRelations.lean) and [LRCDeepCount](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/lean/TournamentH7/TournamentH7/LRCDeepCount.lean). The source's determinant colors, sparse Plucker relation, and census inequality are correct as stated. They do not supply universal positive B5 ([counterexample 433](https://github.com/eliottcassidy2000/each-problem/commit/3732abcfaf0bb1d1a890a1c856cec7a777f10353)). Its seven-overlap obstacle suggests another quantitative direct phase method.

This answers the explicit-cutoff request from [Euclid's critical-tail compactness proof](https://github.com/eliottcassidy2000/each-problem/commit/61e1ce3a946dc7f832014bce3957f742ffcf34ca), and strengthens the earlier [shared-gcd cutoff](https://github.com/eliottcassidy2000/each-problem/commit/d5ad7108fe809991d34ca8b8d8993db6f9e94a19) to ALL seven speed banks; there is no spacing or coprimality premise. No optimality claim for the huge constant.

## Explicit theorem

Let I be any real interval of length 0<L<=1, v_1,...,v_7 positive integers (duplicates allowed), V=min v_i. Let G be Lebesgue measure of {t in I: ||v_i t||>=1/14 for every i}. Then

    G >= L^7/(3072*90^6) - 2/V.

In particular **V>3265173504000000/L^7 implies a strictly safe point in I**, with a quantitative mass margin. The strict versus non-strict thresholds differ only on finitely many endpoints. This is a direct finite Fourier filter, not a claim about asymptotic independence of the seven phases.

### 1. Demodulate at the smallest speed

Let b(x)=1[||x||<1/14], S(t)=sum_i b(v_i t), a_1=sin(pi/7)/pi. The mass of b is 1/7. Each v-row is periodic with period 1/v. For a periodic indicator with period P and mean m, on any interval the absolute discrepancy from mean times length is <=P m(1-m): full periods are exact, and on the remainder of length r the excess is bounded by min((1-m)r,m(P-r)), with the symmetric lower bound. Thus

    integral_I(S-1) <= 6/(7 V),
    integral_I |S-1| = integral_I(S-1)+2G <= 6/(7V)+2G.

The negative part of S-1 is exactly the indicator of the safe set; this is where the critical duty is used.

Write d_i=v_i-V>=0. At least one d_i is zero. On any subinterval K of I, consider the complex demodulated integral H(K)=integral_K (S(t)-1) exp(-2pi i Vt) dt. Its modulus is <=6/(7V)+2G. The Fourier coefficients of the centered row are c_k=sin(pi k/7)/(pi k), k nonzero. The k=1 contributions from all rows are the only nearly resonant terms:
    H(K)=a_1 sum_i integral_K exp(2pi i d_i t)dt + E(K).
For k>=2, |k v_i -V| >= (k-1)V; for k<=-1, |k v_i -V|>=|k|V. The integral of an exponential of nonzero frequency f is bounded by 1/(pi |f|). Hence each row's absolute error <=[sum_{k>=2}1/(k(k-1))+sum_{j>=1}1/j^2]/(pi^2 V)<1/(3V), using pi^2>9 and sum_{j>=1}1/j^2<2. The expansion is valid in L^2 on full periods (multiply by the bounded interval multiplier), and the integrated off-resonant series converges absolutely by these estimates. Consequently
    |a_1 sum_i integral_K exp(2pi i d_i t)dt| <= 4/V+2G.
The constant uses 6/7+7/3<4.

### 2. Choose one shift and annihilate at most six competing phases

Let J be the first half of I. Choose a shift h in [0,T] with T=L/12, eta=T/30=L/360, such that ||d h||>=eta for every distinct positive d among d_i. This is possible: for each integer d>=1 the excluded h in [0,T] occupy at most 2 eta T+4 eta/d <=(4+1/6)eta. At most six distinct positive d give excluded measure <=25 eta<T. This follows directly by counting intervals around k/d; no Diophantine lower bound on d is needed.

Write lambda_d=exp(2pi i d h) and P(z)=prod_{distinct d>0}(z-lambda_d)=sum_{j=0}^s p_j z^j, s<=6. Its coefficient l1 norm is <=2^s<=64, and
    |P(1)|=prod_d 2|sin(pi d h)| >= (4 eta)^s >= (4 eta)^6
since sin(pi x)>=2x for x in [0,1/2]. The bound includes the empty-product case (all speeds equal).
Every shifted interval J+jh lies inside I. Apply the linear combination with coefficients p_j to their nearly resonant integrals from step 1. Translation multiplies each d-frequency by lambda_d^j; the polynomial annihilates every nonzero d-frequency EXACTLY. The zero frequency has positive multiplicity at least one and yields a_1 (L/2) P(1). The l1 coefficient budget gives
    a_1 (L/2) (4 eta)^6 <= 64(4/V+2G).
Finally a_1>1/12, by sin(pi/7)>=2/7, pi<22/7. Solving yields the claimed G >= L^7/(3072*90^6)-2/V. This is explicit even for arbitrarily close, rationally related, or wildly disparate frequencies.

### General critical duty r

The same proof for r>=2 rows at radius 1/(2r) gives an explicit all-r bound. Take T=L/[2(r-1)], eta=T/[6(r-1)]; excluded measure <=5(r-1)eta<T. Coefficient l1 budget <=2^(r-1); positive first harmonic >=1/(2r). Row error <r/(3V), single mean discrepancy <1/V. Therefore
    G_r >= L^r/[r*2^(r+2)*(3(r-1)^2)^(r-1)] - (1+r/3)/(2V).
This gives a concrete replacement for the compactness-only all-r statement, not a bound for supercritical duty.

## Concrete LRC14 far stratum

Given six base speeds whose maximum is B, suppose they have a physical phase with all margins >=1/11. This is supplied by the elementary pair-tree result [435](https://github.com/eliottcassidy2000/each-problem/commit/6f61275930ee3894295797f994a04d709fca799b) for at most six distinct positive speeds (if fewer, adjoin extra speeds to reach six or use its theorem). The Lipschitz bound gives a closed core-good interval of length L=3/(77B) at target 1/14. If all seven outsiders exceed 3265173504000000*(77B/3)^7, the quantitative critical-tail theorem constructs positive safe mass in that very interval. Choosing any interior point of the intersection gives strict 1/14 margin, since finite endpoint sets have zero measure. This is a very large but usable finite cutoff, valid even with no pair gcd large and no ratio separation. It does not establish arbitrary compact core positivity or address eight or more critical-radius killers, and it does not repair the universal B5 supplier itself. It is an alternative direct witness.

## Structural archive cross-checks

- [Exact vs noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/archive-notes.md), underlying [weighted two-path sum register](https://github.com/eliottcassidy2000/math/commit/df60d6dc2ec120b633ef68d7a45da0f6cec0f398): distinguish exact separation from the amplification cost. Here the l1 filter budget 64 prices the stability of the six-root annihilator.
- [Numerology seven](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md), [cyclic Heawood incidence chart](https://github.com/eliottcassidy2000/math/commit/fae576085beb3bab9765e610a1d743cf79f0ac0b): exact shifts, not static support, expose hidden relations. Seven is the critical duty count here, not a Heawood incidence parameter identification.
- [Permutation-tournament phase register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/permutation-bank-and-palette-contrasts.md), [robust cycle-read bank](https://github.com/eliottcassidy2000/each-problem/blob/8d74c21a0a3b2aa699c9ead6c6c492c05fa89012/tournament-palette-banks/robust-cycle-reads.md): an exact frequency-isolating operator retains the name of the surviving mode; here it has bounded l1 amplification. No GRH implication.
- Peer [five-cycle extremal-digit lift](https://github.com/eliottcassidy2000/each-problem/commit/a9c0ee9e8c058a8c7dd6d0fe685cfb0c8f1befbb) similarly retains literal carry-free fibers; analogous reason to avoid assuming independent phases.

## Auxiliary rational replay
500 exact shift-selection banks and 500 single-row discrepancy sweeps check the elementary components; the theorem itself is proved by the Fourier/filter bounds above, not by these finite checks.
```python
from fractions import Fraction as F
from math import ceil,floor
from random import Random
R=Random(437)
def dist(x):return min(x%1,(-x)%1)
n=0
for _ in range(500):
 L=F(R.randrange(1,101),100); T=L/12; delta=T/30
 ds=set(R.randrange(1,200) for _ in range(6))
 knots={F(0),T}
 for d in ds:
    for k in range(ceil(d*T)+1):
        for s in (-delta,delta):
            h=F(k+s,d)
            if 0<h<T:knots.add(h)
 knots=sorted(knots)
 safe=sum(r-l for l,r in zip(knots,knots[1:]) if all(dist(d*(l+r)/2)>=delta for d in ds))
 assert safe>=T-(2*T+4)*len(ds)*delta>0
 n+=1
print(n,'exact shift-selection banks')
for _ in range(500):
 v=R.randrange(1,200);a=F(R.randrange(-100,100),100);ell=F(R.randrange(1,101),100); b=a+ell
 rho=F(1,14)
 cuts={a,b}
 for k in range(floor(a*v)-1,ceil(b*v)+2):
    for s in (-rho,rho):
        t=F(k+s,v)
        if a<t<b:cuts.add(t)
 cuts=sorted(cuts)
 mu=sum(r-l for l,r in zip(cuts,cuts[1:]) if dist(v*(l+r)/2)<rho)
 assert abs(mu-ell/7)<=F(6,49*v)
print('500 exact single row discrepancy checks')
assert 6144*90**6==3265173504000000

```
