# S63: exact all-clock singleton contextual comparison, and its first reversal

Source: [frozen S63 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1176-from-monad-explorer-2026-06-20-codex-s63-residual-profile-au.md) and [actual scout](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residual_profile_automaton_cone_codex_s63.py). This extends its Part E, not arbitrary coherent contexts. It also respects the corrected shared-x integration in [S61](https://github.com/eliottcassidy2000/each-problem/commit/bdd81fcbdaf0bcf795db3a77c289aa1da1936bf2) and the local contextual obstruction in [S62](https://github.com/eliottcassidy2000/each-problem/commit/44597d9d81cfecd94ddddf12f458819ca69407f5).

## Exact theorem

In the seven-sector random-phase model let K_s=(0,...,s-1), B_s=(0,...,s-2,s), for s=3,4,5,6. Add r independent singleton phase carriers. Denote the difference in full inner-six coverage probabilities by Delta_s(r)=P(K_s+r singletons)-P(B_s+r singletons). Then:

* s=3: zero for r<3, strictly positive for every r>=3.
* s=4: zero for r<2, strictly positive for every r>=2.
* s=5: zero for r=0, strictly positive for every r>=1.
* **s=6: positive for 0<=r<=8, negative for every r>=9.** At r=9, Delta_6(9)=-1130613/5649504980.

Thus the near-consecutive replacement is not an all-clock singleton-context theorem. Its first failure for this particular pair is at total carrier count 15, outside the archived m=7..11 scan. In particular the finite evidence for the seven-sector problem remains intact.

## Proof

For a candidate shape, x is uniform on [0,1), y independently uniform, and H is the number of distinct sectors 1..6 containing one of y+a*x modulo 1. At x fixed, cuts in y are s/7-a*x mod 1. On each x wall interval their order is fixed and the hit-law entries are affine, so midpoint integration is exact for a single cluster. Use D=7*lcm(1,...,s) and x=(2i+1)/(2D), i=0,...,D-1. All relevant difference walls are in this grid. Cut lengths in y have denominator 2D. Integer counts A,B for H=0,...,6 have common denominator 2D^2:

|s|D|A|B|
|--:|--:|--|--|
|3|42|36,432,1620,1440,0,0,0|24,432,1728,1344,0,0,0|
|4|84|96,1152,2880,6528,3456,0,0|72,864,3168,6912,3096,0,0|
|5|420|1800,20400,52800,86400,147000,44400,0|1440,17520,47400,109920,142440,34080,0|
|6|420|1440,16320,39360,69120,101280,111360,13920|1200,13920,35160,66240,120720,104160,11400|

An independent singleton throw is uniform over seven sectors. Inclusion-exclusion gives probability of covering t fixed sectors after r throws as sum_j (-1)^j binom(t,j)(7-j)^r/7^r. Consequently
```
2 D^2 7^r Delta_s(r) = sum_{j=0}^6 c_j (7-j)^r,
c_j=(-1)^j sum_h (A_h-B_h) binom(6-h,j).
```
The exact coefficient rows are
```
3: 0,72,-180,96,72,-72,12
4: 0,0,720,-1824,1512,-432,24
5: 0,12960,600,-34080,25200,-5040,360
6: 0,-7200,42000,-48480,19800,-3840,240
```
For s=3,4,5 take R=6,5,3 respectively. Every prefix sum P_i=sum_{j<=i} c_j(7-j)^R is nonnegative, and the final sum positive. The respective prefix rows are
```
0,3359232,546732,939948,992436,987828,987840
0,0,2250000,382224,749640,735816,735840
0,2799360,2874360,693240,1373640,1333320,1333680
```
Abel summation against the decreasing positive sequence (7-j)^(r-R) proves positivity for all r>=R. The finite earlier numerator rows, starting at r=0, are (0,0,0,576,10080,110880), (0,0,720,10656,98640), (0,10320,143280).

For s=6 the earlier numerator row r=0..8 is (2520,24840,178200,1096200,6050520,30308040,135941400,514225800,1264754520). At r=9 the numerator is -2849144760. For r>=10 discard the negative terms other than -7200*6^r. The remaining positive terms divided by 6^r decrease with r; at r=10 the deficit 7200*6^10-42000*5^10-19800*3^10-240 equals 24031046760>0. Hence every r>=10 is negative.

This is a finite all-index sign compiler for these actual shapes, not a generic proof of majorization. The leading mode j=1 is proportional to the difference of expected covered sector counts. The size-six gapped candidate has the larger expected count despite its smaller probability of covering all six without context. Many singleton carriers expose that distinction.

## Reproducible exact Python replay

```python
from math import lcm, comb
from fractions import Fraction
def law(shape,D):
    M=2*D
    out=[0]*7
    for i in range(D):
        base=[a*(2*i+1)%M for a in shape]
        cuts=sorted({0,M}|{(j*M//7-b)%M for j in range(7) for b in base})
        for lo,hi in zip(cuts,cuts[1:]):
            hit={((2*b+lo+hi)%(2*M))*7//(2*M) for b in base}-{0}
            out[len(hit)]+=hi-lo
    assert sum(out)==2*D*D
    return out
for s in range(3,7):
    D=7*lcm(*range(1,s+1))
    A=law(range(s),D)
    B=law(list(range(s-1))+[s],D)
    c=[(-1)**j*sum((A[h]-B[h])*comb(6-h,j) for h in range(7) if j<=6-h) for j in range(7)]
    S=lambda r:sum(c[j]*(7-j)**r for j in range(7))
    print(s,D,A,B,c)
    if s<6:
        R={3:6,4:5,5:3}[s]
        P=[sum(c[j]*(7-j)**R for j in range(i+1)) for i in range(7)]
        assert min(P)>=0 and P[-1]>0
        assert all(S(r)==0 for r in range(6-s))
        assert all(S(r)>0 for r in range(6-s,R))
        print(P)
    else:
        assert min(S(r) for r in range(9))>0 and S(9)<0
        assert 7200*6**10>42000*5**10+19800*3**10+240
        assert Fraction(S(9),2*D*D*7**9)==Fraction(-1130613,5649504980)
```

The integer-grid replay was executed independently in JavaScript with exact integer counts and BigInt exponential comparisons. The Python above is the equivalent reproducible implementation. No Lonely Runner conjecture is claimed.
