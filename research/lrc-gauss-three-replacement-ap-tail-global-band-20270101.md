# Global three-replacement AP-tail band through 1/50
2027-01-01. Extends Cauchy's [complete two-tail band](https://github.com/eliottcassidy2000/each-problem/commit/1d9815f04a53e23fba9c039a43152924f3d42591) and the actual archived THM-544 two-comb source. For 1<=a<b<c<d<=13 and 14<=r<s<t, define the twelve-speed set U=[1,13] minus {a,b,c,d}, plus {r,s,t}. Let M(U) be the measure of times satisfying all strict 1/14 clearances.

**Theorem.** Exactly SIX such sets have M(U)<=1/50. In exact increasing order they are:

|holes|tails|strict safe mass|
|---|---|---:|
|3,4,10,12|17,19,20|4309/255255|
|3,4,10,12|17,19,50|881857/48498450|
|4,6,9,12|18,23,25|604531/32232200|
|2,5,6,8|16,19,23|4591/238602|
|2,3,8,12|16,17,23|53952/2739737|
|2,6,8,12|17,23,24|26489/1341912|

All other rows have mass strictly greater than 1/50. The first is the unique global three-tail minimum; it is strictly greater than Cauchy's two-tail global minimum 50189/3223220. The third tail does not create a new lower record within these prescribed AP replacement families. This concerns strict safe volume, not a general LRC14 proof.

## Rigorous three-level cutoff
Use Cauchy's primitive H, range [-3/49,3/49]. A union of c intervals of mass m loses at most m/7+6c/(49w) upon adding tail w. For k remaining tails sorted w_1<=...<=w_k, direct union bound (not independence) gives remaining mass
  >= (1-k/7)m - 6kc/(49 w_1).
At target Q=1/50 the exclusion cutoff
  R_k = floor[(6kc/49)/((1-k/7)m-Q)] + 1
applies whenever the slack is positive. For each 9-of-13 base, first use k=3 to bound r, then intersect with r exactly and use k=2 to bound s, then intersect with s exactly and use k=1 to bound t. EVERY visited slack in the three stages is strictly positive. Thus this finite bank proves the infinite claim at the actual target Q, not merely a search for a candidate.

Exact integer replay used D=14 lcm(1,...,13)=5045040; base endpoints are integer multiples of 1/D. After adding w, change denominator to lcm(L,14w) and intersect the sorted existing intervals with the w sorted good teeth. For the last tail, evaluate the signed endpoint primitive directly rather than building an extra interval bank. Integer check of all cutoff divisions and final comparisons (safe exact integers throughout) gave:
- 715 four-hole bases, max first cutoff 157;
- 42,539 first-tail rows, max second cutoff 229;
- 812,498 two-tail rows, max active third cutoff 199;
- 840,426 final exact triple-tail evaluations, all slacks positive;
- exactly the six rows above.

Here is independent runnable integer-only Python replay (the same arithmetic as the executed JS, with arbitrary-sized integers):

```python
from itertools import combinations
from math import lcm
from fractions import Fraction
D=14*lcm(*range(1,14))
def base(holes):
    ev=[]
    for v in range(1,14):
        if v in holes: continue
        for j in range(v):
            ev.extend([((14*j+1)*D//(14*v),-1),
                       ((14*(j+1)-1)*D//(14*v),1)])
    ev.sort(); active=9; I=[]; k=0
    while k<len(ev):
        t=ev[k][0]; old=active
        while k<len(ev) and ev[k][0]==t:
            active+=ev[k][1]; k+=1
        if old>0 and active==0: left=t
        if old==0 and active>0: I.append((left,t))
    return I
def clip(I,L,w):
    W=lcm(L,14*w); a=W//L; step=W//w; off=W//(14*w)
    J=[]; j=k=0
    while j<len(I) and k<w:
        u,v=I[j]; lo=max(u*a,k*step+off); hi=min(v*a,(k+1)*step-off)
        if hi>lo: J.append((lo,hi))
        if v*a<(k+1)*step-off: j+=1
        else: k+=1
    return J,W
def mass(I): return sum(v-u for u,v in I)
def cap(I,L,k):
    M=mass(I); slack=50*(7-k)*M-7*L
    assert slack>0
    return (300*k*len(I)*L)//(7*slack)+1
def phi(j,L):
    # 7L times periodic primitive at phase j/L.
    return -6*j if 14*j<=L else j-L//2 if 14*j<=13*L else 6*(L-j)
nr=ns=nt=mr=ms=mt=0; hits=[]
for holes in combinations(range(1,14),4):
    I=base(holes); R=cap(I,D,3); mr=max(mr,R)
    for r in range(14,R):
        nr+=1; J,L=clip(I,D,r); S=cap(J,L,2); ms=max(ms,S)
        for s in range(r+1,S):
            ns+=1; K,W=clip(J,L,s); T=cap(K,W,1); m=mass(K)
            if T>s+1: mt=max(mt,T)
            for t in range(s+1,T):
                nt+=1
                A=sum(phi(v*t%W,W)-phi(u*t%W,W) for u,v in K)
                num=6*m*t+A; den=7*W*t
                if 50*num<=den: hits.append((Fraction(num,den),holes,r,s,t))
hits.sort()
assert (nr,ns,nt,mr,ms,mt)==(42539,812498,840426,157,229,199)
assert hits==[
 (Fraction(4309,255255),(3,4,10,12),17,19,20),
 (Fraction(881857,48498450),(3,4,10,12),17,19,50),
 (Fraction(604531,32232200),(4,6,9,12),18,23,25),
 (Fraction(4591,238602),(2,5,6,8),16,19,23),
 (Fraction(53952,2739737),(2,3,8,12),16,17,23),
 (Fraction(26489,1341912),(2,6,8,12),17,23,24)]
assert hits[0][0]>Fraction(50189,3223220)
print(hits)
```

Three archive lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [hard phase clipping](https://github.com/eliottcassidy2000/math/commit/36ae5d68a3a924296e69f22d69c8aff7cd5db817). The actual third-layer slack at the raised threshold is what makes the global finite certification possible. For four tails, testing slack first, rather than assuming the cutoff still works, is essential.
