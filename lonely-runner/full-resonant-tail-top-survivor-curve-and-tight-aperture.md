# Full top-chamber distribution for the primorial resonant-tail family

Historical source [KPS S9 actual handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1152-from-kind-pasteur-2026-06-19-kps-s9-lrc-max-min-spectral-g.md). **Deduplication:** the old open saturation language is superseded in the current [THM-539 scope notice](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-539-lrc-maxmin-second-point-spectrum-and-primorial-dip.md). [Session 114 GENERAL_CORE](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/GENERAL_CORE.md) already proves the uniform all-prime cascade and exact maximum. The present transfer independently recovers that result by a single-hole phase argument, then gives an entire upper survivor curve for arbitrary appended speed and the general tight/nonresonant terminal aperture. It does NOT claim the primorial cascade is newly discovered.

Let q>=3, C_q={1,...,q-1,q+1}, and append any positive integer v. For threshold h in [1/(q+2),1/q] put epsilon=1/q-h. For each unit j mod q let r=(-j^{-1}) mod q, represented in [1,q-1], and d_r=r except d_1=q+1. Define the cumulative good function on the real line by

    Lambda_h(x) = (1-2h) floor(x) + clip({x}-h, 0, 1-2h).

Then the entire strict survivor mass of C_q union {v} on the upper chamber is exactly

    |G(h)| = (2/v) sum_{j unit mod q} [
       Lambda_h(vj/q + v epsilon/d_r) - Lambda_h(vj/q)
    ].

In particular if v=qm the integer center phase cancels and this becomes

    |G(h)| = (2/(qm)) sum_{r unit mod q} Lambda_h(m(1-qh)/d_r).

The formula handles any number of tooth wraps inside the core window, not just the final maximizing cell. It computes exact rational mass at every rational threshold directly from one marked unit bank.

## Single-hole proof of the upper chamber

