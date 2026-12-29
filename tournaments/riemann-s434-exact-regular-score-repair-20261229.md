# Transfer 942 — the triangle-ground-state distance is an exact capacitated matching

Source [Opus S434 / THM-1820](https://github.com/eliottcassidy2000/math/commit/2068dcad9dba755ded2c376705971f843aeb5c81), literal broadcast. Its corrected triangle extremality is classical score variance. Regular need not doubly regular; Hamilton counts are not a function of scores, and there is no demonstrated binary-form apolar identification. This note turns the actual score objective into an exact distance theorem, a monotone optimal algorithm, and a sharp classification of all one-flip traps.

## Exact distance and min-cut certificate

Let n=2m+1, scores d_i, e_i=d_i-m, surplus shore P={i:e_i>0}, deficit shore N={j:e_j<0}. Write D=sum_P e_i=sum_N(-e_j). Set M to the maximum number of directly repairable units: a bipartite capacity-one arc i->j exists iff i in P, j in N and i beats j. Source capacities e_i, sink capacities -e_j. Then

    distance(T, regular tournaments) = 2D-M.

All distances are counted by physical edge reversals to any regular tournament with the same vertex labels. Equivalently, by integral max-flow min-cut,

    distance = D + max_{A subset P, B subset N}
       [sum_{i in A} e_i + sum_{j in B} e_j - #arcs(A -> N\B)].

This is an exact polynomial-time algorithm and dual optimality certificate (one bipartite flow, followed by at most 2D actual flips).

**Lower bound.** Any regular target differs on a set of original directed arcs, regarded as a unit-capacity flow with net divergence e_i at every vertex. Decompose this integral flow into D unit paths from P to N plus directed cycles (discard cycles for a lower bound). One-edge paths form a feasible bipartite direct matching, at most M. All other paths cost at least two arcs, hence total at least M+2(D-M)=2D-M.

**Upper bound with monotonicity.** Reverse arcs of a maximum direct matching; they are distinct, never overshoot balanced scores, and each transfers one unit from a surplus to a deficit. In the residual board there is NO arc from a still-surplus site to a still-deficit site, since such an edge wasn't used (if used it now points backward), and an unused edge would increase the original feasible matching.

At any residual P-site u and N-site v, we have d(u)>d(v). If u does not beat v, there exists w with u->w->v: otherwise v would beat every outneighbor of u, as well as u, contradicting d(u)>d(v). In the residual no-direct situation the intermediary w is necessarily score-balanced, because a surplus w beating v or u beating a deficit w would be a forbidden direct arc. Reverse u->w and then w->v. Net transfers one unit from u to v, w is unchanged after the pair, and the residual surplus/deficit sets only shrink, while all arcs between them remain as before. Repeat D-M times. Total cost M+2(D-M), as claimed.

The classical score formula gives the triangle deficit from the regular maximum

    Delta = c3_max-c3(T) = (1/2) sum_i e_i².

Every direct flip reduces Delta by e_u-e_v-1>=1. In each residual two-step path, the first flip to the neutral w reduces Delta by e_u-1>=0, and the second by -e_v>=1. Thus the shortest repair can always be ordered with *no decrease in the number of directed triangles*. The plateau move, not an uphill-energy move, is enough.

## Sharp equality band and complete one-flip trap classification

The exact distance yields

    D <= distance <= 2D <= min(2 Delta, sqrt(2n Delta)).

Indeed |e_i|<=e_i² and Cauchy–Schwarz bounds sum |e_i|. For Delta>0, distance=2 Delta iff all deviations lie in {-1,0,+1} AND no surplus site beats a deficit site. Equivalently these are exactly the nonregular boards that admit **no strictly triangle-improving single arc flip**.

Proof of the reverse local statement: a flip of u->v improves c3 iff e_u-e_v>=2. If no such arc and the board is nonregular, take any surplus u, deficit v. Then u cannot beat v and must have a two-step u->w->v as above. Both differences along the directed path are <=1, whence e_u-e_v<=2. Since e_u>=1 and e_v<=-1, they must be +1,-1. This applies to every surplus and deficit pair. Conversely these score values and the absence of all + to - arcs mean no improving flip exists. Such a trap can always escape in exactly two flips, the first preserving c3 and the second improving c3.

Let k=Delta in these equality carriers; each of the two nonzero shores has size k. Necessarily k<=(n-2)/3: counting all outgoing arcs from P gives k(m+1)<=binom(k,2)+k(n-2k). Conversely for *every* integer 1<=k<=floor((n-2)/3) the sharp bound 2Delta is attained by a literal construction. Take P,N of size k and Z of size z=n-2k (odd). Orient N->P and choose any near-regular T_P; T_N is its converse under the pairing P_i↔N_i. Let the internal P_i degree be d_i. Select exactly p_i=m+1-d_i of the z neutral sites to be beaten by P_i; make the cross contact of N_i complementary at each neutral site. This is possible: 0<=p_i<=z follows from d_i>=floor((k-1)/2) and 3k<=2m-1. Make Z regular. Then each P_i has degree m+1, each N_i has degree (k-1-d_i)+k+z-p_i=m-1, and each neutral site wins against one of each pair plus (z-1)/2 inner neighbors, total m. Hence Delta=k, M=0, distance=2k. This classifies precisely the nonzero deficit range where the universal linear bound 2Delta is sharp.

In particular order five already permits a strict one-flip trap with Delta=1 requiring exactly two flips. Order three does not. The index k can grow linearly, so this is not merely a tiny-board artifact. The result does not constrain H on a repaired regular board, and is distinct from the [completed carousel packing gap](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d3b679c4aa355bf4617254d195f7996721b0cc6), which asks for an optimum *within* the regular fiber.

## Exact finite replay

2032 source tournaments (every labeled tournament at n=3,5, plus 1000 n=7), compared with *every* regular target at the respective order (2,24,2640). 817 explicit equality constructions at all allowed k for odd n through 101.
```python
from itertools import combinations
import random
def graph(n,mask):
 S=[[0]*n for _ in range(n)]
 for b,(i,j) in enumerate(combinations(range(n),2)):
  S[i][j]=int(bool(mask>>b&1));S[j][i]=1-S[i][j]
 return S
def formula(S):
 n=len(S);m=(n-1)//2;e=[sum(row)-m for row in S];P=[i for i,x in enumerate(e)if x>0];N=[i for i,x in enumerate(e)if x<0];D=sum(e[i]for i in P)
 M=D
 for a in range(1<<len(P)):
  A=[i for j,i in enumerate(P)if a>>j&1]
  for b in range(1<<len(N)):
   B=[i for j,i in enumerate(N)if b>>j&1]
   M=min(M,D-sum(e[i]for i in A)+sum(S[i][j]for i in A for j in N if j not in B)-sum(e[j]for j in B))
 return 2*D-M,e
def regs(n):
 edges=list(combinations(range(n),2));m=(n-1)//2;d=[m]*n;rem=[n-1]*n;out=[]
 def rec(k,mask):
  if k==len(edges):out.append(mask);return
  i,j=edges[k];rem[i]-=1;rem[j]-=1
  for w in (i,j):
   d[w]-=1
   if 0<=d[i]<=rem[i] and 0<=d[j]<=rem[j]:rec(k+1,mask|((w==i)<<k))
   d[w]+=1
  rem[i]+=1;rem[j]+=1
 rec(0,0);return out
random.seed(434)
for n in (3,5,7):
 R=regs(n)
 masks=range(1<<(n*(n-1)//2)) if n<7 else random.sample(range(1<<21),1000)
 for mask in masks:
  d,e=formula(graph(n,mask));assert d==min((r^mask).bit_count()for r in R)
  assert d<=sum(x*x for x in e)
def regnear(k):
 N=k+(k%2==0)
 return [[int(0<(j-i)%N<=N//2)for j in range(k)]for i in range(k)]
for n in range(5,102,2):
 m=(n-1)//2
 for k in range(1,(n-2)//3+1):
  z=n-2*k;S=[[0]*n for i in range(n)]
  P=regnear(k);Z=regnear(z)
  for i in range(k):
   for j in range(k):
    S[i][j]=P[i][j];S[k+i][k+j]=P[j][i];S[k+i][j]=1
   p=m+1-sum(P[i]);assert 0<=p<=z
   for j in range(z):
    a=int(j<p);S[i][2*k+j]=a;S[2*k+j][i]=1-a
    S[k+i][2*k+j]=1-a;S[2*k+j][k+i]=a
  for i in range(z):
   for j in range(z):S[2*k+i][2*k+j]=Z[i][j]
  assert [sum(row)-m for row in S]==[1]*k+[-1]*k+[0]*z
  assert all(S[i][k+j]==0 for i in range(k)for j in range(k))
```

Archive connections:
- [S7 exact arc-spin Ising seam](https://github.com/eliottcassidy2000/math/commit/0786009a3b34346f8b13b74c868143b8a745bdf4): its ground-state energy now has a literal shortest *monotone* path and local plateau classification.
- [S195 Landau score fibers](https://github.com/eliottcassidy2000/math/commit/a3dc8c8102b004776e1a8ed54d3b0b3aa187567a): the regular fiber has no single-flip edges internally, but distance to it is a cut certificate, not a count of fiber components. Its obsolete finite Hamilton claims are not needed here.
- [S72 reverse-path top-degree cancellation](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203): distinguishes reversal of a marked path from reversal of an aggregate polynomial; here the endpoints and literal arcs suffice to transport score.

Next: find the exact analog for the even nearly-regular fiber, where two target scores are possible and the physical target-shore choice couples to the matching. It would not resolve the independent odd-cycle/H-max or Chan–Pak problem.
