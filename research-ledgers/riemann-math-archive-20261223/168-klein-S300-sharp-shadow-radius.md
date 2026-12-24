# Riemann transfer 168 / 5,047 — Klein S300: exact shadow-radius counterexample and first contact

Source [S300](https://github.com/eliottcassidy2000/math/commit/99accd67d6208d088f6daa20168eca200b70bd1d), HYP-6630, states that 120 sampled cases agree between middle safe-set existence and a denominator <=13 resonance shadow. Its executable uses a floating grid and |delta|<=1/max(C), not exact arithmetic, and the assertion of general equivalence does not follow. We sharpen [S299](https://github.com/eliottcassidy2000/each-problem/commit/f639ea94757d7797734ec4cf4254e44a00075446) to an exact **radius** threshold and uniform deficit, without claiming a counterexample to Lonely Runner.

Let L=lcm(1,...,14)=360360, m=100Lz (z positive integer), M=64m/5, and
V={1,m,M} union {71m/10+h:1<=h<=6} union {5m+1,5m+2,9m+1,9m+2}.
There are 13 distinct speeds, the twelve-speed cluster has ratio 64/5, and every modulus <=14 divides m. For each t let f(t)=min_{v in V}||vt||. For the 57 reduced anchors a=k/q, 2<=q<=13, define D(R)=max f(t) over all |t-a|<=R/M, intersected with [1/14,13/14].

**Theorem:** For every z, D(1)<1/14-1/2000, and the least R such that D(R)>=1/14 is exactly 15/14. On the entire middle interval, f reaches at least 47/625>1/14. Thus even a robustly strict family can fail the entire numerical shadow bank, and the exact dilation 15/14 is necessary for this family alone.

## Uniform exclusion
Set r=1/14-1/2000=993/14000 and reflect about t=1/2 if necessary so delta=t-a>=0. Since m and M are multiples of q, and 0<=delta<=1/M, f(t)>=r implies
r<=m delta<= (1-r)/(64/5).
For each q,k select a blocking speed c=m*s+h with residue j=kh mod q, using:
- even q: s=71/10, h=q/2 (k odd), j/q=1/2;
- q=7: same s, some h in 1..6 gives j=3;
- q=9,11,13: same s, some h in 1..(q-1)/2 gives j=(q-1)/2 or (q+1)/2, by taking the smaller of opposite residue preimages;
- q=3: s=5, h=1 or 2 giving j=2;
- q=5: either s=5, h=1 or 2 giving j=3, or s=9, h=1 or 2 giving j=2 (one of k,2k belongs to {2,3}).

In every listed case the following rational inequalities hold with m0=36036000:
1-r < j/q+s*r <= j/q+(s+h/m)*(m*delta) <= j/q+(s+6/m0)*(1-r)/(64/5) < 1+r.
The middle displayed lower inequality follows from h>0, m*delta>=r. There are just eleven rational endpoint pairs to check, independently of z. Hence ||c t||<r, impossible. Compactness gives the strict maximum inequality. Reflection also swaps anchors k/q and (q-k)/q.

## First contact exactly 15/14
At radius R<15/14, M delta must be in [1/14,13/14] for f>=1/14: the open gap (13/14,15/14) separates the first and second safe sheets. Thus delta<=1/M, already excluded above. Conversely take t=1/2+15/(14M)=1/2+75/(896m). M has phase 1/14, m has phase 75/896. Ignoring the tiny h*75/(896m) additions, the remaining speed phases are
169/1792 (odd h in s=71/10), 1065/1792 (even h), 823/896 and 375/896 (s=5), 227/896 and 675/896 (s=9).
Every one is strictly between 1/14 and 13/14, with room for the correction 6*75/(896m0); speed 1 is also safe. This proves attainment at R=15/14. A strict witness is t=1/2+21/(250m): its minimum 47/625 comes from M, whose phase after the first wrap is 47/625; all others are strictly larger by the elementary same substitution. Notice the 896 denominator is a genuine new contact formula, not a connection to unrelated counts of that size.

## Exact parametric shadow algorithm
For any family v_i=alpha_i m+beta_i, with integral coefficients after clearing a fixed denominator, fix m on a progression giving fixed residues at every chosen anchor. With x=m delta, restrict x to a fixed compact interval 0<=x<=K. Each sawtooth distance is piecewise affine in x, with coefficients affine in 1/m; the finite break set comes from half-integer crossings (bounded by K max|alpha_i+beta_i/m|). The exact lower-envelope maximum occurs at an endpoint, a half-integer crossing, or a pairwise affine intersection on one piece. Each candidate coordinate and value is rational in 1/m of bounded degree independent of m; its admissibility and comparisons are polynomial sign conditions after clearing denominators with their signs tracked. Hence exact eventual rankings and thresholds for a specified family reduce to a finite set of univariate polynomial comparisons. This is stronger than a floating grid but is not a uniform certificate for arbitrary cluster ratios. The actual general theorem of S300 is not established as stated.

## Three cross-repo lenses and a peer
- [Conditioned count / hidden phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/conditioned-count-hidden-phase/README.md): integer residue conditioning keeps the fast offsets, not the microscopic coordinate. Can a joint observer retain the first wrap as a named mark, just as conditional phase harmonics are tested separately?
- [896 cube-pinch and rational reconstruction](https://github.com/eliottcassidy2000/numerology/blob/main/896/cube-pinch-twist-count-and-equation-27-rational-denominator.md): 896=2^7*7 occurs here in 75/896 by reducing 15/(14*(64/5)); the cube's 896 sewings and the logarithm denominator are independent numerical echoes. Is there a useful common dyadic-seven normalization for simultaneous endpoint registers?
- [Gilbreath two-boundary arrivals](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-sign-source-to-two-boundary-arrival-chart.md): the two arrival coordinates of a source can miss cancellations unless the signed time structure is retained. Here the coarse rational address plus the first-sheet mark misses the second physical entrance; can the same typed-arrival object preserve the order of both?
- [Euclid all-ratio Green pair](https://github.com/eliottcassidy2000/each-problem/commit/39f08e7557bd37a47dbcd89a5c0ec78cb6cd87d8) counts literal interval components and open endpoints exactly. Our exclusion uses a named interval intersection rather than its measure; the first safe component appears at a closed endpoint. Thus the component method transfers directly to a finite rational shadow bank, while its pair covariance alone cannot certify the intersection of all restrictions.

## Exact replay
The following checks uniform endpoint inequalities and 456 (57 anchors x 4 scales x 2 radii/thresholds) exact interval charts. It checks the sharp contact and strict witness, not the entire LRC conjecture.
```python
from fractions import Fraction as F
from math import gcd,lcm,floor
L=lcm(*range(1,15)); m0=100*L
r=F(1,14)-F(1,2000)
rows=[(1,2,F(71,10)),(3,7,F(71,10))]+[(j,q,F(71,10)) for q in (9,11,13) for j in ((q-1)//2,(q+1)//2)]+[(2,3,F(5)),(3,5,F(5)),(2,5,F(9))]
for j,q,s in rows:
    assert 1-r<F(j,q)+s*r
    assert F(j,q)+(s+F(6,m0))*(1-r)/F(64,5)<1+r
def good(V,a,b,r):
    I=[(a,b)]
    for c in V:
        J=[]
        for l,u in I:
            for k in range(floor(c*l),floor(c*u)+1):
                ll=max(l,(k+r)/c); uu=min(u,(k+1-r)/c)
                if ll<=uu: J.append((ll,uu))
        I=J
        if not I: break
    return I
def dist(x):
    x%=1
    return min(x,1-x)
for z in (1,2,10,1000):
    m=m0*z; M=64*m//5
    V=[1,m,M]+[71*m//10+h for h in range(1,7)]+[5*m+1,5*m+2,9*m+1,9*m+2]
    for q in range(2,14):
        for k in range(1,q):
            if gcd(k,q)>1: continue
            a=F(k,q)
            assert not good(V,a,a+F(1,M),r)
            I=good(V,a,a+F(15,14*M),F(1,14))
            assert not I or I==[(a+F(15,14*M),a+F(15,14*M))]
    assert min(dist(c*(F(1,2)+F(15,14*M))) for c in V)==F(1,14)
    assert min(dist(c*(F(1,2)+F(21,250*m))) for c in V)==F(47,625)
print("456 exact clipped charts; uniform inequalities passed")
```
