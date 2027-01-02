# Riemann transfer 1101 — S37: arbitrary-block one-back-arc parity and exact cover gate

Source: pinned math 7aa86d85a019c1b5744e217af7c38e608234b470, both S37 inheritance audit and statistics/parity/cuts packets (2026-10-23). Read REPORT, MISTAKES, README, SYNTHESIS, exclusion/RESULT and root/ONE_BACK_ARC_CYCLE_GAS. The corrected n=8 polynomial recovery is finite-exact; n=9 collision is explicit. We extend the triangle-specific common-arc gas to arbitrary nonempty tournament blocks, not the general Chan–Pak conjecture.

## Notation and exact transfer

G_T(z)=sum over vertex-disjoint odd-cycle families of z^(number of cycles), with unused vertices allowed. H(T)=G_T(2) by established OCF, H(empty)=1. P_T(S) is the number of directed paths visiting exactly S once, equal to H(T[S]); for a marked starting/ending vertex use P^a or P_b (zero when the mark is absent). Put
R_T(z,t)=sum_{S subset V} t^|S| H(T[S]) G_{T-S}(z).
Define L_a(z,t), E_b(z,t) by the same formula with P^a, P_b respectively.

For ordered join T_1 -> ... -> T_m, m>=2, reverse only a->b with a in T_1, b in T_m. Then
G_U(z)=prod G_i(z)+(z/2)( L_a(z,1) E_b(z,1) prod_{2<=i<m} R_i(z,1) - L_a(z,-1) E_b(z,-1) prod_{2<=i<m} R_i(z,-1) ).

Proof. Internal families give the first product. Every mixed cycle must use b->a; at most one mixed cycle in a disjoint family. Its increasing block itinerary uses a directed path starting a in the first, ending b in the last, and an optional path in each interior block. Remaining vertices independently carry an internal odd-cycle family. Filtering total length by t=±1 keeps precisely odd cycles. The direct length-two path a->b was removed, but its even length cancels identically in this filter. All other itineraries use only retained arcs. Each actual mixed cycle has a unique start immediately after the closing arc, so no division by length. This proof holds even for reducible blocks; if every block is strong and m>=3, U is strong (singleton blocks count as strong). For m=2 it is also strong unless both blocks are singletons, since otherwise a forward cross-arc survives and the reversed arc supplies a return.

## Universal negative-channel cancellation and its precise defect

In the commuting square-zero algebra, put X=sum x_v and C=sum_{odd cycles D} x_{V(D)}. The marked gas is exp(X+zC), and the marked H series is exp(X+2C). Both X and C are odd under simultaneous x->-x. Thus
R_T(z,1)=[x_V] exp(2X+(z+2)C),
R_T(z,-1)=[x_V] exp((z-2)C).