Use the independent [all-order single-hole survivor theorem](https://github.com/eliottcassidy2000/each-problem/commit/992173f7f9a5b44f8b78a45655a701a3502e7117) with n=q+2 and deleted speed e=q. Every strictly safe core point at h>=1/(q+2) is near a primitive center j/q: from the positive side write t=(j+delta)/q. The all-order phase test is 0<=delta<(1-qh)/d_r, r=-j^{-1}, because the largest representative of that nonzero residue in [1,q+1] is precisely r, except q+1 for r=1. There is no retained multiple of q. Reflection covers the negative sides, and different windows are disjoint except their central endpoints. Thus the positive side is the interval from j/q to j/q+epsilon/d_r. Integrate the tail's periodic good indicator on this interval, rescaling by v. Lambda_h is exactly its cumulative primitive. This proves the boxed distribution without assuming a fixed tail phase.

The inherited maximum follows immediately. If q does not divide v, every primitive center remains safe at1/q. If v=qm and a common clearance h exceeds the floor, within a core window the tail requires m*delta>=h and the largest representative constraint gives delta<=(1-qh)/d_r. Thus h<=m/(qm+d_r); minimizing d_r yields s(q), the least prime not dividing q. Conversely if this value exceeds the floor, choose the corresponding outer endpoint with m*delta=h, so all constraints are attained. When 2m<=s(q), the primitive (q+2)-grid gives the floor since (q+2) does not divide qm (m<(q+2)/2). Therefore the known exact formula is recovered:

    M=1/q if q does not divide v,
    M=max(1/(q+2),m/(qm+s(q))) otherwise.

For the latter formula the positive strict branch's two optimizing points and last-cell slope 2(1/s(q)+1/(qm)) are the inherited Session114 results. We independently checked the maxima by opposite-wall clocks for q=3..100 and m=1..20, plus (210,5),(210,6),(2310,7): 1,963 cases covering 70,917,510 clocks. Thus q210,m5 is truly tight while q210,m6 gives6/1271, and q2310,m7 gives7/16183, all already inherited rungs. The unbounded prime-gate small positive excess is likewise a recovered result, not a fresh claim.

## General terminal slopes beyond the strict resonant branch

Define B as the limit |G(M-epsilon)|/epsilon for epsilon down to zero.

**Nonmultiple v.** The only maximizing centers remain primitive j/q. On each positive side the core aperture is epsilon/d_r. A new active wall arises only if vj=-1 mod q, which requires gcd(v,q)=1. If v is not a unit there is no change; if it is, that unique positive side has r=v mod q and the added speed replaces its owner by max(d_r,v). Reflection duplicates the effect. Hence

    B=2 sum_(r unit) 1/d_r, if gcd(v,q)>1;
    B=2 sum_(r unit) 1/d_r - 2*(1/d_u-1/max(d_u,v)), u=v mod q, otherwise.

This extends the fixed-q12 slope formula of [Session114 RESONANT_TAIL](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session114_continuation_symmetry_20261030/lrc/RESONANT_TAIL.md).

**Tight multiple v=qm, 2m<=s(q).** All maximizing points are exactly the primitive units j/(q+2). To see this, a point at the floor with ||qt||>=floor is a maximizing point of the FULL AP and hence one of those units. Otherwise the single-hole proof with closed retained inequalities and strict deleted inequality puts the point in a q-centered window: the primitive and no-wrap arguments remain valid since delta<floor. If 2m<s(q), its potential resonant value is strictly below the floor, contradiction. If equality holds, s(q)=2 and m=1, which is simply the full AP itself. Every primitive (q+2)-grid point is allowed by the tail, as in the inherited proof above.

For q even, neither q nor v is a unit modulo q+2; v does not vanish there either. Thus deleting q and adding v changes none of the active unit owners at these grid maximizers. By compactness and continuity there are no other maximizers, and for sufficiently small epsilon only these local windows remain. For q odd the only tight case is m=1, the full AP. The terminal slope in all tight cases is therefore precisely the AP's:

    B = 2 sum_{r gcd(r,q+2)=1, 1<=r<q+2} 1/r.

In particular the terminal aperture is independent of which tight multiple is appended. This restricts the actual level-set geometry beyond the common maximum value; it is not a classification of arbitrary tight cores.

## Replay

Independent exact Fraction wall sweeps checked 2,550 full upper-curve values and 1,157 nonresonant/tight terminal slopes:

```python
from fractions import Fraction as F
from math import gcd
from random import Random
R=Random(8217)
def lam(x,h):
 k=x//1;y=x-k;return (1-2*h)*k+min(1-2*h,max(F(0),y-h))
def formula(q,v,h):
 e=F(1,q)-h; z=F(0)
 for j in range(1,q):
  if gcd(j,q)!=1:continue
  r=(-pow(j,-1,q))%q;d=q+1 if r==1 else r; a=F(v*j,q);z+=lam(a+v*e/d,h)-lam(a,h)
 return 2*z/v
def sweep(S,h):
 E=[]
 for v in set(S):
  for k in range(v):E.append(((k+h)/v,-1));E.append(((k+1-h)/v,1))
 E.sort();i=0;active=len(set(S));last=F(0);z=F(0)
 while i<len(E):
  t=E[i][0]
  if active==0:z+=t-last
  while i<len(E) and E[i][0]==t:active+=E[i][1];i+=1
  last=t
 return z
n=0
for q in range(3,23):
 for v in range(1,3*q+1):
  for h in [F(1,q+2), (F(1,q+2)+F(1,q))/2,F(1,q)]:
   S=list(range(1,q))+[q+1,v];assert formula(q,v,h)==sweep(S,h),(q,v,h,formula(q,v,h),sweep(S,h));n+=1
for _ in range(300):
 q=R.randrange(3,45);v=R.randrange(1,10*q+1);r=F(R.randrange(0,100),100);h=F(1,q+2)+r*(F(1,q)-F(1,q+2));S=list(range(1,q))+[q+1,v];assert formula(q,v,h)==sweep(S,h);n+=1
# terminal coefficients at nonmultiple and tight cases verified at two very small eps
slope_n=0
for q in range(3,35):
 s=next(u for u in range(2,q) if gcd(u,q)==1)
 for v in range(1,2*q+1):
  S=list(range(1,q))+[q+1,v]
  if v%q:
   rho=F(1,q);d=[(q+1 if r==1 else r) for r in range(1,q) if gcd(r,q)==1]
   if gcd(v,q)==1:
    rr=v%q;old=q+1 if rr==1 else rr;d.remove(old);d.append(max(old,v))
   coef=2*sum((F(1,x) for x in d),F(0))
  elif 2*(v//q)<=s:
   rho=F(1,q+2);coef=2*sum((F(1,x) for x in range(1,q+2) if gcd(x,q+2)==1),F(0))
  else:continue
  eps=F(1,10*q**4*max(S));assert sweep(S,rho-eps)==eps*coef,(q,v,rho,coef,sweep(S,rho-eps));slope_n+=1
print('PASS',n,'whole curve',slope_n,'terminal slopes')

```

The earlier exact family spectrum is credited; the complete survivor read retains every primitive center's actual tail phase and permits a new aperture calculation for arbitrary q. No assertion about the global second spectrum minimum, arbitrary core, or unrestricted Lonely Runner is made.
