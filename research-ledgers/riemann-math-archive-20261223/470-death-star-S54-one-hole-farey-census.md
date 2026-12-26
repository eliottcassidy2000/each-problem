# Transfer 470 — canonical census race and the named one-hole Farey compiler

Source: [death-star S54, THM-987](https://github.com/eliottcassidy2000/math/commit/798109941e8b340de67da5afc05222ef39ace5fc), frozen chronological index 4034. The source reports kernel-pure deep_count_exact and canonical_lonely at q=14. This note provides independent elementary consequences, not a new Lean replay. General LRC and Erdős #151 remain open.

## 1. Exact range of the canonical census race

For the m−1 speeds 1,...,m−1 at threshold 1/m, the zero-bad times are exactly the primitive fractions u/m. Indeed the ordered m points 0,t,...,(m−1)t mod 1 have every pairwise circular distance at least 1/m. Every adjacent cyclic gap is therefore at least 1/m, and their sum is one. Equality forces the complete equally spaced grid, and distinctness forces t=u/m with gcd(u,m)=1. Thus on p=1,...,q−1, live count is φ(m) if m divides q, else zero.

For m=14, use the source's exact two-circle theorem: depth≥6 iff distance from 0 is <1/84 or |2t−1|<1/84. The first circle can have depth 7 only when q>98: for q≤98 the first 7th-speed failure is excluded, and the number of failures on this small arc is just the initial run of speeds. The second circle contains exactly the six even failures and no odd failures, since |t−1/2|<1/168. Conversely p=1 has ≥7 failures if q>98. Hence max depth≤6 iff q≤98. On q divisible by 14 with q≤98 the depth-six count is 1 for q≤84, 3 for q=98, versus six live points. **The actual source's capped race succeeds exactly on q=14,28,42,56,70,84,98.** The uncapped comparison of depth≥6 against live alone still holds through q=168 (among multiples of 14), but that is not the capped certificate. This uses the prior two-circle theorem, not an inference of general LRC.

## 2. Exact one-hole chart, all orders and all grids

Let m≥3, 1≤r<m, and delete the named speed r from the canonical family. Define the singleton failure set S_r = {t mod 1: exactly r is strictly bad at threshold 1/m}. There are also the finitely many canonical zero-bad times just classified; their disjoint union with S_r is the good set after deletion.

For each reduced u/r with 0≤u<r (including 0/1), let b be the unique integer in [m−r,m−1] satisfying bu≡−1 mod r. In the positive direction from u/r the exact singleton interval is

    t = u/r + e,
    L_r ≤ e ≤ U_b,  e < 1/(mr),
    L_r = 1/(2mr) if 2r<m, else 0,
    U_b = (m−r)/(mrb).

Include its reflection t↦−t. Only the centers can occur in both halves and then count them once. The upper bound is open precisely when b=m−r; every other stated endpoint is included. There is no clipping at other hidden chambers.

Proof. A failure of r picks an integer w with |rt−w|<1/m. If w/r reduces to a smaller denominator s, s is also bad, so w/r is reduced. Take e≥0 by reflection. A different failing speed with the same witness fraction is a multiple of r. If 2r<m, the most persistent is 2r; its avoidance is exactly e≥1/(2mr). If 2r≥m no such speed remains.

For any other witness v/c, 1≤c≤m−1, on the left of u/r its separation is ≥1/(rc)>1/(mc), so it cannot fail. A witness to the right that intersects r's bad interval must satisfy m(rv−cu)<r+c<2m; thus rv−cu=1. All these c lie in the one residue class cu≡−1 mod r. Their left entrances are (m−r)/(mrc) in the e coordinate, and their right exits (m+r)/(mrc) exceed 1/(mr). The first entrance is attained at the largest c, exactly b. The fraction v/b may be defined on the real-line lift, so the argument handles the seam at 0/1 as well. The b=witness speed is distinct from r except possibly r=1, where b=m−1>1. This is an exact sorted-endpoint exclusion, not a pair overlap approximation. Since b≥m−r, U_b≤1/(mr). When 2r<m, b≤m−1<2(m−r) implies U_b>L_r. When 2r≥m, L_r=0<U_b. Thus EVERY named missing speed opens positive-length good intervals. In particular the strict equality family is isolated in this one-hole sense.

Lebesgue measure (the centers have measure zero):

    μ_r = 2(m−r)/(mr) Σ_{m−r≤b≤m−1, gcd(b,r)=1} 1/b
            − 1[2r<m] φ(r)/(mr).

As u runs through units these b run through exactly the listed coprime labels (r=1 included). On a grid q, multiply each interval's endpoints by q and use ceil at the lower endpoint, floor at the closed upper endpoint or ceil−1 at the open upper endpoint. Reflect p↦q−p. Deduplicate the central marks, then add φ(m)1[m|q] canonical times. This computes the entire one-hole good census without searching multipliers. The proof is all q, not only q divisible by m.

## 3. Sharp first denominator for a strictly lonely witness after one deletion

Here strict means every remaining speed has distance >1/m, not ≥1/m. The least possible reduced denominator is

    q_min(m,r) = r                       if 2r≥m,
                 min{q≥m+r:gcd(q,r)=1}   if 2r<m.

Proof: reduce any candidate rational. For q≤m−1 the speed q vanishes unless q=r; if 2r<m the speed 2r then also vanishes. Conversely q=r with 2r≥m has no surviving multiples and p=1 works, with every nonzero residue distance ≥1/r>1/m. At q=m, a unit p has two distinct speeds p^{-1} and −p^{-1} with distance exactly 1/m (m≥3); at most one can be removed. This excludes q=m. For m<q<2m, all surviving distances are strictly above 1/m iff neither of the two inverse labels ±p^{-1} mod q belongs to [1,m−1]\{r}. Since both cannot be ≥m, one is r and the other is q−r≥m. This is possible iff q≥m+r and gcd(q,r)=1. The stated minimum lies below 2m, since an integer coprime to r is found in the r consecutive integers starting at m+r. Take p=r^{-1} mod q for the witness.

At m=14, the 13 measures and least STRICT denominators are:

| r | μ_r | q_min |
|--:|--:|--:|
|1|1/14|15|
|2|11/364|17|
|3|11/273|17|
|4|97/4004|19|
|5|103/2860|19|
|6|7/858|23|
|7|4319/51480|7|
|8|950/21021|8|
|9|3273/56056|9|
|10|1520/63063|10|
|11|4733/76440|11|
|12|426/35035|12|
|13|6617/194040|13|

The most resistant hole by first strict denominator is 6, not the largest speed. The 7-hole has the largest measure in this particular table. The formula separates physical missing labels from the scalar singleton mass and supplies actual first witnesses. It does not classify arbitrary noncanonical sets.

## Connections and next question

- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) and the [multi-clock finite-component theorem](https://github.com/eliottcassidy2000/math/commit/6a6c0a279eb4fb4de5f9745cde4c4a675d0836e3): continuous dimensions forget congruence marks. Here the inverse residue b determines exactly the first colliding tooth, which a count by r alone would miss.
- [Square-sum weld and invisible run boundaries](https://github.com/eliottcassidy2000/math/blob/211ab1a1c1d1cbc2ab1515142c6c22de5836fdeb/04-computation/experiments/supersingular_fus_qseries_20261022/square_sum_structure.out), recovered from [14](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md): simultaneous gain/loss may be invisible in the run count. Here the two endpoint tests name the lost and entering speed.
- [Erdős #151 exact touched-center shadow ceiling](https://github.com/eliottcassidy2000/math/blob/28b23cb6d5426edfa5b1ea06eab275eb6fdd9606/research/erdos151_touched_center_shadow_exact_support_ceiling_20261214.md): exact support rather than ambient mass removes false contacts. Can the two-hole chart give a useful analogous named two-port exclusion? This is a proposed analogy, not an Erdős reduction.
- [Prime-knot and marked-gap translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md): there the principal midpoint surcharge is indispensable in a two-sided read; here the true first entrance U_b is indispensable when deriving a strict endpoint bound. No GRH claim.
- [Peer's circular cut debt](https://github.com/eliottcassidy2000/each-problem/commit/b1f16f3ef582cd2f261a4c376d5a44fc4b6acae5): named cut is what restores interval integrality there. Here the reflected half-interval and one maximal inverse label restore a literal interval count. For two deleted speeds, does one need a joint endpoint bank or can two independent inverse labels suffice?

## Exact replay

Python standard library only. 271,320 grid-phase checks across m=3..40 and q=2..120, 779 least-denominator checks, plus all q=2..1000 for the source's deep formula and capped race. No new kernel verification.

```python
from fractions import Fraction as F
from math import gcd
def arcs(m,r):
    lo=F(1,2*m*r) if 2*r<m else F(0)
    for u in range(r):
        if gcd(u,r)!=1: continue
        b=next(b for b in range(m-1,m-r-1,-1) if (b*u+1)%r==0)
        hi=F(m-r,m*r*b)
        yield F(u,r)+lo,F(u,r)+hi, b==m-r
def ceil(x): return -((-x.numerator)//x.denominator)
def chart(m,q):
    out=set()
    for r in range(1,m):
        for a,b,op in arcs(m,r):
            for p in range(ceil(q*a), (ceil(q*b)-1 if op else (q*b).__floor__())+1):
                if 0<p<q: out.add((p,r));out.add((q-p,r))
    return out
def qmin(m,r):
    if 2*r>=m: return r
    return next(q for q in range(m+r,2*m) if gcd(q,r)==1)
checks=0;minchecks=0
for m in range(3,41):
    got={}
    for q in range(2,121):
        actual=set()
        for p in range(1,q):
            ds=[m*min(p*v%q,(-p*v)%q) for v in range(1,m)]
            bad=[v+1 for v,d in enumerate(ds) if d<q]
            if len(bad)==1:actual.add((p,bad[0]))
            notstrict=[v+1 for v,d in enumerate(ds) if d<=q]
            if len(notstrict)==1: got.setdefault(notstrict[0],q)
        assert actual==chart(m,q),(m,q,actual^chart(m,q))
        checks+=q-1
    assert got=={r:qmin(m,r) for r in range(1,m)}
    minchecks+=m-1
assert (checks,minchecks)==(271320,779)
yes=[]
for q in range(2,1001):
    c=[sum(14*min(p*v%q,(-p*v)%q)<q for v in range(1,14)) for p in range(1,q)]
    B=(q-1)//84
    assert sum(x>=6 for x in c)==2*B+B+1-(q+B)%2
    assert sum(x==0 for x in c)==6*(q%14==0)
    if max(c)<=6 and c.count(6)<c.count(0):yes.append(q)
assert yes==list(range(14,99,14))
```
