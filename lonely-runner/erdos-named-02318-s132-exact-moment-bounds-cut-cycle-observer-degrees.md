# S132 — optimal quartic miss bounds and all-order cut/cycle observer separation

Source [codex S132 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48205-L48213), [carrier scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_farey_graph_pz_carriers_codex_s132.py). It locates octahedron L(K4), folded Clebsch/halved five-cube and Paley–Zygmund in the moment argument. We make the information budgets exact and separate the physical law from the graph carriers.

## 1. Exact degree-four bounds for the absence event

For any probability law on N∈{0,1,...,m}, m≥4, suppose only moments through degree4 are given. Define
P_R(x)=product_{r∈R}(1−x/r), with four distinct positive roots R.

The **sharp upper bound** for P(N=0) from these moments is the minimum E[P_R(N)] over R={i,i+1,j,j+1}, 1≤i, i+2≤j≤m−1. The **sharp lower bound** is max(0, max E[P_R(N)]) over R={1,i,i+1,m}, 2≤i≤m−2.

Proof: finite linear programming duality on the mass variables gives polynomial upper/lower envelopes of the indicator at 0; the degree4 polynomial space has dimension5. The feasible dual polyhedra are nonempty and pointed because evaluations at m+1≥5 sites have full rank. At an optimum vertex at least five independent constraints are active. For the upper envelope, P(0)=1 and four positive-site roots are necessary (five roots would force the zero polynomial, infeasible). The sign between first and second roots and between third and fourth roots is negative, hence each pair must be consecutive. Conversely these products are feasible majorants. For the lower envelope, a vertex is either the zero polynomial or P(0)=1 with four positive roots. The first must be1, last m and middle pair consecutive, by the sign on integer sites. These are exactly the minorants. Hence the two displayed optima are not just bounds but attainable moment extrema. This works for every law, no independence assumption.

At m=6 there are six upper root pairs and three lower root sets. In S132's toy Bin(6,a), for all 0≤a≤1/3 the sharp upper bound is the truncation
1−6a+15a²−20a³+15a⁴ (roots1,2,3,4).
To see optimality directly, set probabilities at t=0..4 to q_t=sum_{j=t}^4 (−1)^(j−t) C(j,t) C(6,j) a^j, and q5=q6=0. These reproduce moments 0..4 by binomial inversion. All are nonnegative: q4=15a⁴; q3=20a³(1−3a); q2=15a²(1−4a+6a²); q1=6a(1−5a+10a²−10a³), whose bracket decreases to2/27 at a=1/3; q0 decreases to1/9 at a=1/3. Conditional uniform choice of the t-subset also matches every **named** factorial moment up to order4, so the optimality holds even with all these labels in the independent calibration. Exact deficit from true union probability is a⁵(6−a), versus the second moment PZ deficit.

For a=(6/7)^k:
|k|true P(N>0)|PZ|optimal quartic lower bound|
|--:|--:|--:|--:|
|8|.87336188|.71155692|.86137624|
|9|.82164341|.66635205|.81605765|
|10|.76430957|.62037150|.76170921|
|11|.70364957|.57415014|.70244011|
|12|.64178896|.52823413|.64122686|

