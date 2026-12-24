# Rotation 322 — the level-five ledger fails on every thirteen-consecutive packet

Source [Opus S358 THM-1026](https://github.com/eliottcassidy2000/math/commit/cb3466455de36f74532a02678b8da389253670aa) correctly places the pair floor in the five-slot Bonferroni ledger. But universal positivity of B5 itself is false: a whole explicit, unbounded family has B5 bounded strictly below zero even though the LRC conclusion holds. This makes the needed architecture distinction sharper than merely asking for more slot estimates.

Let W_N={N,N+1,...,N+12}, N>=1, at λ=1/14. Write C(t)=# bad combs and
 B5=Σ_{j=0}^5 (−1)^j E binom(C,j)
   =Pr(C=0)−E[1_{C>=6} binom(C−1,5)].
(The binomial identity follows by telescoping Pascal; at C=0 the sum is 1.) Every thirteen-consecutive row satisfies

    B5 <= −2/5.

This says the level-five truncation has a genuine negative high-multiplicity penalty, not merely insufficient pair information.

## Sharp simple all-thirteen overlap lower bound

On the positive half circle, for each integer k>=0 consider the interval on which all speeds N..N+12 have integer center label k. For k=0 its length is λ/(N+12). For k>=1 the intersection interval is
    ((k−λ)/N, (k+λ)/(N+12))
with length max(0,(N+6−84k)/(7N(N+12))). These intervals lie at t<=1/84+λ/(N+12)<1/2 and are disjoint, because already their N-comb labels differ. Reflect to negative times. If m=floor((N+6)/84), then
    Pr(C=13) >= [N+2m(N+6)−84m(m+1)]/(7N(N+12)).
Writing θ={(N+6)/84}, the RHS simplifies exactly to
    1/588 − 468/[588N(N+12)] + 12 θ(1−θ)/[N(N+12)].
For N>=78 this is >=1/630, as N(N+12)>=78*90 and 1−468/(78*90)=14/15. For N<=78 the common origin tooth alone contributes 1/[7(N+12)]>=1/630. Thus Pr(C=13)>=1/630 for every N (equality in this lower bound at N=78; no universal exact overlap equality claimed). Meanwhile Pr(C=0)<=6/7 by the first comb alone. Since binom(12,5)=792,
    B5 <= 6/7−792/630 = −2/5.
The same high-count penalty obstructs B7 uniformly, since binom(12,7)=792. The actual all-speed lonely point is explicit: t=1/(2N+12) puts every distance at least N/(2N+12)>=1/14, strictly so for N>1. Thus the negative bound is not a counterexample to LRC.

## Exact limiting occupancy law

As N grows, (t,Nt mod1) under Haar t converges weakly to uniform on the two-torus. For a continuous test function this is elementary from partitioning t into N cells and Riemann sums; it extends to these bounded piecewise-constant indicators because their boundary consists of finitely many lines of zero two-dimensional measure. The limiting C for W_N is the number of j=0,...,12 for which ||x+j t||<1/14 with independently uniform x,t.

On this torus, sort the wrap events and crossings in t of the phase endpoints (−jt±1/14) mod1. Crossings at t=(7k±1)/(7d) or k/d for 1<=d<=12, and wrap events at t=(14k±1)/(14j). Add 0,1. There are 277 distinct t cut points. Between consecutive t cuts the length of each x-cell is affine, so evaluating its occupancy and width at the midpoint gives its exact integral across that t interval. Exact rational sweep gives
    Pr(C=0)  -> 8599/67914,
    Pr(C=13) -> 1/588,
    B5       -> −550211/339570 = −1.620316871...
The complete histogram C=0,...,13:
    8599/67914, 1541/7546, 159889/339570, 195743/1358280,
    20987/679140, 59/5880, 9/1715, 9/2744, 13/12348,
    13/17640, 13/24255, 13/32340, 1/3234, 1/588.
So a positive safe mass about 0.1266 persists alongside substantial negative B5.

## Exact replay for limiting distribution

Executed equivalent BigInt rational sweep; standalone Python:
~~~python
from fractions import Fraction as F
from math import comb
P={F(0),F(1)}
for d in range(1,13):
    for k in range(d+1):
        for s in (-1,0,1):
            z=F(7*k+s,7*d)
            if 0<=z<=1:P.add(z)
for j in range(1,13):
    for k in range(j+1):
        for s in (-1,1):
            z=F(14*k+s,14*j)
            if 0<=z<=1:P.add(z)
P=sorted(P);H=[F(0)]*14
for a,b in zip(P,P[1:]):
    t=(a+b)/2
    E=sorted({F(0),F(1)}|{(F(s,14)-j*t)%1 for j in range(13) for s in (-1,1)})
    for l,r in zip(E,E[1:]):
        x=(l+r)/2
        c=sum(min(y,1-y)<F(1,14) for y in ((x+j*t)%1 for j in range(13)))
        H[c]+=(b-a)*(r-l)
assert len(P)==277 and sum(H)==1
assert H[0]==F(8599,67914) and H[13]==F(1,588)
assert H[0]-sum(H[c]*comb(c-1,5) for c in range(6,14))==F(-550211,339570)
~~~
Direct one-dimensional event sweeps for N=1,2,3,5,10,20,50,100,232,327 agree with negativity (N=327 gives about −1.62613).

Three archive lenses:
- [Six-core discrepancy correction](https://github.com/eliottcassidy2000/math/blob/5f54ce5ced453b8557544722fcff231b98767be9/07-reflections/the-six-core-equidistributes-in-the-good-set-a-working-union-bound-correcting-S258-opus-S259.md) shows that actual count overlap differs from ideal independent marginals.
- [Discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md) suggests tracking a fast phase jointly with the slow coordinate.
- [Moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) motivates separating the high-count tail rather than burying it in a scalar sum.
- [Peer minimal physical cover](https://github.com/eliottcassidy2000/each-problem/commit/850ca203c006ae07687262dab76bac56591f571e) distinguishes named tooth events from speed-only counts.

This is a rigorous obstruction to universal B5 or B7 positivity. It does not preclude classifying such packets separately, using adaptive higher moments, or proving LRC by another route.
