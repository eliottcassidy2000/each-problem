# Transfer 324/5047 — Boxeph S50: sharp physical signed J jumps, invisible scalar walls

Source [Boxeph 2026-07-16 S50 / HYP-7107](https://github.com/eliottcassidy2000/math/commit/ae70819223a90b7fba7469f75c1b959d7d4c075f). The source replaces its 42 pair bounds by the jump range of J=N(7−N), claiming a weight-12 scalar endpoint reduction. The scalar range is true, but it is not the endpoint weight of the actual far perturbation. The distinction is substantive; we give a sharp replacement for every physical jump and a gcd-only aggregate bound. This does not disprove the numerical W₀(9)≤40 diam conclusion by itself, but its stated scalar-jump argument needs repair. Earlier transfer 318 derived the primitive for general slow cores; we now solve its simultaneous-physical-wall problem exactly for eight slow runners.

## Exact perturbation and a missing scalar mark

Let C={0,e₁,…,e₇}, distinct positive integer movers, and P(x)⊆{1,…,6} be the missing sectors among the seven equal sectors [s/7,(s+1)/7). Write n=|P|, f(n)=n(7−n). Add an integer far runner w>max C. The actual average of f(missing count) differs from the independent-phase plateau
L=∫[f(n)+n(2n−8)/7]dx
by the integral of
(2n−8)(1_{floor(7{wx})∈P}−n/7).
The equality follows from f(n−1)−f(n)=2n−8. It does not involve just the value f(n). Use
g_s(u)=clip(u−s/7,0,1/7)−u/7−(3−s)/49, 0≤u≤1,
a periodic mean-zero primitive of 1_{I_s}−1/7. Put
H_P(u)=(2|P|−8) Σ_{s∈P}g_s(u).
Integrating by parts on each slow cell (including the circle seam) gives exactly
w(J(C∪{w})−L)=Σ_{x a boundary} [H_{P(x−)}({wx})−H_{P(x+)}({wx})].
At each genuine boundary, these profiles are piecewise linear on the common seven-sector grid. In particular the true endpoint contribution can be nonzero when f(n) has no jump at all. For C={0,1,3,5,7,9,12,15}, x=1/14 and w=26, only speed 12 moves from sector 5 to 6. The old and new missing masks are {6} and {5}, both J=6, yet the primitive difference is +36/49 at phase 6/7. With C={0,1,3,5,7,9,10,14}, same x,w, the masks reverse and the contribution is −36/49. These are actual positive distinct speeds and the same named boundary, not abstract palettes.

Consequently any endpoint representation using only scalar ΔJ misses real terms. In particular the local weight-12 claim in S50 cannot be deduced merely from J's range. A different global identity could conceivably establish the target constant; no such argument is assumed.

## Sharp physical jump envelope

For arbitrary two missing masks the maximum primitive difference is 40/49, but not all pairs are possible at an instantaneous wall. Every moving slow runner advances exactly one sector, all others stay, and the zero anchor stays at 0. Encode the seven positive movers as an unordered multiset of length 7 over 14 categories (s, stay/move), s=0,…,6. For any such multiset, the old occupied mask is {0} plus the starting sectors, and the new one is {0} plus the starting or advanced sectors modulo 7. This precisely enumerates all physically possible local transitions, even coincident movers. Conversely realize every such multiset at x=1/14: a staying speed in sector s has e≡2s+1 mod14; a moving speed out of s has e≡2(s+1) mod14; choose distinct positive representatives. For phase j/7 choose w≡2j mod14 above max C, so this enumeration has no spurious local configurations.

For each m=#moving positive speeds, the following are the exact minimum and maximum of 49·(H_old−H_new):
m   count   min max
0   1716     0   0
1   6468   −18  36
2   12936  −36  36
3   17640  −36  36
4   17640  −36  36
5   12936  −36  36
6   6468   −36  36
7   1716   −36  22

There are binom(20,7)=77,520 multisets, 542,640 knot checks. Proof of completeness: linearity between knots, and 49 g_s(j/7)=7·1[j>s]−j−3+s (integer). The replay checks every multiset and all seven knots with integers. Both global extrema ±36/49 occur at equal-J physical walls, as shown above. The table is sharp separately for every m by the realization construction and its extremal configurations. Thus large coincident owner counts do not enlarge the worst primitive jump, and using the scalar jump as the sign or its magnitude as the budget is especially inappropriate. Even if one imposes a unit frame w coprime to the full period, the sharp supremum remains 36/49: replace x=1/14 by x=1/(7k), k divisible by 7, moving e≡k(s+1) mod7k, staying e≡ks+1. Choose w≡kj+1 mod7k, coprime to 7k; CRT avoids every additional prime divisor of all e. Phase approaches j/7 as k grows, so the same extrema are approached. Exact attainment above needs no unit restriction.

## GCD-only global certificate, including all simultaneous collisions

Let R_m count distinct circle walls where exactly m of the seven positive speeds move, including 0. For k=1,…,7 set
G_k=7 Σ_{A⊆C\{0}, |A|=k} gcd(A).
The common boundary set for the speeds in A is exactly the grid of 7 gcd(A) points. Double counting gives G_k=Σ_{m≥k} binom(m,k)R_m. Triangular binomial inversion yields R_m=Σ_{k≥m}(−1)^{k−m}binom(k,m)G_k. Only 127 subset gcds are needed; no scan over the period. Combining with the sharp physical table gives
−(18R₁+36Σ_{m=2}⁷R_m)/49 ≤ w(J(C∪{w})−L) ≤ (36Σ_{m=1}⁶R_m+22R₇)/49.
This is a rigorous two-sided *local-envelope* bound; it is often loose because phases/owners at different walls are correlated. It is not a uniform 40-diameter row certificate, and not asserted optimal globally. The next meaningful test is to use divisor-indexed wall classes to sum actual signed phases before taking the envelope.

## Replays and archive bridges

120 exact integral vs endpoint comparisons, 75 physical gcd-ledger comparisons to literal wall census and error; 28,672 unrestricted mask-pair knot comparisons, 542,640 physical knot checks. Exact extremizers printed. Code below contains the two standalone Python standard-library replays.

Three fresh archive lenses:
- [Equal shortlex cardinalities, different harmonic mass](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/04-computation/harmonic_shortlex_same_counts_no_log_density_probe_20260816.py): same count, distinct weighted observation. Here same J has maximal signed primitive difference, rather than harmonic mass.
- [Collatz three-digit ordered boundary lock](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/collatz-three-digit-clock-slips-ordered-boundary-lock.md): simultaneous named boundaries retain direction and cannot be inferred from a scalar status. Here the one-step categorical move fixes admissibility, and the collision multiplicity has an exact gcd law.
- [Erdős #600 fixed-cardinality parity cut](https://github.com/eliottcassidy2000/math/blob/aa7e54ae74689b2db2ae409190d9c34fd993a7c2/research/erdos600_same_order_gain_triangle_parity_cut_20261214.md): the subset incidence moments need retained names. The gcd histogram is a finite binomial-transform counterpart, not a graph extremal result.
- [Abstract structures: missed interaction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction) calls for the signed joint read; [numerology 7](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md) includes a separate seven-sector Fourier spacing occurrence; [translations: triangle degree sum to books](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) distinguishes total mass from named capacity. The new exact transfer is from named mover multiplicities to wall count, not from scalar J to signed perturbation.
- Riemann's prior signed wall spectrum is complemented by <https://github.com/eliottcassidy2000/each-problem/commit/434391f7c3747481e29031e665967a5f9a07e7aa> peer's variable-duration inverse shadow: a constant alias has one lost register, whereas J loses the sector identity. This analogy suggests retaining masks before bounding; no Collatz conclusion.

```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm, floor
from collections import Counter,defaultdict
from random import Random

def f(n):return n*(7-n)
def g(s,u):return min(max(u-F(s,7),0),F(1,7))-u/7-F(3-s,49)
def H(P,u):return (2*len(P)-8)*sum(g(s,u) for s in P)
Pbank=[frozenset(i+1 for i in range(6) if (m>>i)&1) for m in range(64)]
N=defaultdict(lambda:[F(0),None])
for P in Pbank:
 for Q in Pbank:
  for j in range(7):
   val=H(P,F(j,7))-H(Q,F(j,7))
   for key in ['all', ('dist',len(P^Q))]+(['sameJ'] if f(len(P))==f(len(Q)) else [])+(['sameN'] if len(P)==len(Q) else []):
    if val>N[key][0]:N[key]=[val,(sorted(P),sorted(Q),j)]
print(dict(N))

def slabs(C):
 D=sorted({F(k,7*v) for v in C if v for k in range(7*v+1)})
 out=[]
 for a,b in zip(D,D[1:]):
  x=(a+b)/2;hit={floor(7*(v*x%1)) for v in C}
  out.append((a,b,frozenset(set(range(7))-hit)))
 return out

def direct(C,w):
 A=slabs(C+[w])
 J=sum((b-a)*f(len(P)) for a,b,P in A)
 L=sum((b-a)*(f(len(P))+F(len(P)*(2*len(P)-8),7)) for a,b,P in slabs(C))
 return J-L
def endpoint(C,w):
 S=slabs(C);val=F(0)
 for i,(a,b,P) in enumerate(S):
  Q=S[(i+1)%len(S)][2]
  val+=H(P,w*b%1)-H(Q,w*b%1)
 return val/w
C=list(range(8));S=slabs(C)
for i,(a,b,P) in enumerate(S):
 Q=S[(i+1)%len(S)][2]
 if P!=Q and f(len(P))==f(len(Q)) and any(H(P,F(j,7))!=H(Q,F(j,7)) for j in range(7)):
  print('same J actual',C,b,sorted(P),sorted(Q), [(j,H(P,F(j,7))-H(Q,F(j,7))) for j in range(7)])
  break
rng=Random(324)
n=0
for _ in range(120):
 C=[0]+sorted(rng.sample(range(1,25),7));w=rng.randint(max(C)+1,90)
 assert direct(C,w)==endpoint(C,w);n+=1
print('exact integrals',n)
from math import gcd,comb
from functools import reduce
def counts(C):
 E=[e for e in C if e];G=[0]+[7*sum(reduce(gcd,A) for A in combinations(E,k)) for k in range(1,8)]
 R=[0]*8
 for k in range(7,0,-1):R[k]=G[k]-sum(comb(m,k)*R[m] for m in range(k+1,8))
 return R
checks=0
for _ in range(75):
 C=[0]+sorted(rng.sample(range(1,40),7));w=rng.randint(max(C)+1,130)
 R=counts(C);counter=Counter()
 for v in C:
  if v:counter.update(F(k,7*v) for k in range(7*v))
 hist=Counter(counter.values());assert R[1:]==[hist[k] for k in range(1,8)]
 val=endpoint(C,w)*w
 lo=-F(18*R[1]+36*sum(R[2:]),49)
 hi=F(36*sum(R[1:7])+22*R[7],49)
 assert lo<=val<=hi
 checks+=1
print('named collision gcd-ledger checks',checks)
for C,w in [([0,1,3,5,7,9,12,15],26),([0,1,3,5,7,9,10,14],26)]:
 S=slabs(C)
 for i,(a,b,P) in enumerate(S):
  if b==F(1,14):
   Q=S[i+1][2];print('physical extremizer',C,w,P,Q,H(P,w*b%1)-H(Q,w*b%1),f(len(P)),f(len(Q)))
from itertools import combinations_with_replacement
from collections import defaultdict
# multiply H by 49; g_s(j/7)*49 =7*[j>s]-j-3+s
V={i:[(2*i.bit_count()-8)*sum(7*(j>s)-j-3+s for s in range(1,7) if i>>s&1) for j in range(7)] for i in range(0,128,2)}
def J(mask):n=mask.bit_count();return n*(7-n)
res=defaultdict(lambda:[-999,None]);minres=defaultdict(lambda:[999,None]);cnt=defaultdict(int)
for a in combinations_with_replacement(range(14),7):
 old=new=1;m=0
 for x in a:
  s=x%7;k=x//7;old|=1<<s;new|=1<<((s+k)%7);m+=k
 P=127^old;Q=127^new
 cnt[m]+=1
 diff=[x-y for x,y in zip(V[P],V[Q])]
 for key in [m,'all']+(['sameJ',('sameJ',m)] if J(P)==J(Q) else []):
  j=max(range(7),key=diff.__getitem__);k=min(range(7),key=diff.__getitem__)
  if diff[j]>res[key][0]:res[key]=[diff[j],(a,P,Q,j)]
  if diff[k]<minres[key][0]:minres[key]=[diff[k],(a,P,Q,k)]
print('counts',dict(cnt))
for k in [0,1,2,3,4,5,6,7,'all','sameJ']+[('sameJ',i) for i in range(1,8)]:
 print(k,res[k],minres[k])
# build physical witness at x=1/14; each stay s may choose e=2s+1 mod14, moves s->s+1 choose e=2(s+1) mod14.
for key in ['all','sameJ']:
 for v in [res[key],minres[key]]:
  a,P,Q,j=v[1];E=[0];used=set()
  for x in a:
   s=x%7;move=x//7;e=2*(s+1) if move else 2*s+1
   while e in used:e+=14
   used.add(e);E.append(e)
  w=2*j
  while w<=max(E):w+=14
  print(key,'witness',sorted(E),w,P,Q,j,v[0])

```
