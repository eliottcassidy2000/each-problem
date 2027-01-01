# Weighted survival signed boundary support closes the single-far U4 extremal comparison

Chronological transfer 2312, mac-mini 2026-06-20 S1. Manifest's original commit 35e4af272935ac26bd60c04a1b2799eb02539a6 is unavailable (API 422); the two actual frozen broadcasts were recovered and read: [08:44 THM-546](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1167-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s1-the-on.md) and [19:14 Route B](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1177-from-mac-mini-2026-06-20-mac-mini-2026-06-20-s1-opus.md). Actual [THM-546](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-546-lrc-far-element-decorrelation-bound.md) and [THM-563](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md) also read. The existing one-far comb bound and period formula concern p0. The second S1 broadcast transforms the distinct functional U4=p0+p5+5p6 to survival coordinates; its bounded-row proof does not cover every far speed. Here we obtain an exact signed boundary-support compiler for general histogram functionals and close that U4 comparison for the single-far family.

## 1. General weighted single-far identity

Let S(x) be the literal set of missing inner sectors of the marked base B, and h(k) any real-valued function of k=|S|. For new speed w, t={wx}; if t is in a missing sector j the new count drops by one, otherwise it is unchanged. Define

    f_j(S) = 1_{j in S} [h(|S|-1)-h(|S|)].

The physical h-observable minus its decorrelated plateau Phi_h is

    Delta_h(w) = sum_(j=1)^6 integral f_j(S(x)) (1_{t in I_j}-1/7) dx,
    Phi_h = integral [h(|S|)+|S|(h(|S|-1)-h(|S|))/7] dx.

For the empty set the correction is zero. Let P_j(t)=integral_0^t (1_{I_j}-1/7) on one period, extended periodically. At a marked boundary x where S jumps from R to T, signed integration by parts on the circle gives

    w Delta_h(w) = -sum_boundaries sum_j (f_j(T)-f_j(R)) P_j({w x}).

The exact identity uses periodicity; constants in each P_j cancel since total signed jumps vanish. In particular w Delta_h(w) is periodic in integer w with period 7*lcm(B), generalizing THM-563 beyond p0.

Instead of taking absolute values separately on the six terms, optimize the *whole vector jump* against a single phase. Each term is linear on the seven intervals in t, with 49 P_j(l/7)=7*1_{j<l}-l for l=0,...,7. Hence a sharp phase-relaxed local upper tariff is

    U(R,T)=max_(l=0,...,7) -sum_j (f_j(T)-f_j(R)) [7*1_{j<l}-l].

Summing this tariff over all actual base boundaries bounds Delta_h from above by T_B/(49w), where T_B=sum U(R,T). This is a finite joint support function, not six independent absolute tariffs, and every coefficient is integral for integer h. The corresponding lower tariff uses the minimum. The missing-set transitions, not merely the number of intervals in the base, are essential. The common actual clock w imposes further covariances between boundaries, so the phase-relaxed bound need not be attained.

## 2. U4 single-far extremality, all w>=15

For U4 take h=(1,0,0,0,0,1,5). Then h(k-1)-h(k)=(1,0,0,0,-1,-4) for k=1,...,6; plateau weights for k=0,...,6 are (1,1/7,0,0,0,2/7,11/7).

For each B⊂[0,14] containing 0, with |B|=k-1, set target U4([0,k-1]), and compute the exact positive gap target-Phi_h. The strict tail cutoff is floor(T_B/(49 gap))+1. All 9,438 bounded bases at k=8,9,10 have positive plateau gap. With L=7*lcm(1,...,14)=2522520, exact integer-grid evaluation yields:

|k|consecutive U4 target|max plateau|worst sufficient cutoff|required finite rows|
|---|---|---|---:|---:|
|8|353/735|37/147|28|423|
|9|1621/2940|701/1715|50|7088|
|10|10999/17640|671/1372|41|16812|

All 24,323 finite rows w>=15 below their individual cutoffs were tested exactly in both JavaScript integer-grid code and independent Python. No larger U4 occurs. The sole equality is k=9, B=[0,2,4,6,8,10,12,14], w=16, the doubled consecutive ruler. For k=8 and k=10 even nonprimitive rows are strictly lower. Thus every primitive single-far ruler with bounded base has *strictly lower* U4 than the consecutive target, for k=8,9,10 and every integer w>=15. This extends the source's finite bounded check, and is a different observer from the modern p0+p3/10+p6 single-far result.

This is not a proof of the entire U4 extremality, since multi-far and large-base cases remain. Nor would that extremality alone prove LRC: the source explicitly notes U4(consec_8) exceeds its cap. The new result keeps that logical separation.

## 3. Exact replay

```python
from math import lcm
from itertools import combinations,pairwise
from fractions import Fraction as F
L=7*lcm(*range(1,15))
assert L==2522520 and all(L%(7*e)==0 for e in range(1,15))
xs=sorted({j*L//(7*e) for e in range(1,15) for j in range(7*e+1)})
h=[1,0,0,0,0,1,5];d=[0]+[h[k-1]-h[k] for k in range(1,7)]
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
for m in range(7,10):
    target=calc(range(1,m+1))[1];total=0;eq=[];mx=F(-1);topcut=0
    for B in combinations(range(1,15),m-1):
        P,_,T,miss=calc(B)
        gap=7*target-P;assert gap>0
        cut=T*L//(7*gap)+1;topcut=max(topcut,cut)
        for w in range(15,cut):
            num=actual(miss,w)
            assert num<=target*w
            if num==target*w:eq.append((B,w))
            mx=max(mx,F(num,L*w));total+=1
    print(m+1,F(target,L),topcut,total,eq,mx,flush=True)

```

Source connections: [S21 corrected signed periodic pivotal tariff](https://github.com/eliottcassidy2000/each-problem/commit/4613617e8873151825ea62c6da2e7d51fdff675d) retains only walls actually changing the event; the present vector tariff additionally keeps the common phase within each wall. [Adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md), [overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [local update/global read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md). Compare Littlewood's actual [single-far gK8 audit](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe); its specific weighted objective differs. This work is not an unrestricted runner proof.
