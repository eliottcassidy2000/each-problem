# Transfer 2381 — a literal resonant ray with a linear discrepancy

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53624 (KPS S17). Use its anchored seven-sector missing histogram p_j and plateau Phi=p0+p1/7; Delta=p0(E' union {w})-Phi(E'). This is not a general LRC(14) proof.

**Theorem.** For M>=3 put E'={0,1,2,M,M+1,M+2}, w=2M. As M tends to infinity,
p1(E') -> 25/196, p0(E' union {w}) -> 1/28, and w Delta = (12/343)M+O(1). Thus the unbounded-resonance objection has a certified positive slope on one explicit infinite primitive family, not just a growing numerical example.

Proof: write y={Mx}. The six-sector demand including the anchored zero is read by floor(7{a*y+b*x}) for forms (a,b)=(0,1),(0,2),(1,0),(1,1),(1,2), and appended (2,0). Conditional on y, x takes the equally spaced M points (j+y)/M, j=0,...,M-1. For fixed y, the label of a form has at most 7b cuts on the x circle. Their sum here is 42, so any event depending on the labels is a union of at most 21 cyclic intervals (or the entire circle). Its grid mass differs from its length by at most 21/M: an interval's grid count differs from M times its length by at most one. This bound holds uniformly in y apart from null boundary coincidences. Integrate over y to compare the physical ray with the independent flat torus. The exact torus histogram for E' is (0,25/196,9/28,59/196,5/28,13/196,1/196), for E'+w it is (1/28,13/56,251/784,93/392,55/392,3/98,3/784). Subtract 25/1372 from 1/28 = 49/1372 to obtain 6/343; multiply by 2M. In particular p0 is small even as wDelta diverges. Purely absolute error is bounded: |Delta-6/343|<=24/M. The base cannot hit all sectors because it has just five nonzero entries.

Exact integration: partition the unit square by the lines a*y+b*x=j/7. Sweep vertical strips split at pairwise line intersections and vertical walls. Inside a strip, consecutive line graphs delimit a constant-label cell; its area equals width times midpoint height. The following rational replay reproduces both histograms.

```python
from fractions import Fraction as F
def torus(forms):
    # Each form is a*y+b*x; x,y in [0,1).
    lines={(F(0),F(0)),(F(1),F(0))}
    cuts={F(0),F(1)}
    for a,b in forms:
        if a==0:
            cuts.update(F(j,7*b) for j in range(1,7*b))
        else:
            for j in range(7*(a+b)+1):
                u,v=F(j,7*a),F(-b,a)
                if u>=0 and u+v<=1: lines.add((u,v))
    for u,v in lines:
        for s,t in lines:
            if v!=t:
                x=(s-u)/(v-t)
                if 0<x<1: cuts.add(x)
    cuts=sorted(cuts); out=[F(0)]*7
    for l,r in zip(cuts,cuts[1:]):
        x=(l+r)/2
        ys=sorted({u+v*x for u,v in lines if 0<=u+v*x<=1})
        for p,q in zip(ys,ys[1:]):
            y=(p+q)/2
            hit={0}|{int(7*((a*y+b*x)%1)) for a,b in forms}
            out[7-len(hit)]+=(r-l)*(q-p)
    assert sum(out)==1
    return out
```

```python
f=[(0,1),(0,2),(1,0),(1,1),(1,2)]
assert torus(f)==list(map(F,['0','25/196','9/28','59/196','5/28','13/196','1/196']))
assert torus(f+[(2,0)])==list(map(F,['1/28','13/56','251/784','93/392','55/392','3/98','3/784']))
```

Archive connections:
- https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122 — mac-mini-2026-06-27-S63: the covering-bound cap is a pair-normalized Pascal mass (HYP-3092 + reflection + web) -- cap_k=C(k+1,2)/91 (2nd factorial moment of block-occupancy), margi
- https://github.com/eliottcassidy2000/math/commit/c3e09e1720b0e3a70eb8d8fc5f8d7f6295d17824 — mac-mini-2026-07-06-S10: close-out -- (A)-subsumption preprint-free (elementary L/2N rate) + LRCTorusRate.lean green; the tail reduces to one finite census; HYP-4342
- https://github.com/eliottcassidy2000/math/commit/06c3b6a5ab76114021cc6949c859e2867dba9fa7 — klein-2026-07-13-S276: van der Corput O(k) bound CONFIRMED — Error·w ≤ 0.61·R(E',w) ≤ 0.61(k−1), Σe'-independent (resonance sum caps each offset at O(1) via Denjoy-Koksma + couplin
The pair-normalized cap counts occupancy, while the resonance estimate needs labels. The elementary torus-rate lens can be sharpened on this one ray by counting literal interval boundaries. The van der Corput lens isolates the nonuniform dependence on scale. These are finite-dimensional physical sector bounds, not prime distributions.