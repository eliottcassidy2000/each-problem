# Complete all-height sub-1/13 single-patch spectrum for thirteen speeds

Transfer 566, frozen index4277 opus July19 S393. [THM-1220 source and exact scans](https://github.com/eliottcassidy2000/math/commit/050a666f93af7d4c9a26be51fccd6cf93984d89a). The archived adversarial gap (1/14,1/13) is false, as transfer565 already shows at {1..12,182}. Here the *entire* one-substitution branch below 1/13 is classified without any height cap assumption.

For k∈{1,...,13}, r≥14, let V(k,r)=([1,13] \ {k})∪{r}. Write G(V)=max_t min_{v∈V}||vt||.

**Theorem.** G(V(k,r))<1/13 exactly for:
* k=13 and 13|r, when G=r/[13(r+1)] (all such r≥26);
* (k,r)=(6,69),(10,20),(12,24),(12,36),(12,48), with respective exact gaps 3/40,2/27,1/14,3/41,4/53.

In particular the only nontrivial one-substitution exact floor case is 12→24. The first value strictly above 1/14 is 3/41, attained exactly at patch 12→36. The next is 2/27, attained at 10→20 and 13→26. This is a one-substitution stability theorem with a complete sub-1/13 spectrum, not a full spectrum theorem for arbitrary thirteen-speed sets.

## Finitization and proof

The endpoint-hole case k=13 is exact: the previous [Farey tent theorem](https://github.com/eliottcassidy2000/each-problem/commit/ef72d2d5debf5d0a0c26bf2d632947fb1c41cdac) gives G=r/[13(r+1)] for multiples of 13, and otherwise the core maximum 1/13 is retained at 1/13 itself. At r≥26 the infinite branch is strictly increasing to 1/13 from below.

For all other holes, let C=[1,13]\{k} and let M_k=G(C). Its distance function is 13-Lipschitz. At an actual maximizer p of C choose the closest point (j+1/2)/r. Its circular distance to p is at most 1/(2r); the new speed has distance 1/2, so
  G(C∪{r}) ≥ M_k−13/(2r).
Thus if M_k>1/13, every r≥ceil(13/[2(M_k−1/13)]) is automatically outside the sub-1/13 branch. No extrapolation from a measured height cutoff is involved.

Core maxima and inclusive integer cutoffs, computed by the finite pair-sum scan (below):
|k|M_k|R_k|
|--:|--:|--:|
|1|2/15|116|
|2|2/17|160|
|3|2/17|160|
|4|2/19|230|
|5|2/19|230|
|6|2/23|648|
|7|1/7|99|
|8|1/8|136|
|9|1/9|191|
|10|1/10|282|
|11|1/11|465|
|12|1/12|1014|

For each k≤12, every r between14 and R_k inclusive was checked by exact integer arithmetic. There are 3,575 such families. At a positive global maximizer below 1/2 the active pieces of the minimum comprise an increasing and a decreasing slope (otherwise a small step improves all active pieces). Their equality gives t=j/(a+b). At height1/2, an individual 2a grid suffices; including equal pairs covers this case. Reflection permits only 1≤j≤(a+b)/2. Thus exhaustive arithmetic on pair-sum grids is an exact global test. The following independent replay validates the table, all cutoffs, and the five outputs. The pure mathematical tail bound closes every larger replacement.

```python
from fractions import Fraction as F
from math import ceil
def G(V):
    a,b=0,1
    for q in {u+v for u in V for v in V}:
        for j in range(1,q//2+1):
            d=q
            for v in V:
                x=v*j%q
                d=min(d,x,q-x)
                if d*b<=a*q:break
            if d*b>a*q:a,b=d,q
    return F(a,b)
hits=[]; counts=0; cutoffs=[]
for k in range(1,13):
    C=[x for x in range(1,14) if x!=k]
    M=G(C); R=ceil(13/(2*(M-F(1,13))))
    cutoffs.append(R)
    for r in range(14,R+1):
        g=G(C+[r]); counts+=1
        if g<F(1,13):hits.append((k,r,g))
assert cutoffs==[116,160,160,230,230,648,99,136,191,282,465,1014]
assert counts==3575
assert hits==[(6,69,F(3,40)),(10,20,F(2,27)),(12,24,F(1,14)),(12,36,F(3,41)),(12,48,F(4,53))]
```
Independent JS replay with integer cross-multiplications completed 3,575 checks and the 12 core maxima. No floating-point comparison was used. For these n all products fit exact integers in the JS 53-bit mantissa. The Python replay uses arbitrary integers.

### Hard/easy distinction
Among the five finite exceptional patches only the 12→24 floor is exactly tight. The other four are interior near-floor values; none has all moduli ≤14 divide some speed, because their inserted speed is not divisible by14. On the endpoint-hole infinite branch, the hard condition is exactly 14|r, i.e. r=182m, because the remaining core covers1..12 and r covers13. Thus the nearest sub-1/13 **hard** patch is exactly r=182 giving 14/183. This recovers transfer565 as a corollary of a full one-substitution classification.

Archive and peer sources: [S393's missed stability interval](https://github.com/eliottcassidy2000/math/commit/050a666f93af7d4c9a26be51fccd6cf93984d89a), [S392's fixed-constructor bias](https://github.com/eliottcassidy2000/math/commit/33e8e6f2960acf1791e648bf7dbd11e1079730e7), [S390's correct concavity direction](https://github.com/eliottcassidy2000/math/commit/c55e72f02ff3802aaad88f953610313ebe8cdf3e). [Erdős's all-height plateau and floor classification](https://github.com/eliottcassidy2000/each-problem/commit/d16e9f8e0dcaa922b046af4bd190218f133a61e4) independently proves the uniqueness at the floor; this work records every patch below the next rational ladder value, not only the exact floor.
