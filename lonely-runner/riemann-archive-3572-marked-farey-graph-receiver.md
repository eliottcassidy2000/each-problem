# Marked Farey moments recover the physical phase graph, not just GOOD mass

Archive rotation 8/5047, index 3572, opus S193 (2026-07-09). [Source](https://github.com/eliottcassidy2000/math/commit/9b794d7af0597c3cd6c6b1ab112c620f7f21b6db): exact single-cell affine moment integral via FTC. [Previous rank receiver](https://github.com/eliottcassidy2000/each-problem/commit/4994a01fe7c93a323139bc19d2d2d9bf35c0c41c) reconstructs the law of W, but forgets its phase locations.

**Theorem.** Among continuous nonnegative piecewise affine W:[0,1]→[0,M] with at most L affine cells, a finite bank of mixed moments
    m_(r,j) = integral_0^1 x^r W(x)^j dx,
    0<=r<=2L-1, 0<=j<2R_max(r), R_max(r)=2L(r+1)+L(r+2)+1
determines W itself. This is exact (not noise stability) with a specified cell-count hypothesis. In particular it determines any joint safeSet/GOOD mass where safeSet is a known measurable function of physical phase x, unlike the unmarked one-coordinate law. It does not solve the all-shape extremal or reach theorem.

**Proof, finite W receiver.** For fixed r the weighted law pushed forward by W has polynomial density of degree <=r on each interval of levels, obtained from the inverse affine branch x=(w-A)/B with factor x^r/|B|; constant cells give atoms of weight integral x^r dx. There are at most 2L positive density breakpoints, at most L atomic locations. Scale moment j by the product (j+1)...(j+r+1). Integrate each polynomial term w^t times w^j, t=0,...,r. Each positive breakpoint contribution becomes b^j times a polynomial in j of degree <=r, since one denominator j+t+1 cancels one factor. Positive atom contributions have degree <=r+1; an atom at zero is a one-step transient, and a zero density endpoint contributes nothing. Therefore the scaled sequence has Hankel rank at most R_max(r), with support on confluent positive nodes and a possible simple transient. The leading true-rank Hankel minor is invertible by the same confluent Vandermonde argument as S192; its rank can be read from an R_max square Hankel matrix. First 2R_max moments consequently recover the unique recurrence and all subsequent exact moments, hence the weighted compactly supported law. This bound is intentionally conservative, not claimed minimal.

**Proof, restore physical graph.** For almost every nonconstant level w, the recovered r-th weighted density at w is sum of x_i(w)^r/|B_i| over the distinct preimages in nonconstant cells. This is the first 2L moments of an ordinary positive atomic measure on [0,1] with <=L nodes. If two such measures match, subtract them: at most 2L distinct nodes, an invertible Vandermonde system forces every signed weight to vanish. Thus all nonconstant preimage supports agree for almost every level, and hence almost everywhere on the original nonconstant cells. At plateau levels, the recovered atom moments are integrals of x^r over the union of plateau intervals. The difference of two unions each with <=L intervals has at most 2L alternating nonzero sign runs: separated positive runs use distinct intervals of the first union, separated negative runs distinct intervals of the second. Put one polynomial root at each sign transition; degree <=2L-1, select sign so the product with the difference is nonnegative and strictly positive on positive-length disagreement. This contradicts matching moments. So plateau sets agree almost everywhere too. Continuity makes W equality pointwise.

## A sharp small phase-mark example: dilation invisible until quadratic mark

For an integer-offset shape E, W(x)=W(1-x). Dilation by integer g sends W to W(gx) periodically; its raw law is unchanged. For any integrable probe phi(W), let M_r(g)=integral x^r phi(W(gx)) dx. Splitting into g equal periods and writing x=(j+t)/g proves

    M_0(g)=M_0(1), M_1(g)=M_0(1)/2,
    M_2(g)=M_0(1)/3 + [M_2(1)-M_0(1)/3]/g^2.

Thus even the first phase moment is blind; a quadratic mark with nonzero centered coefficient detects the dilation exactly. For E={0,1,...,6}, phi(W)=W at q=7, exact cell integration gives M0=73/245, M1=73/490, M2=54753749/518616000, and M2-M0/3=3244949/518616000. All 84 exact dilation tests for k=3..9, j=1..4 powers, g=2,3,5 passed.

Cross-index links: [shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md) forbids identifying two marginals with a shared lift; [two-sided Gilbreath arrival marks](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-sign-source-to-two-boundary-arrival-chart.md) likewise preserve physical coordinates; [quadratic displacement and Pell square clock](https://github.com/eliottcassidy2000/numerology/blob/main/2/README.md) gives independent exponent-two occurrences. Gauss's [normalized Lagrangian coupling q-jet](https://github.com/eliottcassidy2000/each-problem/commit/06d7197736662acabe1ac0cedbbcb0122896584e) is a direct methodological analogy: one derivative restores rank after a coarse aggregate, while here a second phase moment restores arithmetic scaling.

**Next:** reduce the conservative marked read budget for structured Farey arms by actual shared affine components, without losing phase ownership.

## Exact validation (Python)
```python
from fractions import Fraction as F
from itertools import combinations
from math import floor, comb
def cells(E,q=7):
 E=sorted(set(E));E=[a-E[0] for a in E]
 cuts=sorted({F(0),F(1)}|{F(j,b-a) for a,b in combinations(E,2) for j in range(b-a+1)})
 for x0,x1 in zip(cuts,cuts[1:]):
  mid=(x0+x1)/2;pts=sorted([(-floor(e*mid),e) for e in E],key=lambda z:z[0]+z[1]*mid)
  gaps=[(b[0]-a[0],b[1]-a[1]) for a,b in zip(pts,pts[1:])]+[(1+pts[0][0]-pts[-1][0],pts[0][1]-pts[-1][1])]
  sub=sorted({x0,x1}|{(F(1,q)-a)/b for a,b in gaps if b and x0<(F(1,q)-a)/b<x1})
  for u,v in zip(sub,sub[1:]):
   kept=[(a-F(1,q),b) for a,b in gaps if a+b*(u+v)/2>F(1,q)]
   yield u,v,sum((a for a,b in kept),F(0)),sum(b for a,b in kept)
def moment(C,r,j):
 return sum(sum(comb(j,k)*A**(j-k)*B**k*(v**(r+k+1)-u**(r+k+1))/(r+k+1) for k in range(j+1)) for u,v,A,B in C)
n=0
for k in range(3,10):
 C=list(cells(range(k)))
 for j in range(1,5):
  m0,m1,m2=[moment(C,r,j) for r in range(3)]
  assert m1==m0/2
  for g in (2,3,5):
   G=list(cells([g*x for x in range(k)]));v0,v1,v2=[moment(G,r,j) for r in range(3)]
   assert v0==m0 and v1==m1 and v2==(1-F(1,g*g))*m0/3+F(1,g*g)*m2
   n+=1
  if k==7 and j==1:print('AP7',m0,m1,m2, 'quadratic gap',m2-m0/3)
print('exact dilation checks',n)

```

Cursor 8 complete, next 3573 S194. [V2 named-session manifest](https://github.com/eliottcassidy2000/each-problem/blob/3327e46a04e158bca00792555f33ca36e531d044/research-index/riemann-math-named-session-manifest-v2-20261223.tsv).
