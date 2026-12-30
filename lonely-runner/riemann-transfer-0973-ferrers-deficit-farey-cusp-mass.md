# Transfer 973 — the Ferrers deficit chart has an exact Farey bulk and finite boundary bank

Stable archive ID boxeph:2026-07-21:S221, record 4537 of frozen manifest. Read [actual S221 commit](https://github.com/eliottcassidy2000/math/commit/672f0516a85de3847667138321a0aaf7064607f3) (HYP-8885, cusp frame as diagnostic). Its spectral-fiber and radial-kernel analogies are not a modular form identity. In particular do not infer a proof of LRC from genus or a generic main-term/obstruction split. Here a **literal** finite boundary correction can be derived in the actual near-maximal core geometry, answering the [peer's Ferrers classification and live-mass question](https://github.com/eliottcassidy2000/each-problem/commit/697789572dfd2f5d912cf1c86c5045b69eaec8eb). We use its proven stable chart, including named partition displacements, not just its color count.

## 1. Denominator-only exact live window formula

Let an integer speed set S contain every speed 1..L, and let M=max S, N>L an integer threshold denominator. Put T=S\[1,L], K=max(M−L,N−L). Define G={t∈[0,1]: ||vt||≥1/N for all v∈S}.

For each ordered coprime b,d≤L with L<b+d=s≤N, there is exactly one adjacent Farey gap a/b<c/d of order L with these denominators. The baseline live component in this gap is

    a/b+1/(Nb) ≤ t ≤ c/d−1/(Nd).

These are the only possible components: every reduced center of denominator ≤L occurs; other centers merely duplicate it with no larger radius. Further, no danger interval centered outside the Farey gap intrudes farther than the corresponding endpoint's own danger interval. For example k/v<a/b implies a/b−k/v≥1/(bv), and

    k/v+1/(Nv) ≤ a/b+1/(Nb)

because 1/(bv)≥1/(Nv)−1/(Nb) iff N≥b−v, which holds since b≤L<N. Equality of centers is also harmless (the duplicate denominator v is a multiple of b). Use the analogous inequality on the right. This holds for arbitrarily large tail speed v, not just reduced centers.

Inside the gap every center k/v has a unique representation

    (k,v)=u(a,b)+w(c,d), u,w positive integers.

Indeed the basis is unimodular and strict interposition makes both integral coordinates positive, even if the fraction is unreduced. In normalized coordinate x=bd(t−a/b) the base live interval is [d/N,1−b/N]. For each (u,w) positive with v=ub+wd∈T remove exactly the OPEN interval

    (wd/v−bd/(Nv), wd/v+bd/(Nv)).

No other data from the numerators a,c are needed. Keep zero-length survivors as points; divide each remaining interval length by bd for physical mass. Distinct Farey gaps remain separated by positive danger neighborhoods, so counts of connected components and of positive-length components also add. This is already an exact formula in the named partition coordinates (because S itself is decoded by the Ferrers chart).

## 2. Actual bulk/cusp compression

If min(b,d)>K then s+min(b,d)>L+K≥M. Therefore the only possible tail center in the gap is its mediant (u,w)=(1,1), with speed s. If s∉T the entire baseline component survives, with length

    (N−s)/(Nbd).

If s∈T its danger interval kills the entire component, including endpoints: the distance from its center d/s to either baseline endpoint in x is respectively d(N−s)/(Ns), b(N−s)/(Ns), both STRICTLY below radius bd/(Ns) since min(b,d)>K≥N−s. This includes s=N (isolated-point case).

Thus the bulk mass is exactly

    Σ_{L<s≤min(N,2L), s∉T} [2(N−s)/(Ns)] ·
       Σ_{max(K+1,s−L)≤b≤min(L,s−K−1), gcd(b,s)=1} 1/b.

The inner sum uses the symmetric identity 1/[b(s−b)]=(1/b+1/(s−b))/s. It can equally be read by divisor Möbius inversion: Σ_{q|s} μ(q)/q (H_floor(U/q)−H_floor((l−1)/q)), with l,U the displayed limits. For bulk component count replace the mass by the corresponding coprime counts, including s=N; omit s=N for positive-length counts.

Only boundary pairs with b≤K or d≤K remain. There are at most 2K(N−L) ordered pairs to clip, independent of the overall large n in a fixed-deficit family. For a given boundary pair the positive u,w obey (u−1)b+(w−1)d≤M−s<K, so at most (K+1)^2 tests are needed. Use the explicit open-interval clipping of section 1. The bulk cost is harmonic/number-theoretic, not a quadratic traversal of all Farey fractions, and the correction is an O(K^4) bank of elementary rational interval tests. For fixed K and N−L, the boundary mass is O_K(N^−2) as N→∞, because the smaller denominator is fixed, the larger is N−O(K), and each baseline width is O_K(1/N²). The bulk is O_K(log N/N²), by the truncated harmonic sum. No assertion that this correction is an actual modular cusp form.

## 3. Positive surviving width for every stable Ferrers core, and a large-breaker theorem

Take the peer's stable deficit chart, n≥10D+3, D≥1. Remove the zero parts of λ; let r=height, w=width (zero for empty). Use the sharper prefix L=n−r, M=n+w; choose N=n+2. The chart has r,w≤2D+1. Counting the chosen color on the first row and first column gives r+w≤2D+2 (if the corner is black, ceil(r/2)+ceil(w/2)−1, otherwise floor(r/2)+floor(w/2)). For empty λ take L=n,M=n.

Among integers L+1,...,N−1 there are r+1 positions but only r tail speeds, so at least one s is missing. Choose b,d coprime with b+d=s near s/2:
- odd s: b=(s−1)/2;
- s=2m even: b=m−1 if m even, b=m−2 if m odd.

In all cases d=s−b, gcd(b,d)=1 and min(b,d)≥floor(s/2)−2; the chosen b,d≤L for the stable range. The local rather than global bulk criterion suffices: min(b,d)>max(M−s,N−s) ensures that no nonmediant positive (u,w) has denominator ≤M. The possible mediant s is missing. In this range M−s≤r+w−1≤2D+1 and N−s≤r+1≤2D+2, while min(b,d)≥4D−1>2D+2 for D≥2. For D=1 the same works n≥17. The 22 stable diagrams at D=1, n=13..16 give the same width bound by exact clipping (replay below). The empty partition also satisfies the argument since r=w=0 and M−s<0.

Therefore every stable core of size n with deficit≤D has a positive interval of length at least **4/(n+2)^3**, because s<N and bd≤s²/4. In particular any one additional positive integer speed z≥(n+2)^2/2 cannot erase it: each component of its open danger set has length 2/((n+2)z)≤4/(n+2)^3, too short to contain the closed core interval. This gives a concrete finite-height reduction for LRC on this restricted one-extra-speed family, not for all n+1 speeds or all LRC instances. Arithmetic of the named omitted denominator is indispensable; two cores of equal kissing count can have very different live mass.

## 4. Exact independent replay

The first algorithm clips the entire union of center neighborhoods in physical coordinates from the whole speed list. The second uses only denominator pairs, and clips exceptional gaps using the above equation. Both count isolated points, positive intervals and mass. 574 stable diagram/size pairs with D=1..4, four n per D, plus 10 founder checks; all three outcomes agree. For example at n=12 the AP mass is 6617/194040 and its maximal-kissing twin 426/35035, reproducing transfer 972.

```python
from fractions import Fraction as F
from math import gcd
def direct(S,N):
 I=sorted((max(F(0),F(k*N-1,v*N)),min(F(1),F(k*N+1,v*N))) for v in S for k in range(v+1))
 r=I[0][1]; mass=F(0); c=pos=0
 for x,y in I[1:]:
  if x>=r:
   c+=1;mass+=x-r;pos+=x>r;r=y
  else:r=max(r,y)
 return mass,c,pos
def subtract(I,l,r):
 J=[]
 for a,b in I:
  if r<=a or l>=b:J.append((a,b));continue
  if a<=l:J.append((a,min(b,l)))
  if r<=b:J.append((max(a,r),b))
 return J
def compiler(S,L,N):
 M=max(S);K=max(M-L,N-L);tail=set(S)-set(range(1,L+1))
 bulk=edge=F(0);c=pos=bc=ec=0
 for s in range(L+1,min(N,2*L)+1):
  for b in range(max(1,s-L),min(L,s-1)+1):
   d=s-b
   if gcd(b,d)!=1:continue
   if min(b,d)>K:
    if s not in tail:
     z=F(N-s,N*b*d);bulk+=z;c+=1;pos+=z>0;bc+=1
    continue
   I=[(F(d,N),1-F(b,N))]
   for u in range(1,(M-d)//b+1):
    for w in range(1,(M-u*b)//d+1):
     v=u*b+w*d
     if v in tail:
      x=F(w*d,v);h=F(b*d,N*v);I=subtract(I,x-h,x+h)
   edge+=sum((y-x)/(b*d) for x,y in I);c+=len(I);ec+=len(I);pos+=sum(y>x for x,y in I)
 return bulk+edge,c,pos,bulk,edge,bc,ec
def parts(w,h,prefix=()):
 yield prefix
 if h:
  for a in range(1,w+1):yield from parts(a,h-1,prefix+(a,))
def speed(n,D,lam):
 L=n-4*D-1;T=n-L
 h=list(reversed(lam+(0,)*(T-len(lam))))
 return list(range(1,L+1))+[L+i+d for i,d in enumerate(h,1)]
def wt(n,lam):
 return sum((n+j+c)%2 for j,a in enumerate(lam,1) for c in range(1,a+1))
ct=0
for D in range(1,5):
 for n in [10*D+3,10*D+4,10*D+23,10*D+24]:
  for lam in parts(2*D+1,2*D+1):
   if wt(n,lam)>D:continue
   S=speed(n,D,lam);r=compiler(S,n-4*D-1,n+2);z=direct(S,n+2)
   assert r[:3]==z,(D,n,lam,r,z)
   ct+=1
print('tests',ct)
for n in [12,20,21,40,41]:
 for S in [list(range(1,n+1)),list(range(1,n))+[n+1]]:
  r=compiler(S,n-1,n+2);assert r[:3]==direct(S,n+2)
  print(n, S[-1],r)

for n in range(13,17):
 for lam in parts(3,3):
  if wt(n,lam)>1:continue
  S=speed(n,1,lam);N=n+2
  I=sorted((max(F(0),F(k*N-1,v*N)),min(F(1),F(k*N+1,v*N))) for v in S for k in range(v+1))
  right=I[0][1];width=F(0)
  for x,y in I[1:]:
   if x>=right:width=max(width,x-right);right=y
   else:right=max(right,y)
  assert width>=F(4,N**3)
```

Three fresh archive lenses: [denominator-only Farey return](https://github.com/eliottcassidy2000/math/commit/29060c5b559fc9e9de8f6d341718b2ec8e3629ca) keeps the Farey pair rather than sampling the chamber; [lonely envelope's second Farey layer](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf) pinpoints the mediants, here with exact tail clipping; [doubling-family Farey rings](https://github.com/eliottcassidy2000/math/commit/683b9e064f7e96c6911b4ee4b7428a051ade8fbe) isolate small denominator failures. S221's diagnostic cusp frame thus receives one literal finite residual rather than a claimed automorphic identity. The peer's checkerboard Ferrers marks become a precise bulk exclusion and a bounded boundary bank. To close the restricted one-extra-speed range below N²/2 needs additional arithmetic across several surviving gaps, not more bookkeeping alone.
