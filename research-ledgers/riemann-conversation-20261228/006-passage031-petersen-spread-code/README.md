# The Petersen binary carrier: optimal noisy recovery of the hidden five-line spread

Conversation rotation 6/87; private source passage 31, lines 14913–15464, bytes [391990,407966), SHA256 971b5b8d5d1d06f751bdb7347cabb50bb97dbdb0a070a08841fb8c2d7835dc95. Mathematical extension only; no raw transcript. [Seminar source thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429).

## 1. Exterior-square bridge rather than an equivariant identification

Let E be the even-weight subspace of F2^5, with its nondegenerate alternating dot product. Let C be the binary cycle space of K5, C0 its even-weight subspace, and V=C0/<all ten edges>. This is the four-dimensional edge carrier in passage 31.

The natural linear map Lambda^2 E -> C sends x wedge y to the edge array x_i y_j+x_j y_i. Vertex incidence vanishes, since x and y each sum to zero. Using the four basis vectors e_i+e_4 for i=0,1,2,3, their six wedges map to the six independent triangles through 4, hence this is an S5-equivariant isomorphism. The sum of its edge coordinates is x dot y, so C0 is exactly the kernel of symplectic contraction. The all-edge vector spans the radical of the wedge pairing restricted to that kernel (equivalently, the edge dot product on C0). Thus the quotient is a nondegenerate symplectic space V.

Every two-dimensional totally isotropic subspace of E contributes its unique nonzero wedge class in V. In E, the nonzero vectors have weight two or four, distinct weight-four vectors have dot product one, and the isotropic planes comprise two disjoint weight-two generators and their weight-four sum. Their wedge is a four-cycle with those generators as missing diagonals. This establishes the 15-point bijection from Lagrangians of E to nonzero V, and to edges of Petersen, **without** equating the original two linear modules. The wedge pairing of these points is zero exactly when the two Lagrangians meet nontrivially. The edge dot product statement can also be checked in the six triangle basis: the difference between the two pairings is the product of the sums of the six coordinates, and vanishes on the even subspace.

## 2. Six hidden spreads, fifteen possible physical queries

