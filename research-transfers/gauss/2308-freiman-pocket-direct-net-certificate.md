# Transfer 2308 — Direct translation-invariant net bound for the full small-excess pocket

Source https://github.com/eliottcassidy2000/math/commit/27e22cc9761a662249cfe5d0e0fe60cca7600db3 (HYP-2638). Assume the standard Freiman 3k−4 theorem: any k-point integer set with excess |E+E|−(2k−1)≤k−3 lies in an AP of length k+excess. Normalize (subtract minimum and divide gcd of differences), so E⊂[0,2k−4], includes0, gcd1. The *anchored seven-sector cover is not invariant under translation*, as THM-536 documents; however the maximum circular gap functional is. Instead of using the weaker anchored upper bound we directly count bad (1/7-net) mass across the whole Freiman pocket, including translated and dilated shapes.

Exact outcomes, k, number of normalized forms, maximum bad mass, best positive-excess mass and witness:
- 8, 225, 44/735, 62/2205 at (0,1,3,4,5,6,7,10).
- 9, 620, 47/294, 169/1470 at (0,2,4,6,7,8,10,12,14).
- 10, 1644, 11/49, 53/294 at (0,1,2,3,4,5,6,7,8,16).
- 11, 4454, 824/2205, 1363/4410 at (0,2,3,4,5,6,7,8,9,10,12).

Every maximum is uniquely attained by AP in primitive normal form. The 6,943 evaluations use exact integer divisions; no sector-label assumption. Each reported maximum is safely below its corresponding archived sector cap. The proof is finite conditional on the classical 3k−4 theorem, not an estimate for larger excess.

Reproducible code:
```python
from itertools import combinations,pairwise
from math import gcd,lcm
from fractions import Fraction as F
for k in (8,9,10,11):
    V=2*k-4
    L=lcm(*(7*d for d in range(1,V+1)))
    B=sorted({0,L}|{j*L//(7*d) for d in range(1,V+1) for j in range(1,7*d)})
    P=[([e*(a+b)%(2*L) for e in range(V+1)],b-a) for a,b in pairwise(B)]
    cnt=0; ans=[]
    for tail in combinations(range(1,V+1),k-1):
        E=(0,)+tail
        ex=len({a+b for a in E for b in E})-(2*k-1)
        if gcd(*E)!=1 or ex>k-3:continue
        cnt+=1; z=0
        for p,w in P:
            r=sorted(p[e] for e in E)
            if 7*(r[0]+2*L-r[-1])<=2*L and all(7*(b-a)<=2*L for a,b in pairwise(r)):z+=w
        ans.append((F(z,L),E,ex))
    best=max(x[0] for x in ans)
    assert [E for z,E,ex in ans if z==best]==[tuple(range(k))]
    print(k,cnt,best,max(z for z,E,ex in ans if ex>0))
```
Every possible gap-order or threshold crossing lies among B, because an endpoint denominator divides 7d with d the difference between two offsets. Midpoints exactly decide the whole open chamber. This uses physical order rather than a lossy sector histogram; it establishes AP extremality in the stated small-excess pocket, not global rearrangement or LRC14.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf — kind-pasteur-2026-03-22-S20br: Burnside FIXED -- A000568 exact, theorem: Fix=0 iff even cycle
- https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7 — opus-2026-03-15-S72b: Walsh-β₁ connection + β₁≤1 investigation
- https://github.com/eliottcassidy2000/math/commit/e1f0fa77720e8a3769b85a92df4ed01ababcd54b — mac-mini-2026-06-22-S41: close -- THREE observer-categories (fineness hierarchy under affine group); tiling=observer-relative/tournament=observer-blind; resolves broken H-analogy; 
