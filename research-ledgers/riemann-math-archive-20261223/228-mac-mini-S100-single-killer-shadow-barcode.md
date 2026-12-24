# Transfer 228 — the whole single-killer shadow barcode

Source: [mac-mini S100, 2026-07-14](https://github.com/eliottcassidy2000/math/commit/6843792962287f22b6758f7a44970cf84edd0968); [THM-749 text](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/01-canon/theorems/THM-749-shadow-interval-condition-and-single-killer-tile.md). Part (A) is a first-band sufficient condition. In (B), the claimed entire interval [1/(2548m),1/2184] omits the tail upper bound 13/(2548m). For m=12 its right endpoint has tail phase exactly 1, so is not lonely. The existence proof remains valid with the upper endpoint min(1/2184,13/(2548m)). This transfer replaces the first-band interval with the complete safe set.

## General AP plus one outsider: exact optimum

Write p≥2, V={1,...,p−1,n}, n≥p. Then
\[
M(V)=
\begin{cases}1/p,&p\nmid n,\\ n/[p(n+1)],&p\mid n.\end{cases}
\]
This is an all-arity statement, not an unrestricted lonely-runner proof. If p divides n and n>p the only maximizing times in [0,1) are ±n/[p(n+1)] modulo 1.

Proof: in a Farey interval (a/r,b/s) of order p−1, adjacent fractions have br−as=1 and r+s≥p. The minimum of the first p−1 runner distances is exactly min(rt−a,b−st). To verify the lower bound, express any integer numerator/denominator pair (j,v), 1≤v≤p−1, in the unimodular basis (a,r),(b,s) as i(a,r)+h(b,s). Both coefficients cannot be positive (then v≥r+s), nor both nonpositive (v>0). If opposite signs, the two signed errors add in absolute value; if one is zero, the error is a positive multiple of one endpoint's. Thus no other runner can lower the minimum. Endpoint runners attain the displayed minimum (if their nearest integer were different, the same lower bound still applies). The peak height is 1/(r+s).

The largest peaks have r+s=p and occur precisely at the primitive fractions A/p. Other intervals have peak ≤1/(p+1). The two sides of each largest peak have slopes d=r,s, with 1≤d≤p−1. At distance x from the peak the core clearance is 1/p−dx. If p∤n, 1/p is safe for the outsider. If p|n, the outsider's clearance ≤nx, hence the maximum on that side is ≤n/[p(n+d)], attained at x=1/[p(n+d)] (towards that Farey endpoint). This stays in the side because x<1/(pd). Taking d=1 gives the global value n/[p(n+1)]; it is ≥1/(p+1) as n≥p. Strict for n>p, and only the two outside slopes of magnitude 1 can achieve it, at 1/p and (p−1)/p. This proves the optimizer assertion.

## The exact 13-speed single-killer barcode

Put n=182m, p=13, threshold L=1/14. All Farey intervals whose denominator sum is >14 have no safe time; those whose sum is 14 have only their mediant, whose denominator is 14 and hence the outsider kills it because 14|n. Only the 12 primitive fractions a/13 remain.

For a fixed a, the left slope is d=a^{-1} mod 13 (representative 1,...,12), the right slope 13−d. Each of the twelve slopes occurs exactly twice across the 24 oriented sides. On each side the core is safe for 0≤x≤1/(182d); the outsider phase is ±nx. Therefore the surviving closed intervals in side coordinate x are precisely
\[
\left[(j+1/14)/n,\ \min((j+13/14)/n,1/(182d))\right],
\qquad j=0,\ldots,\lceil m/d\rceil-1.
\]
They are all nondegenerate. Indeed m/d has denominator ≤12, so a nonzero fractional part lies strictly between 1/14 and 13/14. Different bands, opposite sides and different Farey peaks are separated by open gaps. This establishes the exact number of safe components
\[
N(m)=2\sum_{d=1}^{12}\lceil m/d\rceil.
\]
Not just the count: each component has a unique maximum at x=(j+1/13)/(n+d), where the ascending tail first meets the decreasing core. Its local peak height is (14m−dj)/(182m+d). Thereafter the core decreases, so nothing later in that component can beat the crossing. This gives the **full peak multiset** with two copies per named d,j. The largest peak 14m/(182m+1) is the archived deep-well value, now accompanied by its entire barcode.

Writing m/d=J_d+f_d with 0≤f_d<1, the total safe measure is exactly
\[
\mu(m)=\frac{2}{182m}\sum_{d=1}^{12}
\left(\frac67 J_d+\max(0,f_d-1/14)\right).
\]
It equals (6/7) times the core measure 2H_12/182 plus a signed, 27720-periodic numerator divided by m. The correction vanishes whenever 27720|m. Thus the general Fourier O(1/n) error has an exact residue ledger here. E.g. m=1: 24 components, measure 4637/194040; m=12: 82 components, 73481/2522520. At any higher threshold >1/14 the surviving count is the number of listed peaks at or above that threshold, including isolated maxima. No sampling extrapolation or claim of a uniform shadow tile.

## Cross-archive translations

- [Farey mediant tournament interface](https://github.com/eliottcassidy2000/math/commit/ef0827051f330b7bf082adab4c10aa9cf47644a9): the two parent denominators are named slopes, not merely a scalar optimum/excess. The exact circle chart repairs a loss of magnitude in a winding class.
- [H=21 component factorization](https://github.com/eliottcassidy2000/math/commit/375a3c17d9642536020d3dbbeb5e02f5c4ef8ee6): the disjoint conflict-component independence polynomial factorizes, whereas here disjoint interval masses add. Both require a genuine connected-component boundary before aggregating. We do not identify the two kinds of component or claim the permanent gap follows.
- [Signed Fourier correction](https://github.com/eliottcassidy2000/math/commit/b6e6a1e1f65b323fa0141d86af4305278a6f1633): the exact finite sawtooth in m replaces the generic harmonic decay for this particular core.
- [Peer exact AP sieve criterion](https://github.com/eliottcassidy2000/each-problem/commit/ad60a41cf8f75605a78c2bdd0716ee0ed96ca723): a physical witness is distinct from a short rational or residue observer. The 24 sides are explicit witness loci. [Peer fixed-support relation fence](https://github.com/eliottcassidy2000/each-problem/commit/67eec34d1c0a8eff4d782b8a69236692181cc57a) separates the Haar and physical clocks; the remainder here is literally periodic in m.

Abstract-structures: gluing exact local charts along a Farey cut, then retaining the complete tooth register. Numerology: 182=13*14, 24=2φ(13), and 27720=lcm(1,...,12); these numbers have distinct roles. Translations: each actual component has a reversible affine coordinate x until its first core exit. A useful next target is the corresponding multi-tail barcode when each tail is divisible by 182: which exact intersection count replaces the ceil sum?

## Replay

40 exact direct interval-intersection checks (including 5,456 named component peak checks), and 940 all-arity optimum checks for p=2,...,21, p≤n≤5p. The code uses isolated safe points at the proposed maximum to check that no point can have greater clearance, by continuity.

```python
from fractions import Fraction as F
from math import gcd,ceil

def norm(x):return min(x%1,(-x)%1)
def wings(S,rho):
    good=[(F(0),F(1))]
    for v in S:
        nxt=[(F(j,v)+rho/v,F(j+1,v)-rho/v) for j in range(v)]
        out=[]; i=j=0
        while i<len(good) and j<len(nxt):
            a,b=good[i];c,d=nxt[j]
            if max(a,c)<=min(b,d):out.append((max(a,c),min(b,d)))
            if b<d:i+=1
            else:j+=1
        good=out
    return good
def mass(g):return sum((b-a for a,b in g),F(0))
def formula(m):
    L=F(1,14);n=182*m;cnt=0;v=F(0)
    for d in range(1,13):
        z=F(m,d);J=z//1;f=z-J
        cnt+=2*ceil(z)
        v+=2*(J*(1-2*L)+max(0,f-L))/n
    return cnt,v
for m in range(1,41):
    S=list(range(1,13))+[182*m];g=wings(S,F(1,14))
    assert (len(g),mass(g))==formula(m)
    charts=[]; n=182*m
    for a in range(1,13):
        r=pow(a,-1,13)
        for sign,d in [(-1,r),(1,13-r)]:
            for j in range(ceil(F(m,d))):
                x=F(13*j+1,13*(n+d))
                t=F(a,13)+sign*x
                peak=F(14*m-d*j,n+d)
                assert min(norm(v*t) for v in S)==peak
                charts.append((t,peak))
    charts.sort()
    assert len(charts)==len(g) and all(a<=t<=b for (a,b),(t,peak) in zip(g,charts))
    if m in (1,2,6,12,24,40):print(m,len(g),mass(g))
for p in range(2,22):
    for n in range(p,5*p+1):
        # candidate maximum: exact all pair intersections of tent branches.
        # Instead verify predicted top set and emptiness just above it.
        r=F(1,p) if n%p else F(n,p*(n+1))
        S=list(range(1,p))+[n]
        g=wings(S,r)
        assert g and all(a==b for a,b in g)
        # isolated at predicted threshold implies no higher value by continuity.
        if n%p==0 and n>p:
            assert [a for a,b in g]==[r,1-r]
print("40 deep-well count and mass checks; 940 all-arity max checks")

```