The latter is EXACTLY the odd cycle *cover* polynomial (all vertices occupied, no singletons), evaluated at z-2. This gives the entire order of cancellation at z=2: it is the smallest number of odd directed cycles in a vertex-spanning disjoint cover, or identically zero if no such cover exists. No cancellation of the lowest nonzero coefficient is possible because all cover counts are positive. For any nonempty interior block, R_T(2,-1)=0. Therefore for m>=3,
H(U)=prod H(T_i)+L_a(2,1) E_b(2,1) prod_{2<=i<m} M(T_i)
where M(T)=sum_{S}H(T[S])H(T-S)=sum_{odd-cycle packs F}4^|F| 2^(#unused vertices).
This proves the disappearing parity channel of S37 for arbitrary blocks. For triangles L=E=3, M=12 and gives H(U_m)=3^m+9*12^(m-2), m>=3. The m=2 endpoint-only case must retain both channels. It is not just a parity slogan or a full count-realizer: the needed marked nonnegative endpoint counts and interior multiplicative tariffs remain.

Divisibility: M(K1)=2, and every block of size >=2 has M divisible by 4, because every summand has exponent 2|F| + #unused >=2. This yields a strict structural modulus for the added positive correction, 2^(number singleton interiors + 2 number other interiors). For size >=3, M/4 is odd iff the number of spanning odd single cycles is odd, since all other terms have exponent >=3. For even size >=4 M is divisible by 8. These are lower bounds, not equality claims for arbitrary endpoint factors.

## Cross-connections and limits
- THM-002 OCF: the marked exponential is the literal disjoint-support product, not an unrestricted exterior sign representation.
- THM-4757 linear-forest expansion: run reversal and odd-cycle parity have separate meanings; the cancellation here uses vertex sign, not edge parity.
- THM-506 permanental companion: a full cover at z-2 retains a special marked cycle-count coordinate, not a scalar spectrum reconstruction.
- Peer Nemenyi's Hamilton cooperative core partition result (Slack 1798876682.932789, S24 commit 63e2f815b803d74aef1c807a120308cffc4b0030) also relies on literal support, and distinguishes singleton SCCs. Our transfer is different: singleton interior modules have the smallest 2-adic tariff, while all nontrivial interiors cost at least two bits. Peer Cauchy/Hadamard physical run compression likewise requires actual linked segments, not an independence assumption. No general LRC or Sierpinski conclusion.

## Independent exact tests

750 signed-cover polynomial evaluations for random labeled block orders 1–6 at z=0,1,2,3,5; 350 full reversed-arc gas comparisons on mixed block sizes, including m=2. Direct permutation paths and recursive cycle pack/cover enumerations independent of the exponential proof. All 1100 passed.

```python
from itertools import permutations,product
from random import Random
from functools import lru_cache
from math import comb
R=Random(37)
def pc(A,S,start=None,end=None):
 if not S:return int(start is None and end is None)
 return sum((start is None or p[0]==start) and (end is None or p[-1]==end) and all(A[a][b] for a,b in zip(p,p[1:])) for p in permutations(S))
def subs(S):
 for b in range(1<<len(S)):
  yield tuple(x for i,x in enumerate(S) if b>>i&1)
def gas(A):
 @lru_cache(None)
 def f(S,z):
  if not S:return 1
  a,*T=S
  ans=f(tuple(T),z)
  for U in subs(T):
   if len(U)<2 or len(U)%2:continue
   c=sum(all(A[x][y] for x,y in zip((a,)+p,p+(a,))) for p in permutations(U))
   ans+=z*c*f(tuple(x for x in T if x not in U),z)
  return ans
 return f
def mat(n):
 A=[[0]*n for _ in range(n)]
 for i in range(n):
  for j in range(i+1,n):A[i][j]=R.randrange(2);A[j][i]=1-A[i][j]
 return A
def blocks(As):
 n=sum(map(len,As));A=[[0]*n for _ in range(n)];o=0
 for B in As:
  for i in range(len(B)):
   for j in range(len(B)):A[o+i][o+j]=B[i][j]
   for j in range(o+len(B),n):A[o+i][j]=1
  o+=len(B)
 A[0][-1]=0;A[-1][0]=1
 return A
def read(A,z,t,start=None,end=None):
 S=tuple(range(len(A)));f=gas(A)
 return sum(t**len(U)*pc(A,U,start,end)*f(tuple(x for x in S if x not in U),z) for U in subs(S))
def literal_cover(A,z):
 S=tuple(range(len(A)))
 @lru_cache(None)
 def f(S):
  if not S:return 1
  a,*T=S
  return sum(z*sum(all(A[x][y] for x,y in zip((a,)+p,p+(a,))) for p in permutations(U))*f(tuple(x for x in T if x not in U)) for U in subs(T) if len(U)>=2 and len(U)%2==0)
 return f(S)
checks=0
for n in range(1,7):
 for _ in range(25):
  A=mat(n);S=tuple(range(n))
  for z in (0,1,2,3,5):
   assert read(A,z,-1)==literal_cover(A,z-2)
   checks+=1
for sizes in [(1,1),(2,3),(3,3),(1,1,1),(2,1,3),(3,2,3),(1,3,1,2)]:
 for _ in range(10):
  As=[mat(n) for n in sizes];A=blocks(As);n=len(A);g=gas(A)
  for z in (0,1,2,3,5):
   base=1;plus=minus=1
   for i,B in enumerate(As):
    s=tuple(range(len(B)));base*=gas(B)(s,z)
    kw={'start':0} if i==0 else {'end':len(B)-1} if i==len(As)-1 else {}
    plus*=read(B,z,1,**kw);minus*=read(B,z,-1,**kw)
   assert g(tuple(range(n)),z)==base+z*(plus-minus)//2
   checks+=1
print(checks,'exact tests')

```
