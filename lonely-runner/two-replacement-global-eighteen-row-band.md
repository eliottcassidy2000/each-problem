# The entire two-replacement AP-tail band through 1/50

Source [THM-544](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-544-lrc14-two-replacement-ap-tail.md), codex S35c. THM-544 excludes rows below 426/35035 and reports a finite-residue minimum. We raise the exclusion threshold and certify the complete low-mass band globally, across arbitrary heights of both tails.

For 1<=a<b<c<=13 and 14<=r<s, let U=[1,13] minus {a,b,c} union {r,s}, and M(U)=meas{t mod1: ||vt||>1/14 for all v in U}.

**Theorem.** Exactly eighteen of these infinite two-replacement rows have M(U)<=1/50, as listed in exact increasing order below. In particular the unique true global minimum is the previously observed finite winner (4,6,10;20,46), followed uniquely by (4,6,10;30,46), and (2,6,10;17,50).

|holes|tails|safe mass|
|---|---|---:|
|4,6,10|20,46|50189/3223220|
|4,6,10|30,46|116588/7252245|
|2,6,10|17,50|258277/15315300|
|4,6,10|19,20|135691/7987980|
|2,6,10|17,20|27/1547|
|4,6,10|17,50|133877/7657650|
|4,6,10|20,23|115393/6446440|
|4,6,10|23,30|1067839/58017960|
|4,6,10|17,30|28537/1531530|
|2,6,10|17,40|37/1980|
|4,6,10|19,40|30011/1597596|
|4,5,6|19,21|6191/326040|
|6,8,10|16,20|32531/1681680|
|4,6,10|19,50|773207/39939900|
|2,6,10|17,30|14912/765765|
|4,5,6|17,19|25241/1293292|
|4,6,10|20,42|2081/105105|
|4,6,10|19,30|39542/1996995|

Every other such row has safe mass strictly greater than 1/50. This is a restricted two-replacement theorem, not arbitrary twelve-speed rigidity.

## Better sharp single-interval tariff

Let H be the periodic primitive of the level-1/14 good indicator minus its mean 6/7:

    H(x)=-6x/7                  (0<=x<=1/14)
    H(x)=x/7-1/14              (1/14<=x<=13/14)
    H(x)=6(1-x)/7              (13/14<=x<=1).

Its range is [-3/49,3/49], exactly. Thus the one-comb error per interval is at most 6/(49r), not 2/(7r). The estimate is sharp for unconstrained interval endpoints: choose the phases 1/14 and 13/14. For any open interval union G with total measure m and c components, the exact identity is

    |G intersect good_r| = (6/7)m + [sum_i(H({rv_i})-H({ru_i}))]/r.

Therefore two tails have survival at least (5/7)m-6c/(49r)-6c/(49s), by the union bound on excluded danger portions. Let Q=1/50 and r<s. If (5/7)m>Q, all r>=R guarantee strict survival >Q, where

    R=floor( (12c/49)/((5/7)m-Q) )+1.

For each remaining fixed r, intersect G exactly with the r good teeth to obtain G_r of mass m_r with c_r components. If (6/7)m_r>Q, every s>=S guarantees strict survival >Q, where

    S=floor( (6c_r/49)/((6/7)m_r-Q) )+1.

All slacks in both steps are positive for the actual 286 three-hole bases and all their finite fixed-r candidates. In contrast to using the original threshold to find an apparent finite minimum, **these cutoffs apply at the new higher threshold itself**. The finite remainder is completely sufficient to rank the eighteen rows.

## Exact finite replay

Use D=14*lcm(1,...,13)=5045040. All base danger endpoints are integers in units of 1/D. For fixed r use L=lcm(D,14r), intersect the sorted base intervals with the sorted r good teeth, and then use the exact primitive numerator 7L*H(j/L). All comparisons are integer or rational cross-products. The replay checks 286 bases, 10,014 smaller-tail rows, and 42,165 two-tail rows. Largest active R is 145 and largest active S is 223. The larger threshold nevertheless costs far fewer pair tests than the old 400,090-row certificate.

```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations

D=14*lcm(*range(1,14)); Q=F(1,50)
def intervals(holes):
    ev=[]
    for v in range(1,14):
        if v in holes: continue
        for k in range(v):
            ev.append(((14*k+1)*D//(14*v),-1))
            ev.append(((14*(k+1)-1)*D//(14*v),1))
    ev.sort(); active=10; I=[]; j=0
    while j<len(ev):
        t=ev[j][0]; old=active
        while j<len(ev) and ev[j][0]==t:
            active+=ev[j][1]; j+=1
        if old>0 and active==0: left=t
        if old==0 and active>0: I.append((left,t))
    return I

def fixed(I,r):
    L=lcm(D,14*r)
    base=[(u*(L//D),v*(L//D)) for u,v in I]
    step=L//r; off=L//(14*r)
    J=[]; j=k=0
    while j<len(base) and k<r:
        u=k*step+off; v=(k+1)*step-off
        z=max(base[j][0],u); w=min(base[j][1],v)
        if w>z: J.append((z,w))
        if base[j][1]<v: j+=1
        else: k+=1
    return J,L

def phi(j,L):
    if 14*j<=L: return -6*j
    if 14*j<=13*L: return j-L//2
    return 6*(L-j)

nr=ns=maxR=maxS=0; hits=[]
for holes in combinations(range(1,14),3):
    I=intervals(holes); m=F(sum(v-u for u,v in I),D)
    slack=F(5,7)*m-Q
    assert slack>0
    R=F(12*len(I),49)//slack+1; maxR=max(maxR,R)
    for r in range(14,R):
        nr+=1; J,L=fixed(I,r); m=F(sum(v-u for u,v in J),L)
        slack=F(6,7)*m-Q
        assert slack>0
        S=F(6*len(J),49)//slack+1
        if S>r+1: maxS=max(maxS,S)
        for s in range(r+1,S):
            ns+=1
            A=sum(phi(v*s%L,L)-phi(u*s%L,L) for u,v in J)
            value=F(6,7)*m+F(A,7*L*s)
            if value<=Q: hits.append((value,holes,r,s))
hits.sort()
assert (nr,ns,maxR,maxS)==(10014,42165,145,223)
assert len(hits)==18
assert hits[:3]==[(F(50189,3223220),(4,6,10),20,46),
                  (F(116588,7252245),(4,6,10),30,46),
                  (F(258277,15315300),(2,6,10),17,50)]
for value,holes,r,s in hits: print(holes,r,s,value)
```

The independent integer replay also checked the first, second, and third candidate thresholds separately (29,695; 30,865; 32,764 finite pairs), confirming each successive global rank. The 1/50 certificate subsumes these. The stronger finite band uses the actual sharp oscillation of a primitive, not a probabilistic independence approximation; wrapped danger arcs are never merged unsorted. The three-or-more replacement layers and arbitrary near-collar cores remain open.
