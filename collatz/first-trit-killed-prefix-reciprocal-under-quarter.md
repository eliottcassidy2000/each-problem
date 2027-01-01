# Synchronous first representatives and killed prefixes: nonbasin reciprocal sum below 0.24

For the shortcut Collatz map, take any set of positive integers in which distinct starts never coincide at a common iterate. Restrict to its members **not reaching 1**. Their reciprocal sum is

* **<0.2398** using [Bařina's reported 2^71 verification](https://pcbarina.fit.vutbr.cz/) (the power-of-two endpoint is immediate),
* **<1.737** using just [the independently checked 2^26 cutoff](https://github.com/eliottcassidy2000/each-problem/commit/b5509ceb6fe6577a239d36317dc0d4fef1106e31).

Add at most 1.5 to either bound to include starts reaching 1, since three of these collide upon advancing them all onto the two-cycle. Neither estimate proves that the nonbasin is empty.

## Which objects recurse?

Equal images at some common clock define an equivalence relation. A class either belongs entirely to the 1-basin or misses it entirely. Let F(X) count nonbasin classes whose least representative is ≤X. Counting these minima suffices, including for reciprocal sums. Every fixed iterate induces an injection on classes: a later meeting would be a meeting from the original starts. A physical image need not itself be minimal. We only use that the minimum of the image class is no larger than this image.

## Initial condition for the parity calculation

Use the [one-trit theorem](https://github.com/eliottcassidy2000/each-problem/commit/285571cdab147d35ea5a7ca9db4fe822560adb33) at b=20. A nonbasin minimum is >R≥2^b, and must be first at b. For each q let H(q,i) count residues in S_q having exactly i of their three lifts occupied by S_(q+1). Each such residue leaves one candidate b-bit word, allowed at only 3−i trits.

For X=m·2^d, d≥b, fix any continuation of this word to length d. There are m physical lifts of the resulting d-bit word in [1,X]. They progress in steps of 2^d, so their b-clock outputs advance by 3^q·2^(d−b), cycling through the trits. At most

    floor(m/3)(3−i) + min(m mod 3, 3−i)

can be nonbasin minima. This bound holds **per continuation**. That is why we may initialize the q row by the sum of these bounds weighted by H(q,i) and apply ordinary Pascal addition. No equidistribution of survivors is needed.

For d≤205, at every clock t from b through d, delete cells of weight k satisfying

    (m·2^(d−t))3^k + floor((3/2)^k) − 1 ≤ R.

This upper bounds the image of every such start by the forward affine carry inequality. The deleting threshold does not decrease with t. The rows count upper budgets for full d-bit extensions per prefix, not independent probabilities. For d>205 skipping this deletion only enlarges the bound.

## Final clock and summation

Charge the whole surviving row, or just its part above k plus F(m·3^k+floor((3/2)^k)−1) when that argument is smaller than X, whichever costs less. Use the [earlier grid interpolation and summation by parts](https://github.com/eliottcassidy2000/each-problem/commit/b5509ceb6fe6577a239d36317dc0d4fef1106e31) with 12≤m≤23, d=0,…,600. The finite upward-rounded bounds are 0.239699172595 and 1.736088257796, respectively.

Beyond 23·2^600 cover by [2^j,2^(j+1)) for j≥604. Split normalized shell counts at floor(17j/28) odds. Above that threshold use the binomial moment at 3/2, below it the entire common-time image interval of at most 3·3^floor(17j/28) integers. Hence the shell reciprocal bound is (978/1000)^j + 3(975/1000)^j, with sum <0.000094. All tests use integers or rational arithmetic.

## Exact replay (Python 3)

```python
from bisect import bisect_left
def heads(b):
    # u = y mod 3^k, one word with minimum input per (k,u)
    S=[set() for _ in range(b+2)]
    for x in range(1,2**b+1):
        y=x;k=0
        for _ in range(b):
            if y&1:y=3*y+1;k+=1
            y//=2
        S[k].add(y%(3**k))
    return [[sum(sum((u+j*3**k in S[k+1]) for j in range(3))==i
                 for u in S[k]) for i in range(4)] for k in range(b+1)]
def rec(H,R,m0=12,D=205):
    b=len(H)-1;X=[0];U=[0];h=0;Q=10**12
    for d in range(601):
        for m in range(m0,2*m0):
            x=m<<d
            if x<=R:X.append(x);U.append(0);continue
            assert d>=b
            f=min(U[-1]+x-X[-1],x-R)
            row=[sum(min(m, (m//3)*(3-i)+min(m%3,3-i))*z for i,z in enumerate(w)) for w in H]
            k0=0
            for t in range(b,d+1):
                if t>b:row=[a+c for a,c in zip([0]+row,row+[0])]
                if d<=D:
                    while k0<=t and (m<<(d-t))*3**k0+(3**k0>>k0)-1<=R:k0+=1
                    row[:k0]=[0]*k0
            hight=sum(row);f=min(f,hight)
            for k,w in enumerate(row):
                y=m*3**k+(3**k>>k)-1
                if y>=x:break
                hight-=w
                i=bisect_left(X,y)
                a=U[i-1]+y-X[i-1]
                if i<len(U):a=min(a,U[i])
                f=min(f,hight+a)
            X.append(x);U.append(f)
            h+=((f-U[-2])*Q+X[-2])//(X[-2]+1)
        if d in (85,120,205,600):print(d,R,h,flush=True)
    return h
if __name__=="__main__":
    H=heads(20);print(H,flush=True)
    for g in (71,26):rec(H,1<<g)

from fractions import Fraction as F
assert F(5,4)**28/F(3,2)**17 < F(978,1000)**28
assert F(3**17,2**28)<F(975,1000)**28
assert F(500,11)*F(978,1000)**604+120*F(975,1000)**604<F(94,10**6)
```
