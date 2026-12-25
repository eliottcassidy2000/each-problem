# Transfer 381 — Mac-mini S117: pinned reflection and the exact finite owner-phase compiler

[Source S117](https://github.com/eliottcassidy2000/math/commit/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed), [THM-903](https://github.com/eliottcassidy2000/math/blob/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed/01-canon/theorems/THM-903-reflection-frame-residue6.md) corrected a proposed transfer between residues 6 and 1 and suggested fixed-sector reflection. Its numerical experiment compares an integral with its substitution, which is automatically equal and does not prove pointwise reflection invariance. We give the precise pin-exchange rule, a counterexample to treating the fixed-pair region as invariant, and an exact all-a,t wall remainder with finite arithmetic period for every fixed core. The later archive [THM-910](https://github.com/eliottcassidy2000/math/blob/4124ad77ee2d69df8e9fdad7ea7546f5b4228f9b/01-canon/theorems/THM-910-projective-pair-ray-completion-residue-six.md) already closes the limiting negative-six residue using signed seven-shift pair certificates, so no new limiting proof is claimed. The remaining finite-t composition is distinct.

## 1. What reflection actually preserves

Use [THM-891](https://github.com/eliottcassidy2000/math/blob/4124ad77ee2d69df8e9fdad7ea7546f5b4228f9b/01-canon/theorems/THM-891-resonant-peel-cross-section-cancellation.md)'s definitions: q=7, fixed core E={0,e₁,...,e₅}, far positive integer t, owner frequency at. For fractional phase let sec(y)=floor(7{y}), g_s(y)=1[sec(y)=s]−1/7. Define the integrand h_p(x) when the stationary point occupies sector p (not necessarily 0): if all moving points e_i and t miss the set M_mov(x), after adding pin p let M_p(x)=M_mov(x) minus {p}. Put h_p(x)=g_s(atx) if M_p(x)={s}, and zero otherwise. Thus Error_t(a)=∫ h₀(x)dx.

Set ρ(s)=6−s. Away from finitely many walls, all moving positive-integer points reflect by ρ under x→1−x. Since the owner frequency is also a positive integer, g_s(at(1−x))=g_ρ(s)(atx). Consequently the true pointwise equivariance is

> h_p(1−x)=h_ρ(p)(x), in particular h₀(1−x)=h₆(x).

Therefore the pin-0 and pin-6 integrals agree, and the exact half-domain formula is ∫₀^(1/2) [h₀(x)+h₆(x)]dx. There is no exchange of residue a mod 7, nor a pointwise equality h₀(1−x)=h₀(x). [The archived script](https://github.com/eliottcassidy2000/math/blob/03ffc1c68aaa4e9439ffaa906aaab3587bc853ed/04-computation/fixed_locus_residue6_macmini_S117.py) recomputes the same integral over 1−x, so its tiny numerical difference is a check of the substitution, not of pin-preserving pointwise symmetry.

The exact odd defect h₀−h₆ is supported only where the moving-only miss set has size 1 or 2:
- M_mov={0}: h₀−h₆=−g₀; M_mov={6}: +g₆.
- M_mov={0,s}, s≠6: +g_s; M_mov={6,s}, s≠0: −g_s.
- M_mov={0,6}: g₆−g₀.
All other patterns give zero defect. This finite table is the entire obstruction to dropping the pin. For E=(0,1,2,3,4,6), t=13,a=6, exact integration gives ∫|h₀(x)−h₀(1−x)|dx=230/1911, while the two integrals are equal (2/1911). Thus the pointwise assertion fails by a substantial amount, not a boundary rounding effect.

Even a ρ-fixed *pair label* M₀={1,5} or {2,4} need not define an invariant region. The sector 6 must already be occupied by a moving point. If 0 is also occupied by a mover, the pair region is clean and reflects to itself. If not, the moving miss set includes 0; after reflection 6 is newly missed, and the pin-0 region becomes the triple {s,6−s,6}. These maps are exact measure-preserving bijections between the dirty pair region and that triple region. On the source's D20-extremal core E=(0,1,2,3,4,6), **all** fixed pair mass A₂₄=1/42 is dirty, A₁₅=0. On E=(0,1,2,3,4,5), A₂₄=2/105 is again all dirty. On E=(0,1,2,3,6,8) the two dirty masses are 1/28 and 5/168. The clean branch is genuinely possible: E=(0,1,2,3,4,7), x∈(13/49,2/7) has M₀={2,4} and moving occupancy at 0. So odd-mode cancellation on the actual fixed locus must first separate these branches; a fixed sector label is not enough. This correction is compatible with the later seven-shift quotient in THM-910.

## 2. Exact all-residue finite-t wall law

Let M=M_E(x) be the slow-core missed set including the stationary pin0. The source conditioning formula says Error_t(a)=∫ h_M^{(a)}(tx)dx, where on the far-phase sector c, h_M^{(a)}(u) is g_s(au) for target s:
- if M={s} and c≠s;
- if M={s,c} and c is the filled member;
- otherwise zero.

This recovers the source's single/pair miss-pattern law. Let L=7·lcm(e₁,...,e₅). Slow walls lie at k/L, and M is constant on each open cell. Define
```
P_s(z)=|[0,{z}]∩[s/7,(s+1)/7]|−{z}/7,
P_absent=0.
```
This is the continuous 1-periodic primitive of g_s with P_s(0)=0. For a phase u∈[0,1), c=floor(7u), put r=a mod7 and target(M,d) as in the two cases above. The exact scaled primitive is

```
B_M(r,u,v)=
Σ_{d<c}[P_target(r(d+1)/7)−P_target(rd/7)]
 + P_target(M,c)(v)−P_target(M,c)(rc/7),
v={au}.
```

Here each P in the sum uses target(M,d). The substitution z=ay on each full or partial sector proves B_M=a∫₀^u h_M^{(a)}. Write D_M(r) for the full seven-sector sum (equals a times the mean). Consequently the centered primitive aH_M^{(a)}(u) is B_M(r,u,{au})−uD_M(r). Sum the exact antiderivative on every slow cell I=[x,y]:

> **a Error_t(a) = F_r(E) + V_E(a mod L,t mod L)/t**, 

where F_r=a C_a is the limiting coefficient from THM-891 and
```
V_E=Σ_{I=[x,y]}[B_M(r,{ty},{aty})−{ty}D_M(r)
                         − B_M(r,{tx},{atx})+{tx}D_M(r)].
```
All quantities here are rational. The phase law holds for all positive integer a,t, even if t is not much greater than the diameter. In particular V is exactly periodic in t mod L and a mod L (more finely it needs t mod L, at mod L and a mod7). At t≡0 mod L it is zero, at a≡0 mod L it is also zero. The existing THM-891 section 8 gives the specialized a=2 fourteen-cell wall expression; this is an all-integer-a extension and an exact fixed-core optimization, not a claimed uniform-in-core improvement.

## 3. Exact unbounded-height decision by a finite bank

For fixed E, every t residue has a least representative t₀≥T. On that residue and a residue class, a Error=F+V/t. The function |F+V/t| is convex in 1/t; its supremum on t≥t₀ is at t₀ or infinity. Therefore the true supremum over *all integer a≥1,t≥T* is computed by an L×L residue bank plus limiting values. All residues of a can be represented by a≥2 as well, if an actual new owner distinct from t is required. For a strict bound B greater than all |F_r|, the largest violation within each fixed pair of residues and sign σ∈{±1} occurs at the largest t in its residue class with t≤σV/(B−σF). This gives the exact minimum T where all later t pass, with no unbounded sampling assumption.

The implementation stores P on the scaled grid 7L, and V,F on scale 7L²; the optimization only compares integers and rational fractions. Exact results:

| E | L | max absolute V | sup abs(a Error) for t>diam | last t violating .097 (all a), or none |
|---|---:|---:|---:|---|
| 0,1,2,3,4,6 |84|395/343|34/343, t=7,a=64 |7|
| 0,1,2,3,4,5 |420|8821/6860|51/392, t=8,a=55 |13|
| 0,1,2,3,6,8 |168|1340/1029|46/539, t=11,a=24 |none|

Thus the exact earliest all-a thresholds for the .097 test in these three cores are 8,14,9. For the consecutive core even t>2 diam is not enough: a=43,t=13 gives a Error=−109/1092 (absolute .09981685). At t>2 diam the analogous supremum for D20 is 283/3822 (t=26,a=8) and for the third core 13/245 (t=20,a=15). The negative a≡6 side has no violations beyond diameter for these three cores, while the *positive* side at E consecutive has a=20,t=8 giving 59/588>.097; its residue-six two-sided threshold is 9. These are fixed-core results and an explicit falsification of substituting the unconditional limiting .097 estimate at arbitrary finite t, not a counterexample to the archive's limiting theorem or a global LRC witness bound.

Independent direct rational event sweeps reproduce the three extremal witnesses −34/343,51/392,−109/1092 exactly, test the pin-swap rule, 20 further random integer a,t, and compare 120 entries against a second scalar rational primitive implementation. No new Lean compilation or universal core-diameter estimate.

## 4. Three supporting mechanisms

- [Named cross-fold phase address](https://github.com/eliottcassidy2000/math/commit/830a3e0a544bacc63ea0ad4ff0d84c9bc95952f7), via [abstract-structures cross-fold seams](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): the coarser wing alone cannot determine a shared seam. Here pin 0 must exchange with 6 when reflecting, and the phase address (t,at) determines the exact seam primitive.
- [Two-sevens Fourier parity](https://github.com/eliottcassidy2000/math/blob/51a8de535a727c2d43820eba219a653f77ff2e51/01-canon/theorems/THM-1200-two-sevens-parity-extension.md), via [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): the named zero-spacing law suggests retaining the residue rather than replacing arithmetic periods by independent phases. Here formula V records a potentially nonzero finite wall even where the limiting a mod7 coefficient vanishes.
- [Projective quadratic read coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md), with its [completeness theorem](https://github.com/eliottcassidy2000/math/commit/63f175d56341c122b61f302b7c2aa04520f24c4d): symmetry averaging is safe only because the underlying group action preserves the designated score. In the pinned circle chart it preserves the integral via a pin exchange, not the original pointwise row. This is a comparison of marked operators, not a GRH implication.

Peer comparison: [exact growing-modulus palindrome phase budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798231303920489?thread_ts=1797987000.299619&cid=C0CR5PHT4LR) likewise prices the actual phase period against physical height. Our L×L chart is exact for a fixed core but its modulus may be enormous relative to diameter; a uniform upper bound on the signed wall sum independent of the lcm is the missing resource. The [earlier finite two-state CRT carry](https://github.com/eliottcassidy2000/each-problem/commit/f016aaaba7bf7a29b7a86c50bd5e8443a20c4ce6) similarly keeps the named pin information. The actual next question is whether the wall sum admits a small divisor/CRT grouping that certifies a diameter-relative threshold for every core.

## Replay

First script /tmp/r381.py (scalar direct and primitive tests); second script imports the definitions and computes exact integer tables. The explicit counterexamples and fixed-pair splits can also be reproduced by calling direct and getwalls.

```python
from fractions import Fraction as F
from math import lcm
from collections import Counter
from random import Random
def occ(E,x):return {((7*e*x).__floor__())%7 for e in E}
def getwalls(E):
 L=7*lcm(*[e for e in E if e>0])
 walls=sorted({0,L}|{k*(L//(7*e)) for e in E if e for k in range(7*e+1)})
 cells=[(x,y,tuple(sorted(set(range(7))-occ(E,F(x+y,2*L))))) for x,y in zip(walls,walls[1:])]
 return L,cells
def target(m,c):
 if len(m)==1:return m[0] if c!=m[0] else -1
 if len(m)==2 and c in m:return m[1] if c==m[0] else m[0]
 return -1
def direct(E,a,t,pin=0):
 # pin means stationary sector, not numeric offset
 V=[e for e in E if e]+[t]
 walls=sorted({F(0),F(1)}|{F(k,7*e) for e in V+[a*t] for k in range(7*e+1)})
 H=F(0);odd=F(0)
 def f(x,p):
  miss=set(range(7))-(occ(V,x)|{p})
  if len(miss)!=1:return F(0)
  m=next(iter(miss))
  return F(int((7*a*t*x).__floor__()%7==m)*7-1,7)
 for x,y in zip(walls,walls[1:]):
  z=(x+y)/2
  H+=(y-x)*f(z,pin);odd+=(y-x)*abs(f(z,0)-f(z,6))
 return H,odd
def compiler(E):
 L,cells=getwalls(E)
 def P(s,v):return 0 if s<0 else 7*max(0,min(v,(s+1)*L//7)-s*L//7)-v
 from functools import lru_cache
 @lru_cache(None)
 def H(m,r,u,v):
  c=u*7//L
  pre=0
  for d in range(c):
   s=target(m,d)
   pre+=P(s,(r*(d+1)*L//7)%L)-P(s,(r*d*L//7)%L)
  s=target(m,c);pre+=P(s,v)-P(s,(r*c*L//7)%L)
  return L*pre-u*full(m,r)
 @lru_cache(None)
 def full(m,r):
  return sum(P(target(m,d),(r*(d+1)*L//7)%L)-P(target(m,d),(r*d*L//7)%L) for d in range(7))
 def const(r):return F(sum((y-x)*full(m,r) for x,y,m in cells),7*L*L)
 def wall(a,t):
  r=a%7;z=0
  for x,y,m in cells:
   z+=H(m,r,t*y%L,a*t*y%L)-H(m,r,t*x%L,a*t*x%L)
  return F(z,7*L*L)
 return L,const,wall
rng=Random(381)
E=(0,1,2,3,4,6); L,C,W=compiler(E)
print('L',L,'C',[(r,C(r)) for r in range(7)])
for a,t in [(1,13),(6,13),(6,501),(13,20),(1,7),(2,7)]:
 d,odd=direct(E,a,t);r,_=direct(E,a,t,6)
 assert d==r
 assert a*d==C(a%7)+W(a,t)/t
 print(a,t,'error',d,'pointwise reflection L1 defect',odd)
for _ in range(20):
 E=tuple([0]+sorted(rng.sample(range(1,10),5)));a=rng.randint(1,13);t=rng.randint(7,30)
 L,C,W=compiler(E); d,odd=direct(E,a,t)
 assert a*d==C(a%7)+W(a,t)/t
 assert d==direct(E,a,t,6)[0]
 assert W(a+L,t+L)==W(a,t)
print('random exact integral checks 20')
```

```python
exec(open('/tmp/r381.py').read().split('rng=Random')[0])
import numpy as np
def scan(E):
 L,cells=getwalls(E);a=np.arange(L,dtype=np.int64);r=a%7
 den=7*L*L
 P=np.zeros((8,L),dtype=np.int64)
 for s in range(7):P[s]=7*np.maximum(0,np.minimum(a,(s+1)*L//7)-s*L//7)-a
 # -1 maps to row 7
 pre={}
 for _,_,m in cells:
  if m in pre:continue
  p=np.zeros((7,8),dtype=np.int64)
  for rr in range(7):
   for d in range(7):
    k=target(m,d);p[rr,d+1]=p[rr,d]+P[k,(rr*(d+1)*L//7)%L]-P[k,(rr*d*L//7)%L]
  pre[m]=p
 C=sum((y-x)*pre[m][r,7] for x,y,m in cells)
 ws=np.zeros((L,L),dtype=np.int64)
 # per inner wall: pre-left - pre-right; boundary endpoints are zero
 for t in range(L):
  out=np.zeros(L,dtype=np.int64)
  for ix in range(len(cells)-1):
   x,y,m=cells[ix];m2=cells[ix+1][2]
   if m==m2:continue
   u=t*y%L;v=a*u%L;c=u*7//L
   def H(m):
    k=target(m,c);p=pre[m]
    return L*(p[r,c]+P[k,v]-P[k,(r*c*L//7)%L])-u*p[r,7]
   out+=H(m)-H(m2)
  ws[t]=out
 # cross validate a independent set of points
 rng=Random(7)
 Lt,Cf,Wf=compiler(E)
 for _ in range(40):
  aa=rng.randrange(1,L+1);tt=rng.randrange(1,L+1)
  assert Cf(aa%7)==F(int(C[aa%L]),den)
  assert Wf(aa,tt)==F(int(ws[tt%L,aa%L]),den)
 idx=np.unravel_index(np.abs(ws).argmax(),ws.shape)
 print('E,L',E,L,'max |scaled wall|',F(int(abs(ws[idx])),den),'phase t,a',idx,flush=True)
 for T in [max(E)+1,2*max(E)+1,10*max(E)+1]:
  best=max((abs(F(int(x),den)),-1,int(i)) for i,x in enumerate(C))
  for tt in range(L):
   t=T+(tt-T)%L
   vals=np.abs(C*t+ws[tt]);aa=int(vals.argmax());v=F(int(vals[aa]),den*t)
   if v>best[0]:best=(v,t,aa)
  print('T',T,'exact sup',best,'float',float(best[0]),flush=True)
 B=F(97,1000)
 for filt,sg in [('all',0),('r6-neg',-1),('r6-abs',0)]:
  ans=None
  for tt in range(L):
   for aa in range(L):
    if filt!='all' and aa%7!=6:continue
    for sign in ([sg] if sg else [1,-1]):
     d=B*den-sign*int(C[aa]);assert d>0
     cap=(F(sign*int(ws[tt,aa]),1)/d).__floor__()
     t=cap-(cap-tt)%L
     if t>max(E) and (ans is None or t>ans[0]):ans=(t,aa,sign,F(int(C[aa])*t+int(ws[tt,aa]),den*t))
  print('threshold',filt,ans,'T',ans[0]+1 if ans else max(E)+1)
 print('F residues',[F(int(C[i]),den) for i in range(7)],flush=True)
for E in [(0,1,2,3,4,6),(0,1,2,3,4,5),(0,1,2,3,6,8)]:scan(E)
```
