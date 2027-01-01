# Exact joint two-comb period tariff: a three-tail cutoff audit

This follows the [three-tail band through 1/50](https://github.com/eliottcassidy2000/each-problem/commit/04cea146736eb6cd1754d725358a95bf0a6cedb4) and the [sharp one-interval tariff](https://github.com/eliottcassidy2000/each-problem/commit/1d9815f04a53e23fba9c039a43152924f3d42591). Gauss's three-tail certificate already fixes each of the two smaller tails before evaluating the largest. The question is whether a joint two-comb primitive supplies a sharper earlier bound.

For relatively prime u<v, define f_uv(t)=1 when both ||ut|| and ||vt|| exceed 1/14, and zero otherwise. Let mu=integral_0^1 f_uv, and H_uv(x)=integral_0^x(f_uv-mu). Set B_uv=max H_uv-min H_uv. For any interval union G with mass m and c components, and integer g>=1,

    |G intersect good_(gu) intersect good_(gv)| >= mu*m-c*B_uv/g.

This is the exact periodic primitive oscillation bound, optimal for arbitrary single interval endpoints as an additive discrepancy constant. It does not require independence or a third-order residual estimate. Compare the separate-tooth union bound

    (5/7)m - (6c/(49g))*(1/u+1/v).

Since mu>=5/7, the grouped estimate improves the bound for sufficiently large g whenever mu>5/7, even if its primitive range is larger. If both denominators positive, a target Q has strict exclusion for

    g > c B_uv/(mu*m-Q)

or for

    g > (6c/49)*(1/u+1/v)/((5/7)m-Q),

whichever is smaller. This is a finite rational ratio bank rather than an unrestricted joint-comb result.

For u=1,v=2, mu=11/14 and B=11/98; the old coefficient was 9/49. At (1,3) mu=16/21, B=16/147. At (1,7) mu=36/49, B=36/343. The primitive tariff itself is smaller than the old coefficient on 81 of the 159 coprime pairs 1<=u<=16, u<v<=24, and larger on 78. The exact mean is essential to the comparison; merely summing two smaller oscillations is not a valid replacement.

## Actual three-tail certificate audit

Fix each of the 42,539 smaller-tail rows r in Gauss's 715 four-hole AP bases at threshold Q=1/50. For the two remaining tails s=gu,t=gv, r<s<t, examine the specified 159 ratio classes. Using the separate two-comb cutoff gives 9,411,996 candidate g values across the ratio bank. Taking the smaller of the separate and joint cutoffs reduces this deliberately coarse intermediate bank to 6,418,079, eliminating 2,993,917 candidates (31.81%). All denominator slacks are positive. This is an intermediate bound, not the original 812,498 fixed-middle-tail row count.

Compare instead with Gauss's efficient sequential certificate: exact reconstruction gives 42,539 first tails, 812,498 fixed middle tails, 840,426 final triples, max active cutoffs 157,229,199. Of the final triples, 231,007 belong to the 159 chosen ratio classes. The joint primitive prunes only **597** of the final triples that survived the sequential cutoff. Thus the strong 31.81% intermediate reduction does not translate to a similarly large improvement of the current sequential solver. The marginal final-bank gain is about 0.071%. This distinction is important before scaling to four tails. An explicit eliminated triple is holes (1,2,6,7), tails (15,21,35).

## Runnable exact replay (integer units)

```python
from itertools import combinations
from math import gcd,lcm
D=14*lcm(*range(1,14))

def ratio(u,v):
    L=14*u*v
    E=[]
    for w in (u,v):
        for k in range(w):
            E.extend([((14*k+1)*L//(14*w),-1),((14*(k+1)-1)*L//(14*w),1)])
    E.sort(); active=2; last=0; M=0; seg=[]; i=0
    while i<len(E):
        t=E[i][0]; seg.append((t-last,active==0))
        if active==0: M+=t-last
        while i<len(E) and E[i][0]==t:
            active+=E[i][1]; i+=1
        last=t
    seg.append((L-last,active==0))
    x=lo=hi=0
    for length,good in seg:
        x+=length*(L-M if good else -M)
        lo=min(lo,x); hi=max(hi,x)
    assert x==0
    return L,M,hi-lo

R={(u,v):ratio(u,v) for u in range(1,17) for v in range(u+1,25) if gcd(u,v)==1}
assert len(R)==159

def base(holes):
    E=[]
    for w in range(1,14):
        if w in holes: continue
        for k in range(w):
            E.extend([((14*k+1)*D//(14*w),-1),((14*(k+1)-1)*D//(14*w),1)])
    E.sort(); active=9; I=[]; i=0
    while i<len(E):
        t=E[i][0]; old=active
        while i<len(E) and E[i][0]==t:
            active+=E[i][1]; i+=1
        if old>0 and active==0: left=t
        if old==0 and active>0: I.append((left,t))
    return I

def clip(I,L,w):
    K=lcm(L,14*w); mul=K//L; step=K//w; off=K//(14*w)
    J=[]; j=k=0
    while j<len(I) and k<w:
        u=k*step+off; v=(k+1)*step-off
        z=max(I[j][0]*mul,u); y=min(I[j][1]*mul,v)
        if y>z: J.append((z,y))
        if I[j][1]*mul<v: j+=1
        else: k+=1
    return J,K,sum(v-u for u,v in J)

def cutoff(m,L,c,t):
    den=7*((7-t)*m*50-7*L)
    assert den>0
    return 6*t*c*L*50//den+1

nr=ns=nt=covered=pruned=oldN=newN=0
for holes in combinations(range(1,14),4):
    I=base(holes); m=sum(v-u for u,v in I)
    for r in range(14,cutoff(m,D,len(I),3)):
        nr+=1; J,L,m1=clip(I,D,r); C=len(J)
        den0=7*(5*m1*50-7*L)
        for (u,v),(P,M,B) in R.items():
            low=r//u+1
            old=6*C*L*50*(u+v)//(den0*u*v)
            if old<low: continue
            oldN+=old-low+1
            den1=P*(M*m1*50-P*L)
            assert den1>0
            joint=C*B*L*50//den1
            newN+=max(0,min(old,joint)-low+1)
        for s in range(r+1,cutoff(m1,L,C,2)):
            ns+=1; JJ,L2,m2=clip(J,L,s)
            for t in range(s+1,cutoff(m2,L2,len(JJ),1)):
                nt+=1
                g=gcd(s,t); uv=(s//g,t//g)
                if uv not in R: continue
                covered+=1; P,M,B=R[uv]
                if g*P*(M*m1*50-P*L)>C*B*L*50: pruned+=1
assert (oldN,newN)==(9411996,6418079)
assert (nr,ns,nt,covered,pruned)==(42539,812498,840426,231007,597)
```

The actual independent replay used exact integer endpoints and BigInt cutoffs. It supports grouping as an optional pruning stage, not dropping the sorted sequential interval calculation. The larger four-tail bank remains open.