This is the toy-model improvement, not an upper or lower bound for every actual runner configuration. The existing [HYP-2823 gK8 degree-four concentration formula](https://github.com/eliottcassidy2000/math/commit/fcc15675617c8258aa0cc1da06ffae0351d95f2d), 10q0+q3+10q6=10−10S1+10S2−9S3+6S4, is a different already-exact functional. It still needs the physical achievable-moment upper bound; these LP envelopes do not assume its conclusion.

## 2. General exact observer degree on complete-graph binary cut and cycle spaces

For a finite set of edge masks, degree-r named observations are E[(-1)^{|A∩mask|}] for |A|≤r; equivalent to the corresponding labeled factorial moments. For a linear binary code C, the restricted characters coincide exactly on cosets of C^perp, and distinct characters form an orthogonal basis. Therefore the rank is the number of dual cosets with a representative of weight≤r. The minimal r that recovers every probability law on C is exactly the covering radius of C^perp. Necessity even for probability laws follows from adding a small signed missing character to the uniform positive law.

For K_n, n≥2, let D be its cut space and C its cycle space over F2 (orthogonal complements).
- **Cut-law degree = floor(n/2).** Cosets of the cycle space are exactly even boundary sets of vertices. Minimum-weight edge set with a given even boundary U has |U|/2 edges, attained by a matching. Thus rank at degree r is sum_{j=0}^{min(r,floor(n/2))} C(n,2j).
- **Cycle-law degree = floor((n−1)^2/4).** Cosets of cut space are sign-switching classes. To minimize the number of marked edges, add vertices one at a time, switching each newly added vertex so at most floor((i−1)/2) of its backward edges are marked. Total≤sum_{i=1}^n floor((i−1)/2)=floor((n−1)^2/4). Sharp: for an all-marked graph, switching is exactly deleting the crossing edges of a cut; balanced bipartition deletes most, achieving that lower bound. No optimization assumption.

In K4 the six edge label positions are the octahedron L(K4). Each code has 8 masks, rank of unary observers including constant7; ONE opposite-edge pair adds the missing character (the two disjoint original edges have all four endpoints as boundary), and no adjacent pair does. If code family is not declared, their union has12 masks, with exact ranks 1,7,11,12 at degrees0,1,2,3. Unique degree-2 null direction is uniform cycle law minus uniform cut law. These uniform laws have identical full weight distribution: one zero, four weight3, three weight4 masks, and identical every named moment through2. A named triangle parity distinguishes, a named vertex-star parity distinguishes with the opposite sign.

Exact rank certificate: edge order 01,02,03,12,13,23; C=[0,11,21,30,38,45,51,56], D=[0,7,25,30,42,45,51,52]. Rows [0,1,2,3,4,5,6,8,9,10,12] and columns [0,7,11,21,25,30,38,42,45,51,52] have Walsh determinant −131072. Null vector on sorted union is [0,−1,1,1,−1,0,1,−1,0,0,−1,1]. A triangle-character row (mask11) has nonzero product with that null vector. This certifies all-degree ranks exactly.

At K5, cut space16 and cycle space64 require degrees2 and4 respectively. This gives a literal 16/64 mechanism, not a numerical coincidence. On Clebsch folded five-cube choose even representatives of antipodal pairs; even code length5 has sixteen laws, degree2 named characters represent all sixteen classes because A and A^c coincide on the even code. However original, *unfolded* five-bit characters invariant under complement have only degrees0,2,4: ten quadratic reads miss the five quartic frequencies. The five unary characters on the even representatives are precisely those original quartic masks. Thus changing representatives changes the physical observation degree; a graph isomorphism does not identify the raw moment banks.

## 3. Physical guardrail: six-runner-sector masks are NOT those codes

For the actual consecutive sets E={0,1,...,k}, partition t∈[0,1] at all j/(7e). At each open cell record which of sectors j/7 to (j+1)/7, j=1..6, lack an E point. For k=6..13 all32 named masks below occur with positive measure, including both 0 and63, of both parities; it is not an affine translate of an 8- or12-mask octahedral bank. Degree≤3 named Walsh ranks on that actual support are 1,7,22,32, so if this support is known, third moments reconstruct the whole distribution. The same 32 support masks were also checked at k=14,15,20,25,50,100, but we make no all-k assertion here. Exact data: at k8 q0=2447/5880 and q6=1/56; at k13 q0=14109/20020 and q6=1/91. This is why the Clebsch/cut carrier cannot simply be declared to be the physical six-sector miss masks. New possible proof route: identify actual support and price its named moment rank before asserting a concentration bound. On unrestricted six-bit laws degree4 leaves seven invisible directions (the six degree5 Fourier characters and degree6); on complement-folded laws only the degree6 parity direction remains, recoverable with one extra parity read.

## Historical roots
- [S60 Clebsch moment-driver decomposition](https://github.com/eliottcassidy2000/math/commit/3a5e0fd9e4e8676f0b27d284b0b2c9840bd6f006): it distinguished pairwise emptiness as the dominant empirical term; now precise degree requirements for the carrier and actual support differ.
- [K4 three-matching/V4/Busch composition](https://github.com/eliottcassidy2000/math/commit/4933103908ee848fa38d611ca8d1fd7527c515ae): opposite edge pairs all read the same missing K4 binary character.
- [gK8 factorial atom formula](https://github.com/eliottcassidy2000/math/commit/fcc15675617c8258aa0cc1da06ffae0351d95f2d): exact moment functional vs physical moment region.
- Peer [S5905 named primitive Fourier collision fibers](https://github.com/eliottcassidy2000/each-problem/commit/06467ca4b36b37318a105c56251be7718c63d84c): low-rank physical ambiguity needs one named missing reading; K4 union's single null direction supplies a parallel exact certificate.

No solution of LRC14 or of the actual concentration inequality is claimed.

## Exact replay (Python stdlib)

```python
from fractions import Fraction as F
from math import comb,prod
from itertools import combinations
def rank(A):
    A=[list(map(F,r)) for r in A]; i=0
    for j in range(len(A[0])):
        k=next((k for k in range(i,len(A)) if A[k][j]),None)
        if k is None: continue
        A[i],A[k]=A[k],A[i]; v=A[i][j]; A[i]=[x/v for x in A[i]]
        for k in range(i+1,len(A)):
            z=A[k][j]
            if z:A[k]=[x-z*y for x,y in zip(A[k],A[i])]
        i+=1
    return i
def W(S,d):return [[(-1)**((m&x).bit_count()%2) for x in S] for m in range(64) if m.bit_count()<=d]
E=list(combinations(range(4),2))
C=[x for x in range(64) if all(sum((x>>j)&1 for j,e in enumerate(E) if v in e)%2==0 for v in range(4))]
D=sorted({sum(1<<j for j,(u,v) in enumerate(E) if (x>>u^x>>v)&1) for x in range(8)})
S=sorted(set(C+D))
assert [rank(W(S,d)) for d in range(4)]==[1,7,11,12]
assert all([rank(W(T,d)) for d in range(3)]==[1,7,8] for T in (C,D))
A=[0,1,2,3,4,7,8,9,10,15,16,20,21,25,27,31,32,33,34,36,37,40,42,48,50,51,53,56,59,60,62,63]
assert [rank(W(A,d)) for d in range(4)]==[1,7,22,32]
def dist(k):
    b=sorted({F(j,7*e) for e in range(1,k+1) for j in range(7*e+1)})
    out={}
    for l,r in zip(b,b[1:]):
        x=(l+r)/2
        hit={int(7*((e*x)%1)) for e in range(k+1)}
        t=sum(1<<(j-1) for j in range(1,7) if j not in hit)
        out[t]=out.get(t,0)+r-l
    return out
for k in range(6,14):
    d=dist(k);assert sorted(d)==A and sum(d.values())==1
for k in range(8,13):
    a=F(6,7)**k
    q=[sum((-1)**(j-t)*comb(j,t)*comb(6,j)*a**j for j in range(t,5)) for t in range(5)]
    assert min(q)>=0 and sum(q)==1
    assert all(sum(comb(t,j)*q[t] for t in range(j,5))==comb(6,j)*a**j for j in range(5))
    print(k,1-(1-a)**6, 6*a/(1+5*a),1-q[0])
```
