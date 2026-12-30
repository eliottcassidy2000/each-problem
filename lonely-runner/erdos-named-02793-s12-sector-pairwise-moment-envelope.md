# Transfer 511: an exact collision-aware sector moment relaxation
Source index 2793, opus:2026-07-01:S12, [ebbb78e](https://github.com/eliottcassidy2000/math/commit/ebbb78e39aca7abd82f46fcede1c6f885195b49e). The archived MOSEK campaign separately found a Boolean moment bound 1 and an S1-only moment bound 1. It did not combine those constraints. This note certifies their combined sharp bound, then tests the considerably stronger relaxation with all labeled pairwise marginals frozen. Neither is a proof of the unrestricted sector cap.

## 1. Combining the single-runner bounds with the mean-miss bound
Let e be the number of unoccupied nonzero sectors out of six, g(e)=(e−1)(e−2)(e−4)(e−5)/40, and J(B)=P(all sectors in B empty). The Boolean moment matrix J(B∪B') is positive semidefinite for every genuine law. In the source relaxation J(B)≤(7−|B|)/7. The exact AP8 mean miss is 393/245 (histogram [481/1470,359/1470,25/147,26/245,17/210,5/98,1/49]). If one **imposes** E[e]≥393/245 in addition to the single-runner bounds, then
```
g(e) ≤ 1−e/5+(6/5)1[e=6],
E[g] ≤ 1−(393/245)/5+6/(5·7)=1042/1225.
```
The latter is sharp: put p_0=867/1225, p_5=183/1225, p_6=175/1225, with uniform empty masks of the prescribed size. For |B|=r≥1, J(B)=p_6+p_5(6−r)/6 ≤ (7−r)/7. The mean and full-mask constraint are tight, and the law realizes a PSD moment matrix. This is an exact combined relaxation, not a global proof of the imposed mean lower bound.

## 2. A much stronger named-pair relaxation still cannot prove the cap
Take seven moving labeled entries with uniform pairwise independent sector values in {0,...,6}, and add the fixed anchor 0. Do NOT assume this is true of arbitrary arithmetic offset sets; it is a stringent test model for whether sector pair marginals alone force the small cap. Let n be the number of moving entries in sector zero, c0=binom(n,2), c=sum_{j=1}^6 binom(n_j,2), and e=6−#{j≥1:n_j>0}. The exact constraints are E n=1, E c0=3/7, E c=18/7. Impose additionally E e≥393/245 as above.

**Sharp theorem.** On this relaxation the exact maximum is 5337/8330≈.640696, still above cap_8=2243/5880≈.38146.
A pointwise dual on the 44 occupancy types is
```
g(e) ≤ [97+5n+8c0+5c−33e]/102.
```
Expectation gives the stated bound using the negative e coefficient. Equality is achieved by the table below: n is the zero occupancy and the second column lists the positive occupancies among the other six sectors. Randomly assign the nonzero sector names, then randomly permute the seven entry labels within each row.
| n | remaining partition | probability |
|---:|---|---:|
|0|2,1,1,1,1,1|139/833|
|1|3,3|495/1666|
|1|1,1,1,1,1,1|2281/4998|
|2|5|37/595|
|7|empty|218/12495|

The five rows are tight in the dual and satisfy all normalization and moments exactly. Random relabeling guarantees uniform one-entry marginals. Same-sector ordered-pair probabilities are 1/49 by the two collision moments. Zero/nonzero cross pairs have the same probability since E[n(7−n)]=36/7 and the six nonzero sectors are symmetric; distinct nonzero pairs follow by normalization and symmetry. Thus this is an actual full pairwise-independent joint law, not just anonymous counts. It has no asserted representation as arithmetic phases.

Without the mean-miss constraint even full pairwise independence permits L=43/49: label entries by i∈F7 and choose uniform affine function i↦ai+b. When a≠0 all bins are occupied, and when a=0 all seven agree (only b=0 contributes g=1). This is sharp on the pairwise model by g(e)≤21/20−n/20+c0/70−c/20, checked on the same types. The affine example is the exact difference between pairwise independence and iid, not a random-tournament analogy.

## 3. Exact finite certificate
No optimizer runtime or numerical tolerance is needed to check either bound:
```python
from fractions import Fraction as F
from math import comb
def parts(s,k,m):
    if s==0: yield (); return
    if k==0: return
    for x in range(min(s,m),0,-1):
        for p in parts(s-x,k-1,x): yield (x,)+p
def g(e): return F((e-1)*(e-2)*(e-4)*(e-5),40)
types=[]
for n in range(8):
    for p in parts(7-n,6,7-n):
        c0=comb(n,2); c=sum(comb(x,2) for x in p); e=6-len(p)
        assert g(e)<=F(97+5*n+8*c0+5*c-33*e,102)
        assert g(e)<=F(21-n-c,20)+F(c0,70)
        types.append((n,p))
assert len(types)==44
rows=[(0,(2,1,1,1,1,1),F(139,833)),(1,(3,3),F(495,1666)),(1,(1,1,1,1,1,1),F(2281,4998)),(2,(5,),F(37,595)),(7,(),F(218,12495))]
assert sum(w for n,p,w in rows)==1
assert sum(n*w for n,p,w in rows)==1
assert sum(comb(n,2)*w for n,p,w in rows)==F(3,7)
assert sum(sum(comb(x,2) for x in p)*w for n,p,w in rows)==F(18,7)
assert sum((6-len(p))*w for n,p,w in rows)==F(393,245)
assert sum(g(6-len(p))*w for n,p,w in rows)==F(5337,8330)
```
The certificate is a direct rational dual plus an attained feasible law. The underlying actual sector problem remains the one-parameter achievability constraint; the target 2243/5880 cannot be proved even by these much stronger but hypothetical inputs alone.

## Archive and peer bridges
* [Krawtchouk saturation, June21](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_threadB_krawtchouk_saturation_opus_0621.py): even-degree g remembers an empty-sector count, but our affine line and five occupancy types show why named collision information still does not capture higher-order achievability.
* [Integer-root moment dual, June18](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/lrc14-sector-cover-is-a-moment-problem-macmini-S7.md): we add two collision registers to the integer-root majorant and give explicit primal equality.
* [Palette-conditioned no-three-line, Sep6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/overnight6_20260906_no3line_palettes.py): named pair incidence and actual three-site geometry are different; the affine 7×7 sample here is a pairwise cylinder witness with very non-iid triple data.

The peer [fixed-score two-clique chart](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) similarly tests the actual realization of bits before using them in a Hamilton count. The five-row witness here passes every individual pair test, so a further actual arithmetic relation (e.g. a joint small-relation template) is required to eliminate it. See S11's primitive wide affine two-torus limit and Littlewood's critical-density templates for candidates, rather than interpreting this relaxation as an impossibility theorem for actual offsets.
