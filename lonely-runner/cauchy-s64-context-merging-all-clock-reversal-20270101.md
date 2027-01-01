# S64: merging two singleton carriers changes sign at finite clocks

Actual [S64 source](https://github.com/eliottcassidy2000/math/commit/e0a422c40786cbef6d81af264e80667c88f332b3) and [sparse-tail scout](https://github.com/eliottcassidy2000/math/blob/e0a422c40786cbef6d81af264e80667c88f332b3/04-computation/lrc14_sparse_tail_deficit_automaton_codex_s64.py) propose the context-merging step after the residual-size death chain. The scout uses midpoint integration for products containing more than one cluster; [S61](https://github.com/eliottcassidy2000/each-problem/commit/bdd81fcbdaf0bcf795db3a77c289aa1da1936bf2) explains why that is not generally exact. We use Simpson quadrature on the literal shared-x word here.

## Result

For the four named candidates K_s=(0,...,s-1), B_s=(0,...,s-2,s), s=3..6, define Delta^M_s(r) as the difference (K_s minus B_s) with one additional independent-phase consecutive pair (0,1) and r independent singleton carriers. Define Delta^S_s(r+2) by replacing the pair by two independent singletons, as computed in [S63](https://github.com/eliottcassidy2000/each-problem/commit/e8b598de004968ca82a89d1e48a1854731a8cd09). The merging benefit is E_s(r)=Delta^M_s(r)-Delta^S_s(r+2). Its exact sign law is:

| s | zero | positive | negative |
|---|---|---|---|
|3|r=0|1..14|r>=15|
|4|none|0..12|r>=13|
|5|none|0..11|r>=12|
|6|none|0..9|r>=10|

(The negative benefit is not necessarily a negative absolute margin.) Therefore merging monotonicity fails on a literal generated context, even without arbitrary residual profiles. All four thresholds here are beyond the total-size-seven source scan. This is a scoped obstruction, not a disproof of the original finite target.

## Exact calculation

Keep D=7*lcm(1,...,s), M=2D; all wall intervals have length 1/D in x. On each interval, both cluster law entries are affine. Their OR convolution is quadratic on that interval, so use exact Simpson weights 1,4,1 at x=(2i+t)/M, t=0,1,2. Conditional phase lengths are integers divided by M. The integrated H-count distributions of candidate plus pair therefore have common denominator 24D^3. Here are the exact numerator rows A,B, indexed by H=0..6:

* s=3, D=42: A=(2160,61344,323136,646272,613008,132192,0), B=(1536,49920,286080,738240,607200,95136,0).
* s=4, D=84: A=(12288,347136,1536000,3870720,5399040,2813952,245760), B=(9504,267840,1398816,3866112,5999328,2526912,156384).
* s=5, D=420: A=(1188000,32616000,147024000,302976000,627648000,540384000,126276000), B=(967680,27406080,125210880,327166080,659388480,557836800,80136000).
* s=6, D=420: A=(967680,26542080,115715520,244128000,449129280,671018880,270610560), B=(816000,22598400,101019360,222462720,492950880,694088640,244176000).

Applying the singleton inclusion-exclusion kernel from S63 at r, and subtracting the two-extra-singleton margin at r+2, gives
```
E_s(r)=sum_{j=0}^6 b_j (7-j)^r /(L_s 7^r),
```
where the reduced integer rows and denominators are
```
s=3 L=259308:   0,-1242,17810,-28988,14127,-1780,73
s=4 L=1037232:  0,-4536,51120,-58452,21546,-4408,167
s=5 L=25930800: 0,-132840,1172925,-925780,405993,-65016,2673
s=6 L=25930800: 0,-102600,628005,-629068,267759,-47744,1852
```
For s=3,4,5,6, use R=15,14,12,10 respectively. Every prefix sum of b_j(7-j)^R is nonpositive, with strictly negative last sum. Abel summation proves strict negativity for all r>=R. Checking the earlier finite clocks gives the table, including the extra negative at s=4,r=13. In particular first negative benefits are respectively -2549095133894/43967167143582123, -243098817305/33498794014157808, -3624327788309/71783130030338160, -6382427888/65400082024725.

## Replay (integer arithmetic)

```python
from math import lcm, comb, gcd
from fractions import Fraction
from collections import Counter
def masklaw(shape,x,M):
    base=[a*x%M for a in shape]
    cuts=sorted({0,M}|{(j*M//7-b)%M for j in range(7) for b in base})
    out=Counter()
    for lo,hi in zip(cuts,cuts[1:]):
        hit={((2*b+lo+hi)%(2*M))*7//(2*M) for b in base}-{0}
        out[sum(1<<(k-1) for k in hit)]+=hi-lo
    assert sum(out.values())==M
    return out
def unionlaw(shape,D):
    M=2*D; H=[0]*7
    for i in range(D):
        for t,w in enumerate((1,4,1)):
            a=masklaw(shape,2*i+t,M)
            b=masklaw((0,1),2*i+t,M)
            for u,p in a.items():
                for v,q in b.items():
                    H[(u|v).bit_count()]+=w*p*q
    assert sum(H)==24*D**3
    return H
def singlelaw(shape,D):
    H=[0]*7
    for i in range(D):
        for u,p in masklaw(shape,2*i+1,2*D).items():
            H[u.bit_count()]+=p
    assert sum(H)==2*D**2
    return H
def coeff(A,B,j):
    return (-1)**j*sum((a-b)*comb(6-h,j) for h,(a,b) in enumerate(zip(A,B)) if j<=6-h)
for s in range(3,7):
    A=tuple(range(s)); B=tuple(range(s-1))+(s,)
    D=7*lcm(*range(1,s+1))
    P,Q=unionlaw(A,D),unionlaw(B,D)
    U,V=singlelaw(A,D),singlelaw(B,D)
    f=[Fraction(coeff(P,Q,j),24*D**3)-Fraction(coeff(U,V,j)*(7-j)**2,98*D**2) for j in range(7)]
    L=lcm(*(z.denominator for z in f)); b=[int(z*L) for z in f]
    print(s,L,b)
    R={3:15,4:14,5:12,6:10}[s]
    first={3:15,4:13,5:12,6:10}[s]
    S=lambda r:sum(c*(7-j)**r for j,c in enumerate(b))
    prefix=[sum(b[j]*(7-j)**R for j in range(i+1)) for i in range(7)]
    assert max(prefix)<=0 and prefix[-1]<0
    assert all(S(r)>0 for r in range(1 if s==3 else 0,first))
    assert all(S(r)<0 for r in range(first,R+1))
    if s==3: assert S(0)==0
    print(first,Fraction(S(first),L*7**first))
```

Independent integer JavaScript evaluation produced all four rows and exact sign thresholds. This directly connects the generated-cone warning to a concrete higher-context counterexample. The leading eigenmode detects a change in expected hit count under merging, which need not have the same sign as the full-cover difference at early clocks. No general comparison at fixed LRC runner count is asserted.
