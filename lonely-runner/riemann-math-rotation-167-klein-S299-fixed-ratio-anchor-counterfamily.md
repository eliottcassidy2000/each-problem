# Pass 167 — S299: an infinite strict covering family defeating all 57 first- and two-entry anchors INSIDE ratio [6,13]

Source [Klein S299](https://github.com/eliottcassidy2000/math/commit/26bf9428faff36565a3a638623a20427dc452bf3). The sampled bounded-ratio family had no misses among the 57 reduced low-denominator resonance charts, but this is not a uniform theorem. [Pass 163](https://github.com/eliottcassidy2000/each-problem/commit/8e631977de42b8546b322c1ea1c244fe3e4cd53e) and [pass 166](https://github.com/eliottcassidy2000/each-problem/commit/f443d07651f7495ffe57483e8b07c5a734e48d59) define precise first- and two-entry charts. Here is a fixed-ratio, primitive divisor-covering family invisible to both banks, with an independent explicit strict witness. This refutes the proposed uniform first/second entry route, not Lonely Runner.

**Construction.** Let L=lcm(1,...,14)=360360, m=100L z for any positive integer z. Set M=64m/5, and let

    V={1,m,M,
       71m/10+1,71m/10+2,...,71m/10+6,
       5m+1,5m+2,9m+1,9m+2}.

All 13 speeds are distinct positive integers; primitive because 1 is present. Every q=2,...,14 divides m and M. The ratio after removing runner 1 is exactly M/m=64/5=12.8, strictly inside S299's [6,13] band.

## 1. Literal simultaneous obstruction of all 57 anchor charts

For each reduced k/q, 2<=q<=13, if one retains **only the first safe sheet of the zero-residue speeds**, m and M already impose

    l=1/(14m) < δ < u=13/(14M)=(65/64)l.

We show some named nonzero-residue speed c blocks this entire interval by having its lifted phase in (13/14,15/14) at every δ∈[l,u]. Write c=r m+h for one of ten middle speeds, put j=kh mod q. It suffices that 13<14 j/q+r<15 with enough margin for the small shift h/m and the factor 65/64.

The following explicit residue choices cover all q:

* For even q in {2,4,6,8,10,12}, use r=71/10, h=q/2. Since k is odd, j=q/2 and 14j/q+r=14.1.
* For q=7 use r=71/10 and choose h∈{1,...,6} so kh≡3 mod7. Then 14j/q+r=13.1.
* For q in {9,11,13}, choose r=71/10 and h∈{1,...,6} with kh≡±(q−1)/2 mod q. The two solutions for h are negatives; at least one is at most floor(q/2)<=6. Then j=(q±1)/2, hence 14j/q+r=14.1±7/q. The extremes for q>=9 are 13.322... and 14.877....
* For q=3, use r=5 and h∈{1,2} choosing j=2; the sum is 43/3=14.333....
* For q=5, r=5,h=1,2 give j=3 for k=3,4 respectively; r=9,h=1,2 give j=2 for k=2,1 respectively. The resulting sums are 13.4 and 14.6.

For the selected speed the lower endpoint 14(j/q+c l)=14j/q+r+h/m>13 throughout. At the upper endpoint, 14(j/q+c u)=14j/q+(65/64)(r+h/m). Worst among the q>=9 rows is 70/9+(65/64)(71/10)=14.988715..., still strictly below 15 even adding (65/64)·6/m (m>=36,036,000). In the other rows the margin is larger. Thus the named blocking tooth covers the entire common zero sheet, not just an anchor or a single test point.

Consequently all 57 first-entry and two-entry charts fail, irrespective of how many later excursions nonzero-residue speeds may be allowed: their increments cannot escape the first zero sheet. Reflection swaps k↔q−k, so the left-entry side fails too. This is stronger than our earlier wide-ratio bounded-wrap counterexample.

## 2. Explicit strict witness despite this obstruction

Take

    t*=1/2+21/(250m).

The m phase is 21/250, the M phase modulo one is 47/625=0.0752>1/14. All base speeds m,M,71m/10,5m,9m are even. The other phases before subtracting an integer are:
* 71m/10+h: h/2+1491/2500 + 21h/(250m) (relative to an integer); both parity lanes have distance >1/14.
* 5m+h: h/2+21/50 + 21h/(250m); for h=1 the distance is 2/25−21/(250m)>1/14, for h=2 far larger.
* 9m+h: h/2+189/250 + 21h/(250m); both parity lanes strict.
Runner 1 is close to one half. All inequalities hold for m>=100L; the exact minimum is 47/625 and the excess margin 33/8750. Thus no conjectural lower-runner theorem or asymptotic equidistribution is involved.

Notice M has already passed its first zero-residue danger when t* enters; any first-zero-sheet bank could not have found it. Also, for any preassigned denominator cutoff Q, choose z divisible by lcm(1,...,Q). Then speed m kills every rational time of denominator <=Q. Hence even within a fixed ratio-12.8 primitive covering class there is **no uniform bound on the actual witness denominator**, although an anchor denominator might stay small and be detuned. This distinction is essential in interpreting S299's bounded-height rationale.

## 3. Replay

Exact finite arithmetic verifies all 57 residue covers, and the full interval inequalities and witness on four scales z=1,2,1000,123456789:
```python
from fractions import Fraction as F
from math import gcd,lcm
L=lcm(*range(1,15))
Q=[(q,k) for q in range(2,14) for k in range(1,q) if gcd(k,q)==1]
P=[(F(71,10),h) for h in range(1,7)]+[(F(r),h) for r in [5,9] for h in [1,2]]
for q,k in Q:
    assert any(F(131,10)<=14*F(k*h%q,q)+r<=F(149,10) for r,h in P)
for z in [1,2,1000,123456789]:
    m=100*L*z;M=1280*L*z
    V=[1,m,M]+[int(r*m+h) for r,h in P]
    t=F(1,2)+F(21,250*m)
    def dist(x):x%=1;return min(x,1-x)
    assert len(set(V))==13 and min(dist(c*t) for c in V)==F(47,625)
    for q,k in Q:
        l,u=F(1,14*m),F(13,14*M)
        assert any(F(13,14)<F(c*k%q,q)+c*l<F(c*k%q,q)+c*u<F(15,14) for c in V)
```

Roots: [shared-gcd covariance and sector-lift signs](https://github.com/eliottcassidy2000/abstract-structures/blob/main/farey/sector-lift-unit-mean-and-shared-gcd-covariance-euclid.md) separates actual residue walls from an averaged sign. [13 as cubic phase conductor and tetrahedral splitting genus](https://github.com/eliottcassidy2000/numerology/blob/main/13/20261212-phase-conductor-and-tetrahedral-splitting-genus.md) records unrelated occurrences; here 13 is the first-sheet zero upper-wall factor, not a genus. [CRT marginals to physical slot matching](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s248-crt-marginals-to-physical-slot-matching.md) motivates the simultaneous physical choice of ten blockers, not one independent choice per anchor. Germain's [compact cyclic-alignment pair bank](https://github.com/eliottcassidy2000/each-problem/commit/c4bbb61c36f5d445152a64fc32bbc5a87de711ad) isolates a compact cover from the expanded ambient state. Here explicit small named blocker types cover the entire finite anchor bank while actual witness denominators remain unbounded. Can the second zero-sheet chart be shown complete in a genuinely narrower ratio class? The construction requires allowing M's second entry, not just more nonzero-residue sheets. No general LRC proof.