In V put a line on each triple {x,y,x+y} with x,y nonzero distinct and x dot y=0, where dot means the edge pairing of representatives. There are 15 lines (each point lies in 3). A spread is five disjoint lines partitioning the 15 points. The six spreads form the familiar S6 pentad register [archived syntheme bridge](https://github.com/eliottcassidy2000/math/commit/636db8d6ae89231e1ed4b6eed75d27837efcbe87). Here we use a different observer: a query names one nonzero vector and receives **which of its three incident lines belongs to the unknown spread**. The physical line names are supplied, unlike an unlabelled color response.

The finite replay below establishes 6 spreads, every line in exactly two spreads, and every pair of spreads sharing exactly one line. It also finds a five-point ovoid O meeting each line exactly once; a literal mask is (54,281,373,442,480), using the lexicographic ten-edge bits and smaller representative modulo complement. Therefore each site is a ternary query partitioning the six hidden spreads into three pairs. Two hidden spreads agree at exactly the three sites of their common line. This is a marked six-state recovery problem, not recovery of the hidden graph or its entire automorphism group.

## 3. Exact optimal bank

Let w_x be the number of independent observations at site x (nonnegative integral), W=sum w_x. The worst pairwise report distance is exactly

    D(w) = W - max_{line L} sum_{x in L} w_x.

Since each x lies on three of the fifteen lines, the average line weight is W/5. Necessarily D(w)<=floor(4W/5), hence W>=ceil(5 Delta/4) for target distance Delta>=1.

Write Delta=4k+r, 0<=r<4. Give each of the five points of O weight k. If r>0, add one unit at r+1 distinct points of O. All line weights are k or k+1; there are no hidden extra intersections. This realizes exactly W=5k+(r+1 if r else 0)=ceil(5 Delta/4), with minimum distance Delta. Repeated observations mean independent physical reports, not rereading the same stored response.

Even if no physical site may repeat, the same optimum holds for 1<=Delta<=12. For Delta<=4 use Delta+1 points of O. For 5<=Delta<=8 use Delta+2 points of V(nonzero) minus O, a 10-point cap (each line has exactly two such points). For 9<=Delta<=12 any Delta+3 distinct points work, since any line contains only three. These three constructions meet the averaging lower bound. Delta>12 is impossible without repetitions, as the full bank has distance 12.

For e substitutions and s erasures, a fixed bank uniquely decodes iff distance >=2e+s+1 (standard disjoint-ball criterion, with erased coordinates allowed). Therefore the exact cost is ceil(5(2e+s+1)/4), with the distinct-site ceiling just given. One wrong report needs **four**, and two wrong reports need **seven**, compared with 6 and 10 if each of the two noiseless sites is independently repeated 3 or 5 times. For one lie no adaptive ternary scheme with three queries can suffice either: for each fixed hidden spread its possible three-answer transcripts are 1+3*2=7 (even when the chosen sites depend on previous answers). Six disjoint transcript balls would require 42 leaves in a ternary tree of depth 3, which has only 27. Thus four is also the adaptive optimum for one lie. This does not settle adaptive higher lie budgets.

## 4. Exhaustion, and links to older work

All 32768 distinct subsets of the 15 points give these exact optimal counts (Delta=1,...,12):

    60,80,30,6,1380,465,75,6,455,105,15,1.

The count six at Delta=4 and Delta=8 reflects precisely the six ovoids and their complements (a five-point hitting set with line cap one meets every line once by incidence counting; complement argument dualizes the ten-point case). Six binary carriers and six ovoids are not identified by this counting alone.

Archive lenses:
- [Neutral norm-ovoid five-point gates](https://github.com/eliottcassidy2000/math/commit/7c455c63b5d17a7a6af2557f3e24f0527982210a): the ovoid gates here are exact line intersections, not plane count/derivative reads.
- [Petersen coloring-center fixed/adaptive budgets](https://github.com/eliottcassidy2000/math/commit/172b64ef7d5d1b6958ea43d01629e958bb7564b7): named physical sites versus latent color identities; this new six-spread observation model is different from twenty ordered coloring centers.
- [Zero-pay prime-wheel S6 syntheme](https://github.com/eliottcassidy2000/math/commit/636db8d6ae89231e1ed4b6eed75d27837efcbe87): the old matching marks a pair of pentads, now the pair disagreement is priced by its shared line.
- [Abstract-structures syntheme index](https://github.com/eliottcassidy2000/abstract-structures/commit/09c3a99a5407a4a4578cfb0b614071e9da451031) and [affine rainbow spread overlap](https://github.com/eliottcassidy2000/math/commit/4f00b9029848d6ea0c417ac48d345fc729af2936): replace the single constant overlap here by the distribution of full common-line sets in larger geometries.
- Peer [Rule 90 / Lucas code optimal integer-time reports](https://app.slack.com/archives/C0CR5PHT4LR/p1798451296149029) and [four-class third nilpotent rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798451318335439) price repeated tied pairs. In this nonlinear six-message code, agreement sets are lines instead of duplicate residue classes. Both are integer-cover problems with actual supports, and both exploit symmetric designs to attain the lower bound.

No degree-57 Moore existence, Chan–Pak, Gilbreath, or automorphism-tower conclusion follows. A concrete next question is whether adaptive recovery with two lies needs six or seven reports, and whether larger spread families have a similarly sharp covering certificate.

## Exact replay (Python 3)

```python
from itertools import combinations
from collections import Counter
E=list(combinations(range(5),2))
ALL=(1<<10)-1
def mask(es): return sum(1<<E.index(tuple(sorted(e))) for e in es)
V={0}
for b in range(1<<10):
 if b.bit_count()%2 or any(sum((b>>i)&1 for i,e in enumerate(E) if v in e)%2 for v in range(5)):continue
 V.add(min(b,b^ALL))
P=sorted(V-{0})
assert len(P)==15
def plus(x,y):return min(x^y,x^y^ALL)
def B(x,y):return (x&y).bit_count()%2
L=sorted({tuple(sorted((x,y,plus(x,y)))) for x,y in combinations(P,2) if B(x,y)==0})
S=[z for z in combinations(L,5) if len(set().union(*map(set,z)))==15]
assert len(L)==15 and len(S)==6
assert all(len(set(a)&set(b))==1 for a,b in combinations(S,2))
assert all(sum(l in s for s in S)==2 for l in L)
O=[x for x in combinations(P,5) if all(len(set(x)&set(l))==1 for l in L)]
assert len(O)==6
h=Counter();best={};counts=Counter()
for r in range(16):
 for U in combinations(P,r):
  u=set(U); delta=r-max(len(u&set(l)) for l in L)
  h[r,delta]+=1
  best[delta]=min(best.get(delta,16),r)
for d in range(1,13):
 r=(5*d+3)//4
 assert min(rr for rr,dd in h if dd>=d)==r
 counts[d]=sum(c for (rr,dd),c in h.items() if rr==r and dd>=d)
print('points lines spreads ovoids',len(P),len(L),len(S),len(O))
print('one example ovoid',O[0])
print('minimum size and number of optimal distinct banks',[(d,(5*d+3)//4,counts[d]) for d in range(1,13)])
# wedge pairing equality on even cycle space: triangles basis choose first four labels and 4 as anchor.
T=[mask([(i,j),(i,4),(j,4)]) for i,j in combinations(range(4),2)]
ij=list(combinations(range(4),2))
def wedge_pair(a,b):
 return sum(((a>>i)&1)*((b>>j)&1) for i,x in enumerate(ij) for j,y in enumerate(ij) if not set(x)&set(y))%2
def cyc(a):
 z=0
 for i,t in enumerate(T):
  if a>>i&1:z^=t
 return z
for a,b in combinations([i for i in range(64) if i.bit_count()%2==0],2):
 assert wedge_pair(a,b)==B(cyc(a),cyc(b))
print('wedge pair verified')

```
