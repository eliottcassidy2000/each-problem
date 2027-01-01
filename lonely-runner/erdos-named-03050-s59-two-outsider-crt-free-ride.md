# Transfer 768: two outliers on a dilated ten-AP never enter the gap

Source [mac-mini July 5 S59](https://github.com/eliottcassidy2000/math/commit/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9), logical index 3050, and [actual AP-base verification script](https://github.com/eliottcassidy2000/math/blob/ff37ce6f3355d60a839fe7d5fccfb1ed8986c1c9/04-computation/lrc14_apbase_rigidity_macmini_S59.py) read in full. The source treats one outsider of a dilated 11-AP. The extension below admits two outsiders which need not each be coprime to the dilation, preserving their joint gcd.

**Theorem.** Let b>=11 be odd, c>=2, and W=c*{1,...,b-1} union {X,Y}, with distinct positive integer speeds and gcd(c,X,Y)=1. If neither X nor Y is a multiple of bc then M(W)=1/b. If one is bc*k (k>=1), then M(W)>=k/(bk+1)>=1/(b+1). Thus for b=11 (12 runners), every such primitive W has M>=1/12>2/25. This does not cover c=1 nor arbitrary cores.

## Proof of the shared CRT free ride

At t=j/(bc) with gcd(j,b)=1, the base AP has clearance exactly 1/b. First use j=1+b*l for l=0,...,c-1. For outsider V, let g=gcd(V,c), D=c/g, v=V/g. Its phase runs over D equally spaced points of the circle, each repeated g times, because gcd(v,D)=1. If D=1, the outsider is c*v, and it is safe unless b|v (the expressly excluded multiple of bc). If D>=2, the strict bad arc has length 2/b. The number of bad points is at most ceil(2D/b), including all boundary cases (the arc is open). For D=2 the fraction is <=1/2. For D=3,4,5,6 it is <=1/3 by direct calculation using b>=11, and for D>=7 use ceil(2D/b)<=2D/11+1<=D/3. Hence whenever at least one outsider has D>=3 or one has D=1, the combined bad fraction is <1 (unless both D=1, impossible by primitivity and c>=2). There is a common safe lift.

The remaining case is both D=2. Then gcd(c,X)=gcd(c,Y)=c/2, so gcd(c,X,Y)=1 forces c=2. Both outsiders are odd. Use the larger unit numerator bank modulo 2b (all odd j coprime to b). A nonunit outsider cannot hit the odd bad residues ±1, and a unit outsider forbids exactly two such j. There are at least six units since ±1,±2,±4 are distinct units modulo odd b>=11, and each has a unique odd lift modulo 2b. Thus two outsiders forbid at most four and at least one common witness survives. The upper bound 1/b follows by the ordinary AP pigeonhole bound on b points 0,t,2t,...,(b-1)t around the circle.

## One literal ladder blocker

If X=bc*k, primitivity ensures gcd(c,Y)=1. At t0=k/(c(bk+1)) the AP and X all have distance >=k/(bk+1): each i<=b-1 has i*k/(bk+1) between k/(bk+1) and 1-k/(bk+1), and X*t0=k-k/(bk+1). This lower bound is preserved on t0+l/c. The Y phases are c equally spaced points, so at least one has distance from the nearest integer >=(c-1)/(2c)>=1/4, strictly above k/(bk+1). Therefore M(W)>=k/(bk+1)>=1/(b+1), as claimed. Two literal blockers would contradict gcd(c,X,Y)=1.

## Exact finite replay

The residue computation checked 226,260 primitive b=11 configurations for c=2..24, 1<=X<=11c, X<Y<=11c+1 after excluding repeats of base speeds. 1,992 had a literal blocker; every remaining configuration had a common unit-base numerator witness at 11c. The theorem's proof covers unbounded c,X,Y; these are independent hostile checks rather than height hypotheses.

```python
from math import gcd
b=11
n=s=miss=0
for c in range(2,25):
    q=b*c
    base=set(range(c,b*c,c))
    for X in range(1,q+1):
        if X in base: continue
        for Y in range(X+1,q+2):
            if Y in base or gcd(gcd(c,X),Y)>1: continue
            n+=1
            if X%q==0 or Y%q==0:
                s+=1
                continue
            d=lambda r:min(r%q,(-r)%q)
            assert any(gcd(j,b)==1 and min(d(j*X),d(j*Y))>=c for j in range(1,q))
assert (n,s)==(226260,1992)
```

Compare [S55b physical binding-pair obstruction](https://github.com/eliottcassidy2000/each-problem/commit/037ac5bcd00d8d242b6a7f181bb89608595b1833), [guarded ternary allocation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-ternary-allocation/README.md), [divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md), [shared-height](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-height/README.md). The critical c=2 case illustrates the same joint physical register as the two outsider phase marks, not independent single-runner averages. The undilated core c=1 and arbitrary all-loose subfamilies remain separate; no unrestricted Lonely Runner proof.
