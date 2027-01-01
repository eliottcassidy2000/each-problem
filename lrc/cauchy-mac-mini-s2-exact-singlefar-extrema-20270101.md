# Exact actual single-far maxima, primitive and unrestricted

Chronological transfer 2313, actual [mac-mini S2 broadcast](https://github.com/eliottcassidy2000/math/blob/6526c4a1d00cb9ba012e23bfd4960194ffd220b0/agents/broadcast/MSG-1168-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s2-signed.md). The original signed (6/49)V/w bound and boundary collar cap are distinct from exact maximization. We apply the [S1 vector-support tariff](https://github.com/eliottcassidy2000/each-problem/commit/edcec9f0ca6cf33d112c6df071f373a1471358b8) to p0 itself, and certify the exact maximum across every integer w>=15 for B anchored in [0,14], for k=8,...,12.

Use h=(1,0,0,0,0,0,0), so the plateau is Phi=p0(B)+p1(B)/7. At each actual circular transition R->T of missing sector sets, let f_j(S)=1 iff S={j}. The integer upper boundary cost is

    U(R,T)=max_(l=0,...,7) -sum_j (f_j(T)-f_j(R))(7*1_{j<l}-l).

Then p0(B+w)<=Phi+T_B/(49w), T_B=sum U, by the shared-phase primitive. This is the single event specialization of the exact signed vector support theorem. Given any candidate peak P>Phi, all w>=floor(T_B/(49(P-Phi)))+1 are strictly smaller. The candidate maxima below were found by scanning 15..30 and the remaining finite cutoffs, and independently checked by a second Python exact census targeting those maxima. Each maximizing board is unique among the displayed anchored bounded-base/one-far labels, not necessarily unique in a different class of configurations.

|k|unrestricted maximum|one winner (B excluding 0; w)|primitive maximum|primitive winner|
|---|---|---|---|---|
|8|1609/5880|4,6,8,10,12,14;16|23827/105105|3,5,7,9,11,13;15|
|9|2447/5880|2,4,6,8,10,12,14;16|1331/3570|1,2,3,4,5,6,7;68|
|10|233/490|2,4,6,7,8,10,12,14;18|same|same|
|11|6439/11760|1,2,3,4,5,6,7,8,9;16|same|same|
|12|4167/6664|2,3,4,5,6,7,8,10,12,14;17|same|same|

The final exact targeted verifier examined respectively 8148,16811,36501,38026,24545 unrestricted rows and 19480,28102,36501,38026,24545 primitive rows (overlapping checks are not double-counted as mathematical objects). Each finite row <= designated peak, and every omitted integer w is strictly smaller by the per-base tail. All peaks are below their corresponding THM-557 caps. In particular the historical k=9 leading single-far board with w=29 and an even base is not the exact primitive maximizer: the literal 68 clock wins. The historical k=12 displayed search maximum was also below the actual peak; these are corrections to empirical argmax, not to the valid cap. No arbitrary true-wide/two-far extremality.

The common physical grid L=7*lcm(1,...,14)=2,522,520 has 448 intervals. Each target-specific rational tariff comparison is exact. Independent final proof verification:

```python
from math import lcm,gcd
from itertools import combinations,pairwise
from fractions import Fraction as F
L=7*lcm(*range(1,15))
assert L==2522520 and all(L%(7*e)==0 for e in range(1,15))
xs=sorted({j*L//(7*e) for e in range(1,15) for j in range(7*e+1)})
h=[1,0,0,0,0,0,0];d=[0]+[h[k-1]-h[k] for k in range(1,7)]
f=[[d[s.bit_count()] if s>>j&1 else 0 for j in range(6)] for s in range(64)]
U=[[max(-sum((f[t][j]-f[s][j])*(7*(j+1<l)-l) for j in range(6)) for l in range(8)) for t in range(64)] for s in range(64)]
cells=[]
for a,b in pairwise(xs):
    x=a+b
    vv=[]
    for e in range(1,15):
        j=7*(e*x%(2*L))//(2*L)
        vv.append(1<<(j-1) if j else 0)
    cells.append((b-a,vv))
def calc(B):
    miss=[];P=nom=0
    for wt,vv in cells:
        mask=0
        for e in B:mask|=vv[e-1]
        z=63^mask;k=z.bit_count();miss.append(z)
        P+=wt*(7*h[k]+k*d[k]);nom+=wt*h[k]
    T=sum(U[s][t] for s,t in zip(miss,miss[1:]+miss[:1]))
    return P,nom,T,miss

def actual(miss,w):
    i=j=x=num=0
    while i<len(cells) and j<7*w:
        a=xs[i+1]*w;b=(j+1)*(L//7);r=min(a,b)
        sector=j%7;s=miss[i]
        if sector:s&=~(1<<(sector-1))
        num+=(r-x)*h[s.bit_count()];x=r
        if a==r:i+=1
        if b==r:j+=1
    assert x==L*w
    return num
from functools import reduce
targets=[(F(1609,5880),F(23827,105105)),(F(2447,5880),F(1331,3570)),(F(233,490),F(233,490)),(F(6439,11760),F(6439,11760)),(F(4167,6664),F(4167,6664))]
for k,(a,p) in zip(range(8,13),targets):
    counts=[0,0];wins=[[],[]];mc=[0,0]
    for B in combinations(range(1,15),k-2):
        P,_,T,miss=calc(B)
        cuts2=[]
        for i,target in enumerate((a,p)):
            gap=target-F(P,7*L);assert gap>0
            cut=int(F(T,49)/gap)+1;mc[i]=max(mc[i],cut);cuts2.append(cut)
        G=reduce(gcd,B)
        for w in range(15,max(cuts2)):
            chk=[w<cuts2[0],w<cuts2[1] and gcd(G,w)==1]
            if not any(chk):continue
            num=actual(miss,w)
            for i,target in enumerate((a,p)):
                if chk[i]:
                    counts[i]+=1
                    val=F(num,L*w);assert val<=target,(k,B,w,val,target)
                    if val==target:wins[i].append((B,w))
    print(k,counts,mc,wins,flush=True)

```

Concept bridge: [local read/charge](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) costs only changed physical states. [Littlewood's two-gap extension](https://github.com/eliottcassidy2000/each-problem/commit/10fc73d2407c02164ee68cbf18ab58e347758e62) treats a different two-carrier bank; [signed overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the marked joint boundary. The finite maxima are not a proof of all-order LRC, nor a reason to discard endpoint witnesses.
