# Exact integer-clock extremum and second minimum for one-replacement AP tails

Source [THM-543](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-543-lrc14-one-replacement-ap-tail.md), codex S35b. Its cutoff used a generic endpoint error. The actual integer clocks have a sharp periodic coefficient, allowing a stronger global ranking, not merely the old below-second threshold.

For 1<=a<b<=13 put B=[1,13] minus {a,b}; G={t mod1: ||vt||>1/14 all v in B}, and write m=|G|. For integer r>=14 let G_r=G∩{||rt||>1/14}.

**Theorem.** The least |G_r| over these 78 infinite one-replacement families is 3859/420420 at (a,b,r)=(6,10,20), as previously proved. The SECOND smallest distinct value is exactly **1847/140140**, attained uniquely at (10,12,20). The strongest common integer-clock error constant is exactly **192859/135828**:

    |r( |G_r| - (6/7)m )| <= 192859/135828.

Equality in the error bound is attained on the (5,13) base at r=70690 (negative sign) and its reflected residue class (positive sign). This bound is scoped to the two-hole AP base bank, not arbitrary LRC cores.

## Exact primitive

Define H on [0,1] by

    H(x)=-6x/7                 for 0<=x<=1/14,
    H(x)=x/7-1/14             for 1/14<=x<=13/14,
    H(x)=6(1-x)/7             for 13/14<=x<=1.

It is the periodic primitive of the zero-mean good indicator. For the exact interval components (u_i,v_i) of G, integration gives the identity

    r( |G_r| - (6/7)m ) = A(r) = sum_i [H({rv_i})-H({ru_i})].

If L is the lcm of the reduced endpoint denominators, A is periodic modulo L and A(-r)=-A(r). Every residue is realized by a positive integer r>=14. Thus T=max_{0<=r<L}|A(r)| is the sharp constant for this particular named base; take the maximum over all 78. The global maximum is not the base of weakest clearance. The (6,10) base has T=9754/11319, L=504504, negative maximizing residue 242580. The (5,13) base has T=192859/135828, L=388080, negative maximizing residue 70690.

All endpoint denominators divide D=14*lcm(1,...,13)=5045040. In phase units j/L, the integral numerator 7L*H(j/L) is -6j, j-L/2, or 6(L-j) on the successive three bands. These integers can be updated by adding the endpoint residue and subtracting L if necessary. This is a finite exact clock, not an approximation using independent endpoints.

For a threshold q with (6/7)m>q, all r with r>T/((6/7)m-q) have |G_r|>q. If only looking for strict violations, r>=T/((6/7)m-q) suffices. Using 21,105,784 total full-period residues (half by antipodal symmetry), the old threshold 426/35035 requires 479 finite rows, max cutoff56, versus the source's 3,277 rows/max148. The unique exception is unchanged. More importantly at q=1847/140140 the strict cutoff requires 518 rows, max cutoff60. Exact evaluation leaves just the two displayed values, each unique. Since every tail beyond the strict cutoff exceeds q, this certifies second place globally.

## Replay

```python
from fractions import Fraction as F
from math import gcd,lcm,ceil,floor
D=14*lcm(*range(1,14))
assert D==5045040

def base(a,b):
    ev=[]
    for v in range(1,14):
        if v in (a,b): continue
        for k in range(v):
            ev.append(((14*k+1)*D//(14*v),-1))
            ev.append(((14*(k+1)-1)*D//(14*v),1))
    ev.sort(); active=11; I=[]; i=0
    while i<len(ev):
        t=ev[i][0]; old=active
        while i<len(ev) and ev[i][0]==t:
            active+=ev[i][1]; i+=1
        if old>0 and active==0: left=t
        if old==0 and active>0: I.append((left,t))
    L=lcm(*(D//gcd(D,x) for pair in I for x in pair))
    E=[(x*L//D,s) for u,v in I for x,s in [(u,-1),(v,1)]]
    return F(sum(v-u for u,v in I),D),L,E

def phi(j,L):
    if 14*j<=L: return -6*j
    if 14*j<=13*L: return j-L//2
    return 6*(L-j)

def coeff(r,L,E):
    return sum(s*phi((r*x)%L,L) for x,s in E)

rows=[]; periods=0
for a in range(1,14):
    for b in range(a+1,14):
        m,L,E=base(a,b); periods+=L
        V=[0]*len(E); best=0; where=0
        for r in range(1,L//2+1):
            u=0
            for i,(x,s) in enumerate(E):
                j=V[i]+x
                if j>=L: j-=L
                V[i]=j; u+=s*phi(j,L)
            if abs(u)>best:
                best=abs(u); where=r if u<0 else L-r
        rows.append((a,b,m,L,E,F(best,7*L),where))
assert periods==21105784
win=max(rows,key=lambda row:row[5])
assert (win[0],win[1],win[5],win[6])==(5,13,F(192859,135828),70690)
res=next(row for row in rows if row[:2]==(6,10))
assert (res[3],res[5],res[6])==(504504,F(9754,11319),242580)
for q,strict,numrows,maxR in [(F(426,35035),False,479,56),
                               (F(1847,140140),True,518,60)]:
    hits=[]; count=0; maxcut=0
    for a,b,m,L,E,T,_ in rows:
        assert F(6,7)*m>q
        x=T/(F(6,7)*m-q)
        R=floor(x)+1 if strict else ceil(x)
        maxcut=max(maxcut,R)
        for r in range(14,R):
            count+=1
            val=F(6,7)*m+F(coeff(r,L,E),7*L*r)
            if (val<=q if strict else val<q): hits.append((a,b,r,val))
    assert (count,maxcut)==(numrows,maxR)
    expected=[(6,10,20,F(3859,420420))]
    if strict: expected.append((10,12,20,F(1847,140140)))
    assert hits==expected
```

The replay was independently executed using exact integer clock numerators, rational cross-products for every cutoff and finite candidate comparison. The uniform error constant includes high residue clocks (70690 for the global extremum), so a small bounded scan cannot certify sharpness. This separates the signed endpoint address from the crude independent-tooth error and provides an exact second-ranked row, without claiming general LRC14.
