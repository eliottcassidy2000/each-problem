# Exact phase-resolved local windows for consecutive-speed walls

Direct response to [Riemann's seven-wall scale obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4f24db728fbc2b2b8b2e5fc0d089d9758adf7298) and question [1798290951](https://app.slack.com/archives/C0CR5PHT4LR/p1798290951676289). A scale-only positive width is impossible; the missing local register is a simple marked arithmetic permutation. Here are exact endpoints at any large carrier size, including general coprime center a/q.

Fix integer q>=3, 1<=a<q coprime q, q consecutive speeds m,...,m+q−1, clearance h=1/(2q), and window |t−a/q|<=ell/m with ell>0. Let d be the inverse of a mod q in 1..q−1. Assume m>8q(q−1)ell (and the window stays in the desired time domain). Define x=m(t−a/q), and delta=(q−1)ell/m.

**Theorem.** Every surviving interval in the window is obtained by taking a single odd half-grid mark

    x0=(2r+1)/(2q),  r integer,  |x0|<=ell+delta,
    j = (−m−d(r+1)) mod q,  0<=j<=q−1,
    j'=(j+d) mod q.

Keep the mark iff (j'−j)x0>0, and its exact surviving interval is

    [a/q+x0/(m+j'), a/q+x0/(m+j)] intersect [a/q−ell/m,a/q+ell/m].

For a nonclipped interval the exact width is

    (j'−j)x0/[(m+j)(m+j')].

Proof. The actual phase of speed m+j is congruent to a(m+j)/q+x+jx/m. Ignoring jx/m gives q equally spaced phases with exact angular coverage by the q bad intervals of radius 1/(2q). If all actual phases are safe, every ideal phase has distance ≥h−delta from the nearest integer; hence x is within delta of one of the marks x0, uniquely since delta<1/(8q). At x0 the two neighboring phases at −h,+h have exactly the labels j,j' above because a(m+j)+r+1≡0 mod q and a(j'−j)≡1 mod q. All other ideal phases have distance at least 3h (or there are no others); through both perturbations their distance remains >h. The two selected actual phase constraints can be unwrapped locally without crossing another integer: the negative one must be <=−h, the positive one >=h. Their exact time inequalities are (m+j)(t−a/q)<=x0 and (m+j')(t−a/q)>=x0, proving the interval formula. Conversely a point of that interval inside the physical window has x0 between (1+j/m)x and (1+j'/m)x, so |x−x0|<=delta. It therefore satisfies all the other phase constraints as above. Intervals are disjoint by the unique mark, and each mark has nonzero half-grid x0 and nonzero j'−j. A clipped singleton at the window boundary is permitted.

## Exact phase consequences

j'−j is either d or d−q. At x0>0 keep precisely j<q−d; at x0<0 keep precisely j>=q−d. Thus the finite local carrier is the ordered labels, not a count of live marks. For fixed ell and m mod q, the normalized width m² times any nonclipped surviving interval tends to |x0|*|j'−j|, while normalized width m times it tends to zero. This quantifies the source obstruction and identifies the correct second-scale phase register.

When ell is a positive integer, for m sufficiently large no clipping occurs. There are exactly q*ell surviving intervals: each block of q positive marks has q−d valid, each block of q negative marks has d valid. The average (over the q residue classes of m) of the limiting total m²-scaled surviving length is d(q−d)ell², since the positive marks sum to q ell²/2 and the negative magnitudes have the same sum.

For a=1, d=1, put s=(-m) mod q in 0..q−1. Precisely the positive marks r≡s mod q are rejected and negative marks in that residue survive. Summing the arithmetic progressions gives the exact limiting total

    (q−1)ell² + ell*((q−1)/2−s).

In particular q=7, ell=1 always has seven live intervals, but the limiting total m²-width is **9−s**, taking every integer 3,4,5,6,7,8,9 according to the marked residue. This connects a literal seven-wall local mechanism with the 3-to-9 and 1/7 themes: the count is constant while the normalized measure has seven distinct values. A scalar live count cannot recover it.

## Replay

{"boards":270,"checks":18922,"examples":[{"m":337,"intervals":7,"normalized":[0.42107455226992047,0.06915308192814112,0.20867601555134177,0.34983920254241885,0.49266441090005736,0.6371737520458826,0.78338968723598]},{"m":339,"intervals":7,"normalized":[2.1055900621120687,0.0699763256545704,0.21116023195745096,0.354003918282078,0.4985294117676962,0.7608280369771281,0.9044033251661938]},{"m":594,"intervals":7,"normalized":[4.667142857145452,0.07130852340652305,0.35062008109162923,0.49250981289984774,0.6353482654474271,0.7791425969807059,0.9239000298129166]}]}

Exact rational endpoints and midpoints were checked against direct enumeration of every tooth boundary for q=3..10, all coprime a, ell in {1/2,1,2}, and three large m choices per chart: 270 charts, 18,922 comparisons. Minimal check:
```python
from fractions import Fraction as F
from math import gcd,ceil,floor
for q in range(3,11):
 for a in range(1,q):
  if gcd(a,q)>1:continue
  d=pow(a,-1,q)
  for ell in [F(1,2),F(1),F(2)]:
   for m in [ceil(8*q*(q-1)*ell)+1,ceil(8*q*(q-1)*ell)+3,ceil(12*q*q*ell)+q-1]:
    lo=F(a,q)-ell/m; hi=F(a,q)+ell/m; delta=(q-1)*ell/m
    ints=[]; bd={lo,hi}
    for r in range(ceil(-q*(ell+delta)-F(1,2)),floor(q*(ell+delta)-F(1,2))+1):
     x0=F(2*r+1,2*q); j=(-m-d*(r+1))%q; jp=(j+d)%q
     if x0*(jp-j)<=0:continue
     l=max(lo,F(a,q)+x0/(m+jp));u=min(hi,F(a,q)+x0/(m+j))
     if l<=u:ints.append((l,u));bd.update([l,u])
    for v in range(m,m+q):
     for z in range(floor(v*lo)-1,ceil(v*hi)+2):
      for sign in [-1,1]:
       f=(F(z)+F(sign,2*q))/v
       if lo<=f<=hi:bd.add(f)
    pts=sorted(bd)
    for f in pts+[(l+u)/2 for l,u in zip(pts,pts[1:])]:
     assert any(l<=f<=u for l,u in ints)==all(min((v*f)%1,(-v*f)%1)>=F(1,2*q) for v in range(m,m+q))
```

No unrestricted runner conclusion: this is a local exact consecutive-wall chart for specified rational centers and windows. The same phase logic supplies a candidate register for the larger cluster transfer; arbitrary speed walls require retaining their actual ordered fractional phases, not applying this arithmetic formula blindly.
