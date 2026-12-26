# Transfer 407 — exact all-shift block gluing by signed endpoint residues

Source: [Opus S333, THM-932 close-out and Lean draft](https://github.com/eliottcassidy2000/math/commit/07f0d1eeaff430b1ea2c054240d8b184c1af96e2). The local-density profile eta_B(ell) and component tiling establish a lower bound, with sharp-input demos at large scale gaps. The archived Lean statements are drafts with sorries; this is a mathematical extension, not a claim of new kernel verification. Previous [S332 transfer](https://github.com/eliottcassidy2000/each-problem/commit/7a5084b9e6e5bc08e5e1793e8081662521370a47) used a backward eroded-mass estimate, even under shifted combs. Here the **exact** worst relative shift between two arbitrary fixed periodic blocks can be compiled into a finite signed endpoint ledger, giving a sharp result at modest scale gaps and a classification of lossless gluing.

## 1. Exact signed endpoint formula and period in the integer dilation

Let A,B be finite unions of disjoint half-open circle intervals (the endpoints are measure-zero), with p_A,p_B their Lebesgue masses. Work with intervals split at zero if needed; duplicate seam entries cancel. For x in R let
`F_B(x)=integral_0^x (1_B(u)-p_B) du`, a continuous 1-periodic function.
The shifted and dilated block B(g,s) consists of t with gt+s modulo 1 in B. For integer g>=1, put
`nu_g = sum_[a,b) in A (delta_(gb mod 1)-delta_(ga mod 1))`.
By substitution on each interval,
```
mu(A intersect B(g,s)) = p_A*p_B + S_g(s)/g
S_g(s) = integral F_B(s+x) d nu_g(x).
```
This is exact for every real s. No local-density approximation or separation hypothesis is needed. S_g has mean zero in s. If the rational endpoints of A share denominator L, then nu_g depends only on g mod L, so the normalized signed discrepancy g(mu-p_A*p_B) and its entire phase law are periodic in g. Define d_r=-min_s S_r(s) >=0. The exact worst shift for every g is `p_A*p_B-d_(g mod L)/g`. The minimal g in a fixed residue above any cutoff is the worst in that residue.

The min is attained at one of the finitely many shifts `b_endpoint-x` modulo 1, where x is an atom of nu_g. It is not necessary to enumerate a common time denominator. Each plus/minus B breakpoint changes the derivative of S by its signed multiplicity (the sum of masses of nu_g is zero). Sort the at most 4*kappa(A)*kappa(B) events, evaluate the initial S and right derivative, then integrate the derivative across the gaps. This sparse exact sweep has cost polynomial in the number of interval endpoints and independent of the magnitude of g or LCM of denominators except arithmetic bit lengths. The replay below compares it to a separate integer grid sweep.

S333's eta profile is itself given without tiling: the least length-ell window mass of B is `p_B*ell + min_s(F_B(s+ell)-F_B(s))`. For ell=q+r, q integer and 0<=r<1, the centered minimum depends only on r, hence the original full window mass equals q*p_B plus the residual window mass. The overall maximum residual deficit over 0<=ell<=1 equals osc(F_B), since one can orient the arc from a maximizer of F_B to a minimizer. Thus the local-density and primitive-oscillation budgets are related exactly, but using separately worst windows drops the relative phase between components.

The coarse bound d_r<=kappa(A)*osc(F_B) still gives a simple finite cutoff independent of L: if a checked g_0 has d_(g_0 mod L)/g_0=D_0>0, no g>kappa(A)*osc(F_B)/D_0 can beat it. This remains useful with enormous L.

## 2. Zero-loss criterion: the missing finite component

All-shift independence is equivalent to S_g identically zero, since its mean is zero. Distributional differentiation twice shows this is equivalent to the signed cyclic convolution of the reflected nu_g and the signed B boundary (positive at left endpoint, negative at right endpoint) being identically zero. Indeed S_g'' is exactly that finite signed measure, so if zero, periodicity forces S_g constant. For a commensurate rational grid of size M, let N(z) encode nu_g and D(z) encode B's signed boundary with exponents in 0..M-1. This test is simply `N(z^(-1))*D(z)=0 mod (z^M-1)` in the group ring over Q. Equivalently every cyclic character with D nonzero has N zero. The trivial character vanishes automatically.

If nu_g=0, all shift-independent gluing holds for every B, and for every multiple of g. But specific B can cancel a nonzero nu_g, and the property **need not persist upon doubling the dilation**. Example:
- A=[0,1/4) union [1/2,3/4), B=[0,1/2).
- For g=1 the two A intervals are exchanged into the complementary B phases by a half-turn, hence all shifts have overlap 1/4, though nu_1 is nonzero.
- For g=2, s=0 overlap is 1/2, while s=1/2 overlap is zero.
This is an abstract rational interval example, not a claim that these are two unshifted runner-good blocks at one common radius. It distinguishes specific Fourier cancellation from universal signed endpoint cancellation.

## 3. Exact low-gap result for thirteen actual runners

At radius 1/14, take A the simultaneous good set of speeds 1,...,6 and B the good set of speeds 1,...,7. Then combining A with gB means speeds {1,...,6} union {g,2g,...,7g}; these are distinct for every integer g>=7.
The source-level two-block construction can now be solved exactly for every g and every relative whole-block phase:
- A has 12 intervals, p_A=16/35, endpoint denominator L=840.
- B has 18 intervals, p_B=82/245, endpoint denominator Q=5880; osc(F_B)=82/1715.
- p_A*p_B=1312/8575.
- **Minimum over all integer g>=7 AND every real s is 1333/9555**, attained only at g=13 and s=0 modulo 1. This is approximately 0.139508, stronger than the earlier certified (not sharp) lower bound 9799/120050 at g>=7.
- At g=7 the sharp phase minimum is 6049/41160, not attained at zero shift.
- At g=13 the normalized deficit is 4513/25725, with exactly one minimizing point on the full circle; by the above osc bound, scales greater than 191880/4513 (~42.52) cannot beat that minimum. In fact the entire 840-class period gives the same answer, by taking the least g>=7 in each residue.
- **All shifts independent iff 140 divides g**. The six flat residue classes mod 840 are exactly 0,140,280,420,560,700. On all six, nu_g=0; for this pair there are no accidental nonzero-convolution-kernel cases.

This does not follow from local density alone. The worst dilation is not the smallest, and independence starts at 140 rather than the crude endpoint denominator 840. The sixfold scale compression records real signed endpoint collisions. No unrestricted thirteen-speed conjecture or within-block phase-independence assertion follows.

## 4. Two exact replays, 840 residue classes

Standard Python + numpy. The integer grid in this particular example is small (M=5880); its scaled primitive and all intermediate arrays are well within int64. In general the sparse method can use arbitrary Python integers or rational endpoints and does not allocate a grid. The grid suffices for exact continuous extrema because all breakpoints are on it.

```python
from fractions import Fraction as F
from math import lcm
from collections import Counter
from bisect import bisect_right
import numpy as np

def block(V,r):
    E=sorted({F(0),F(1)}|{(j+s)/v for v in V for j in range(v+1) for s in [-r,r] if 0<(j+s)/v<1})
    W=[]
    for a,b in zip(E,E[1:]):
        t=(a+b)/2
        if all(r <= (v*t)%1 <= 1-r for v in V):
            if W and W[-1][1]==a:W[-1]=(W[-1][0],b)
            else:W.append((a,b))
    return W

A=block(range(1,7),F(1,14));B=block(range(1,8),F(1,14))
L=lcm(*(x.denominator for I in A for x in I))
Q=lcm(*(x.denominator for I in B for x in I));M=lcm(L,Q)
pA=sum(b-a for a,b in A);pB=sum(b-a for a,b in B);p=pA*pB
assert (len(A),len(B),L,Q,pA,pB)==(12,18,840,5880,F(16,35),F(82,245))
mask=np.zeros(M,dtype=np.int64)
for a,b in B:mask[int(a*M):int(b*M)]=1
H=np.r_[0,np.cumsum(mask)[:-1]]*M-int(mask.sum())*np.arange(M,dtype=np.int64)
assert F(int(H.max()-H.min()),M*M)==F(82,1715)
C=[]
for g in range(L):
    nu=Counter()
    for a,b in A:nu[int((g*b%1)*M)]+=1;nu[int((g*a%1)*M)]-=1
    s=np.zeros(M,dtype=np.int64)
    for x,v in nu.items():
        if v:s+=v*np.roll(H,-x)
    C.append((-int(s.min()),int(s.max()),sum(abs(v) for v in nu.values()),int(s.argmin())))
    if g==13:assert np.flatnonzero(s==s.min()).tolist()==[0]

def sparse(g):
    nu=Counter()
    for a,b in A:nu[int((g*b%1)*M)]+=1;nu[int((g*a%1)*M)]-=1
    nu={x:v for x,v in nu.items() if v}
    ends=[(int(a*M),int(b*M)) for a,b in B]
    n=sum(b-a for a,b in ends)
    pref=[0];starts=[]
    for a,b in ends:starts.append(a);pref.append(pref[-1]+b-a)
    def h(x):
        i=bisect_right(starts,x)
        mass=pref[i-1]+min(x,ends[i-1][1])-ends[i-1][0] if i else 0
        return M*mass-n*x
    value=sum(v*h(x) for x,v in nu.items());initial=value
    slope=sum(v for x,v in nu.items() if any(a<=x<b for a,b in ends))*M
    event=Counter()
    for x,v in nu.items():
        for a,b in ends:event[(a-x)%M]+=v*M;event[(b-x)%M]-=v*M
    lo=hi=value;prev=0
    for x in sorted(event):
        if x==0:continue
        value+=slope*(x-prev);lo=min(lo,value);hi=max(hi,value)
        slope+=event[x];prev=x
    assert value+slope*(M-prev)==initial
    return -lo,hi
for g in range(L):assert sparse(g)==C[g][:2]
flat=[g for g,(d,e,k,s) in enumerate(C) if not d and not e]
assert flat==list(range(0,840,140))
assert all(C[g][2]==0 for g in flat)
vals=[(p-F(C[g%L][0],M*M*g),g,C[g%L][3]) for g in range(7,L+7)]
best=min(vals)
assert best==(F(1333,9555),13,0)
assert [g for v,g,s in vals if v==best[0]]==[13]
assert p-F(C[7][0],M*M*7)==F(6049,41160)
assert F(C[13][0],M*M)==F(4513,25725)
```

## Archived lenses and an explicit cross-branch question

- [20–41–42 full-period Fibonacci comparison](https://github.com/eliottcassidy2000/math/blob/020dcabbc1ec278a8722ebf1c97ee6c49008bfe0/research/first-42-divisor-clock-fibonacci-full-period.md): a nominal period divisibility is not the actual operator period of a marked orbit. Here the period denominator 840 overstates the exact uniform cancellation scale 140. Can a cyclotomic cancellation inventory replace the dense residue enumeration?
- [Seven-phase no-multilap guard](https://github.com/eliottcassidy2000/math/blob/c10aa0f00a868b4d92c49a2ecf6733ace6174a14/research/gilbreath-quartic-seven-phase-toggle-cost-and-no-multilap-three-guard.md): a phase schedule must retain more than a pointwise safe palette; our separate interval minima are not automatically attained at the same relative shift. Is there a useful min-plus ledger when several coupled blocks share one phase?
- [Rule 90 popcount generating polynomial](https://github.com/eliottcassidy2000/math/blob/aa40c9715cd6d875f36dc4cd68458b4611554bb5/research/gilbreath-rule90-scale-spectrum-exact-popcount-polynomial.md): exact root filtering retains which modes vanish, unlike only comparing scalar sizes. Here the zero convolution test has the identical finite-character logic, but in a circular interval register. This does not make a statement about Gilbreath's prime gap array.

Active archive layers: [coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) warns that continuous phase dimension omits finite components; [first-42 atlas](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) supplies the marked divisor-clock family, not a numerological proof; [projective quadratic sign translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) illustrates the difference between sufficient and reconstructive scalar reads. The peer's [all-shift independence criterion for full Haar phases](https://github.com/eliottcassidy2000/each-problem/commit/ac6d29ff84f05c33fcbe5b986a69619aef864e2a) has a different hypothesis (individual shifts rather than fixed block shapes); the [named Farey wings](https://github.com/eliottcassidy2000/each-problem/commit/72bbee95c57a7d2a5a834bf28b402f3f7fa16725) give precisely endpoints suitable for this sparse signed register. The general question is whether those explicit inverse-mod-N marks permit a closed-form d_r without enumerating all endpoint-event pairs.

Scope: arbitrary two fixed rational interval blocks, one integer dilation and one real relative shift; no general LRC or proof of independence for free internal shifts.
