# Transfer 323/5047 — Boxeph S49: signed wall spectrum and exact frame extrema

Source: [boxeph 2026-07-16 S49](https://github.com/eliottcassidy2000/math/commit/e22665cdcfcee7da2e0a4c567dd0e395114c58e1), HYP-7106. The v4 per-coset CS bound loses to global CS (source battery 22–1072× versus v2's 1.8–51×). The source leaves signed cross-orthogonality optional and correctly excludes v3/v4 from its formalization manifest. This transfer develops an exact signed alternative, not a new uniform bound or a proof of LRC(14). Earlier transfers 320–322 supply the fixed-frame current identity and weighted coset sweep.

## Result 1: the actual signed wall spectrum

Take a balanced integer endpoint tape E={(p_i,e_i)}, 0≤p_i<P and Σ e_i=0 (coincident endpoints allowed). For real t put y_i={tp_i}, and let H_t(x)=Σ_{y_i≤x}e_i. Let V(t)=Var_{x uniform on [0,1]}H_t(x). At integer frame w, t=w/P, V=Q_P(w)/(4π²) in the archive normalization. The Bernoulli identity is
V(t)=(1/2)Σ_{i,j} e_i e_j B₂({t(p_i−p_j)}), B₂(u)=u²−u+1/6.
This follows by integration of the current, or Parseval on the circle. It gives a periodic real extension, not an assumption that real w has a discrete Fourier meaning.

Put c_d=Σ_{i<j: |p_i−p_j|=d}e_i e_j for d≥1. The d=0 terms are constant, so
V(t)=Σ_{d≥1} c_d [B₂({dt})−1/6],
using V(0)=0. On every open chamber V has *the same quadratic coefficient*
A=Σ c_d d²=−(Σ e_i p_i)².
In particular V is concave in every chamber, possibly affine. The identity follows by expanding (p_i−p_j)² and using balance. Its initial right slope is b=−Σ c_d d, constant term zero.

At a reduced fraction a/q (including the seam 0/1), the jump in derivative, right minus left in the periodic extension, is
J_q = −2Σ_{q|d} d c_d.
Each crossing of a fractional part through an integer has slope jump −2d. Thus *all* apparent pair crossings at a/q cancel precisely if J_q=0; the numerator a does not matter. Interior genuine wall count on (0,1) is exactly Σ_{q≥2:J_q≠0} φ(q). This is a signed count, not a sum of pair-event counts.

There is a reversible map: with M=max positive d,
d c_d = −(1/2)Σ_{k≤M/d} μ(k)J_{kd}.
The seam q=1 is needed for the very shortest lag. This is Möbius inversion over multiples. In particular the real wall spectrum determines the signed lag register, and the real curve determines that spectrum via its left and right derivatives. It does not recover the underlying marked tape uniquely (the translation has discarded endpoint names).

## Result 2: extrema on the integer unit frames

For each genuine wall r, update the polynomial coefficients by b←b+J_q and c←c−r J_q, keeping A fixed. Continuity and the jump formula prove this exact sweep. A chamber [l,r] has integer-frame interval [ceil(Pl),floor(Pr)]. When A<0 the unconstrained peak is t*=−b/(2A); clamp P t* to the interval. Only the nearest permitted integer on each side of this clamped location need be tested, including endpoints (monotonicity on either side). When A=0 take the first or last permitted integer according to slope. A unit constraint is handled exactly: for prime divisor set of P, C(x)=Σ_{d|rad(P)} μ(d) floor(x/d) counts units in 1..x. Binary search using C finds the preceding and following permitted integers, with interval clipping. The supplied small replay instead uses direct gcd steps. This gives at most two candidate evaluations per genuine chamber; unlike CS, it includes exact signed cancellations. It is not universally faster than scanning P; the number of chambers may exceed P, even in actual sections, and producing all wall denominations can be expensive for huge P. The single-frame prefix method remains useful there.

## Result 3: cross cancellation criterion and parity construction

For two balanced endpoint banks E,F, define cross-lag c_d=(1/2)Σ_{|p_i−q_j|=d} e_i f_j for d≥0, and C(t)=Cov(H_E,H_F). Polarization gives C(t)=Σ_d c_d B₂({dt}). The same wall spectrum and inversion show C(t)≡0 for all real frames iff all positive cross-lags vanish; the d=0 term then vanishes by balance. This is exact signed cancellation, not an L² magnitude estimate. Its chamber quadratic coefficient is −(Σ e_i p_i)(Σ f_j q_j), which need not be nonpositive; for positive curvature extrema lie at interval ends rather than at the vertex.

A nontrivial framewise example: reflect at any common center h. Take E even under reflection, F odd; both balanced. Under reflection (p,q)↦(2h−p,2h−q), |p−q| remains unchanged but e_i f_j changes sign. Every cross-lag cancels, so every frame gives C=0. For instance E=(h−a:+1,h:−2,h+a:+1), F=(h−b:+1,h+b:−1), any positive a,b in range. This remains true at integer frames, irrespective of gcd(w,P). It is a construction of signed banks, not a claim that arbitrary physical section owner tapes can be placed in these parity classes. A concrete next question is whether the actual R_s owner tapes admit a decomposition into opposite reflection parities plus a small residual, and whether that residual is uniformly controlled.

## Replay

Seed 323: 500 exact discrete max comparisons (all integer vs unit-only, 250 balanced random banks), 35,262 chamber-midpoint comparisons with independent literal current integration, 104 eliminated pair-wall locations, 2 zero-curvature banks. 18 actual section maxima independently scanned over units; e.g. C={0,1,2,3,5,6,8}, s=6, P=840: max 2092439/705600 at w=107 (up to other ties), 11770 chambers. This illustrates why the compression is not a universal period-saving instrument. 3,205 cross reconstruction and parity tests, including 200 inversion checks. Code below uses Python standard library only.

## Three fresh archive lenses and cross-topic registrations

- [Compound-Poisson Bernoulli lattice echo](https://github.com/eliottcassidy2000/math/blob/6bf46aec4dc5ce2cbc6aa95b57b753694987374d/research/euclid_compound_poisson_lattice_bernoulli_echo_and_slope_20261214.md): actual derivative jumps are information missing from a smooth expansion. Here jumps have a signed divisor register and are reversible.
- [Baby-Hodge det/permanent moment wall](https://github.com/eliottcassidy2000/math/blob/6bf46aec4dc5ce2cbc6aa95b57b753694987374d/07-reflections/baby-hodge-is-the-det-permanent-wall-read-through-the-moment-problem.md): divisor Möbius extraction and continuous-vs-integral realization are distinct. Here the wall curve can be inverted, but replacing restricted integer frames with its real maximum may loosen a certificate.
- [Chan–Pak projective zero-fiber bank](https://github.com/eliottcassidy2000/math/blob/6bf46aec4dc5ce2cbc6aa95b57b753694987374d/04-computation/experiments/chan_pak_zero_fiber.cpp): normalized slope bins preserve more than a total count; here the primitive denominator buckets retain all signed lag information. This is a structural analogy only.
- [Abstract structures, divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/divisor-symmetry-unit-quotient): same divisor register/exact mark distinction; [numerology first-42 table](https://github.com/eliottcassidy2000/numerology/blob/main/first-42/README.md) φ and μ now count genuine walls and invert their signed coefficient, not numerological evidence; [translations projective quadratic register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md) likewise separates signed quadratic read from the analytic burden. No GRH implication.
- Cauchy's [hexagonal zoom carry](https://github.com/eliottcassidy2000/each-problem/commit/daa5544037cda0070eb6142b9d0aa2c3ae15cc49): overlapping changes cancel at the actual marked sites. Here overlapping pair walls cancel iff their exact signed denominator bucket sums to zero; neither follows merely from equal marginal mass.

```python
from fractions import Fraction as F
from collections import Counter, defaultdict
from itertools import combinations
from math import gcd, lcm, floor, ceil
from random import Random

def lags(E):
    C=Counter()
    for (p,a),(q,b) in combinations(E,2):
        if p!=q:C[abs(p-q)]+=a*b
    return {d:c for d,c in C.items() if c}

def direct(P,E,w):
    # independent current integral at rational or integer frame
    d=defaultdict(int);d[0]=d[P]=0
    for p,a in E:d[w*p%P]+=a
    s=0;mu=nu=F(0);xs=sorted(d)
    for a,b in zip(xs,xs[1:]):
        s+=d[a];length=F(b-a,P)
        mu+=s*length;nu+=s*s*length
    return nu-mu*mu

def sweep(E):
    C=lags(E);J=Counter()
    for d,c in C.items():
        for k in range(1,d):J[F(k,d)]-=2*d*c
    J={r:j for r,j in J.items() if j}
    A=-sum(p*a for p,a in E)**2
    b=-sum(d*c for d,c in C.items())
    # polynomial A*t^2+b*t+c on each genuine wall chamber
    c=F(0);l=F(0);out=[]
    for r,j in sorted(J.items())+[(F(1),0)]:
        out.append((l,r,A,b,c))
        b+=j;c-=j*r;l=r
    return out,J

def optimize(P,E,units):
    S,J=sweep(E);best=None
    for l,r,A,b,c in S:
        lo,hi=ceil(P*l),floor(P*r)
        if lo>hi:continue
        if A<0:z=max(F(lo),min(F(hi),-b*P/F(2*A)))
        else:z=F(hi if b>=0 else lo)
        candidates=[]
        a=floor(z)
        while a>=lo and units and gcd(a,P)!=1:a-=1
        if a>=lo:candidates.append(a)
        a=ceil(z)
        while a<=hi and units and gcd(a,P)!=1:a+=1
        if a<=hi:candidates.append(a)
        for w in candidates:
            t=F(w,P);value=A*t*t+b*t+c
            if best is None or value>best[0]:best=(value,w)
    return best,S,J

def events(C,s):
 P=7*lcm(*(e for e in C if e)); moves=defaultdict(list);moves[0]=[]
 for e in C:
  if e:
   for k in range(1,7*e):moves[k*P//(7*e)].append(e)
 sec={e:0 for e in C};cnt=Counter(sec.values());prev=False;out=[]
 for x in sorted(moves):
  before=prev
  for e in moves[x]:
   cnt[sec[e]]-=1;sec[e]=(sec[e]+1)%7;cnt[sec[e]]+=1
  prev=all((cnt[j]==0)==(j==s) for j in range(7))
  if prev!=before:out.append((x,1 if prev else -1))
 if prev:out.append((0,-1))
 assert sum(a for p,a in out)==0
 return P,out

rng=Random(323);total=0;zero=0;cancel=0
for i in range(250):
 P=rng.randrange(2,45);E=[(rng.randrange(P),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(2,11))]
 E.append((rng.randrange(P),-sum(a for p,a in E)))
 for units in (False,True):
  best,S,J=optimize(P,E,units)
  assert best[0]==max(direct(P,E,w) for w in range(P+1) if not units or gcd(w,P)==1)
  for l,r,A,b,c in S:
   t=(l+r)/2
   assert A*t*t+b*t+c==direct(P,E,t*P)
   total+=1
  if units:
   C=lags(E);possible={F(k,d) for d in C for k in range(1,d)}
   cancel+=len(possible)-len(J)
   zero+=int(S[0][2]==0)
print('500 maxima, chamber midpoint checks',total,'canceled walls',cancel,'zero curvature',zero)
for C in [[0,1,2,3,4,5,6],[0,1,2,3,4,6,8],[0,1,2,3,5,6,8]]:
 for s in range(1,7):
  P,E=events(C,s)
  best,S,J=optimize(P,E,True)
  actual=max(direct(P,E,w) for w in range(1,P) if gcd(w,P)==1)
  assert best[0]==actual
  print('actual',C,s,'P',P,'M',len(E),'chambers',len(S),'max',best)
def cross(P,E,F0,w):
 return (direct(P,E+F0,w)-direct(P,E,w)-direct(P,F0,w))/2
def crosslags(E,F0):
 C=Counter()
 for p,a in E:
  for q,b in F0:C[abs(p-q)]+=F(a*b,2)
 return {d:c for d,c in C.items() if c}
def jump_data(C):
 return {q:-2*sum(d*c for d,c in C.items() if d and d%q==0) for q in range(1,max(C,default=0)+1)}
def invert(J):
 R={}
 for d in reversed(range(1,max(J,default=0)+1)):
  R[d]=-F(J[d],2)-sum(R[k] for k in range(2*d,max(J)+1,d))
 return {d:F(v,d) for d,v in R.items() if v}
n=0
for i in range(200):
 P=rng.randrange(3,55)
 E=[(rng.randrange(P),rng.choice([-1,1])) for _ in range(4)]
 E.append((rng.randrange(P),-sum(a for p,a in E)))
 B=[(rng.randrange(P),rng.choice([-1,1])) for _ in range(5)]
 B.append((rng.randrange(P),-sum(a for p,a in B)))
 C=crosslags(E,B);J=jump_data(C);assert invert(J)=={d:c for d,c in C.items() if d}
 for k in range(7):
  t=F(rng.randrange(100),rng.randrange(1,100))
  val=sum(c*((t*d%1)**2-(t*d%1)+F(1,6)) for d,c in C.items())
  assert val==cross(P,E,B,t*P);n+=1
for p in range(1,20):
 for q in range(1,20):
  P=50;E=[(20-p,1),(20,-2),(20+p,1)]
  B=[(20-q,1),(20+q,-1)]
  assert not crosslags(E,B)
  for w in [1,7,11,F(1,3),F(16,9)]:
   assert cross(P,E,B,w)==0;n+=1
print('cross reconstruction and reflection checks',n)

```
