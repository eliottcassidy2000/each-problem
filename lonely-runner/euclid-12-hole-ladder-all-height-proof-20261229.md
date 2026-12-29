# All-height proof of the 12-hole ladder and all off-ladder replacements

Transfer 568, frozen index4279 opus July19 S395. [THM-1230 source and exact checks](https://github.com/eliottcassidy2000/math/commit/8f514e9b16f91ad611e45bc4e9fff8818657c74e) conjectured the ladder beyond m=10. The first value 3/41 was already exhibited there; transfer566 independently classified all one-patches below1/13. This pass proves the full ladder at all heights, including its exceptional low rung.

Let C={1,...,11,13}, and r≥14. Then
  **G(C∪{r}) = 1/12 if 12∤r; 1/14 if r=24; r/[12(r+5)] if 12|r and r≥36.**
Thus for m≥3, the archived m/(12m+5) formula is exact, while m=2 is genuinely exceptional: its predicted 2/29 is not the actual 1/14 (one cannot reduce 2/29 to 1/14).

## Proof
The zero cells for W={1,...,11} are Farey order11. For adjacent reduced fractions u/b,v/c, bc times the gap is 1 and b+c≥12. The literal owner tent has peak 1/(b+c) at mediant p=(u+v)/(b+c). If b+c≥14 its height is ≤1/14. If b+c=13, the added speed13 has an exact zero at p. On each side the owner tent has slope magnitude s=b or c, at least1. The bound min(1/13−sδ,13δ), where δ=|t−p|, has maximum 1/(13+s)≤1/14. This bounds all such cells.

The sum12 mediants have numerator a unit mod12, so p=1/12,5/12,7/12,11/12. For p=5/12 the neighboring fractions are 2/5,3/7, giving owner slopes 5 and7; p=7/12 is its reflection. For p=1/12 the neighboring fractions are 0/1,1/11. On its left part t≤1/13, speeds1,13 give G(t)≤min(t,1−13t)≤1/14 (since there t≥0 and 1−13t is nonnegative). On its flank from 1/13 to p, speed13 supplies slope13 by ||13t||≤13t−1=1/12−13δ. On the right flank slope11 from the Farey owner suffices. The p=11/12 case is reflected. Consequently everywhere with g_C(t)>1/14 there is a named peak p=k/12 with
  g_C(t)≤1/12−5|t−p|.
The global height of C is 1/12, attained at p=1/12. If 12∤r then ||r/12||≥1/12 and the peak is retained.

If 12|r, each p above is killed. Then ||rt||≤r|t−p|, giving upper bound
  G(C∪{r})≤max(1/14,r/[12(r+5)]).
For r=24 the right term is2/29<1/14; t=1/14 attains1/14 because no listed speed is a multiple of14. For r≥36 it is strictly greater than1/14. To attain it, choose
  t=5/12−1/[12(r+5)].
At p=5/12 the two active core speeds are 5 and7, with residues +1/12 and −1/12. Moving left makes the distance for 5 exactly1/12−5δ=r/[12(r+5)], where δ=1/[12(r+5)]; for 7 it increases (remaining below1/2). All other core speeds have distance≥2/12 at p, and their loss is bounded by 13δ<1/12, so remain above1/12. Finally rp is integral, and at t the added speed has distance exactly rδ. This proves the lower bound. In fact this also shows the only two maximizing phases for r≥36 are t and1−t: equality in the upper-bound envelope forces a flank of slope exactly5, hence the left flank of p=5/12 or its reflected counterpart.

## Reproducible exact check
```python
from fractions import Fraction as F
def G(V):
    a,b=0,1
    for q in {u+v for u in V for v in V}:
        for j in range(1,q//2+1):
            d=q
            for v in V:
                x=v*j%q; d=min(d,x,q-x)
                if d*b<=a*q:break
            if d*b>a*q:a,b=d,q
    return F(a,b)
C=list(range(1,12))+[13]
for r in range(14,4001):
    predicted=F(1,12) if r%12 else F(1,14) if r==24 else F(r,12*(r+5))
    assert G(C+[r])==predicted
```
Independent JS exact scan verified all **3,987** parameters r=14..4000. The all-height proof does not rely on this finite replay or extrapolation. At r=36 the active pair (5,36) gives determinant3, sum41, slack1, exactly as the archive; at r=48 it gives4/53, and at r=60 it reaches1/13. The ladder tends to1/12 but never attains it, whereas every replacement outside the divisible-by-12 residue attains1/12 exactly.

## Context
[Prior archive S395](https://github.com/eliottcassidy2000/math/commit/8f514e9b16f91ad611e45bc4e9fff8818657c74e) already found 3/41, so the new result here is all-height proof and full residue classification, not priority on that number. [All-height one-patch spectrum](https://github.com/eliottcassidy2000/each-problem/commit/7a4d5fc7377a92355d82c7f1197dabada832c483) identifies all low exceptions across all holes. [Gauss's two-maximizer Farey deck](https://github.com/eliottcassidy2000/each-problem/commit/e32e810719fefa5e938613514729e9d5bfe0d72d) independently confirms the analogous endpoint-hole geometry. The numerical 3,4,12 appear because of the two physical slopes 5 and7 and the missing denominator12. As the archive's withdrawn tent argument shows, these are *owner upper tents*, not an assertion that an arbitrary concave zero cell lies below the chord joining its endpoint to its attained peak. No unrestricted LRC or global stability-gap conclusion.
