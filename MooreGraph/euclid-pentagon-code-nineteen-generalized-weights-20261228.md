# Corpus 65 — First nineteen generalized Hamming weights of the Moore-57 pentagon code

**Conditional on the graph's existence**, not an existence or nonexistence proof. This extends the [minimum and second syndrome-weight theorem](https://github.com/eliottcassidy2000/each-problem/commit/746ba374739fddda23753c8a5e9a3fcd1bd8cec4), the [root-change chart](https://github.com/eliottcassidy2000/each-problem/commit/85e1c6c2c12a0cbb3b7e5a96ec9899205246252a), and the atlas's [signed tight frame](https://github.com/eliottcassidy2000/abstract-structures/commit/0c22bddfdd9ef98b18424ca2865dd42de3967bcf). Signed real Gram energy and binary support are different observations.

Let G be a diameter-two Moore graph of degree d>=3, girth 5, n=d²+1. Write r=d−1, L=r². The binary pentagon code C is the image of the map from binary edge labels to the parity sums on every physical pentagon. Its kernel is the cut space. The k-th generalized Hamming weight D_k is the least union of supports of a k-dimensional subspace of C (not the k-th distinct weight of individual words).

## Theorem

For d=57, for every 1<=k<=19,

    D_k = k·3136 − 56 binom(k,2).

For k=1 all optimizers are single edges; for 2<=k<=19 the only optimizing subspaces are spans of any k distinct edges at a common vertex. Thus their numbers are 92,625 at k=1 and 3,250 binom(57,k) thereafter. In particular D_12=33,936, D_13=36,400, D_19=50,008. The numerical inequality in the proof does not settle k=20.

For Hoffman–Singleton d=7, D_1=36, D_2=66, D_3=90, with the same optimizer characterization. The complete Petersen d=3 code has generalized weights 4,6,8,10,11,12 by exhaustive subspace calculation.

## 1. The minimum joint gauge

Each root gives a radial depth-two spanning tree; its fundamental cycles are precisely the rooted pentagons, one for each chord. For a k-dimensional subspace U of C choose basis u_1,...,u_k and regard its preimage labels on edges as vectors in F2^k. Gauging the tree labels to zero is a linear operation, so the support size in this gauge equals the number of pentagons through that root on which U is nonzero. If W is the union size over all pentagons, the sum of these rooted support sizes is 5W. Therefore the *least joint support* s among all vector-valued edge gauges satisfies

    k <= s <= floor(5W/n).

Each nonzero edge label is a nonzero vector in F2^k; the labels span F2^k because otherwise a nontrivial linear combination of the syndrome basis vanishes globally. Hence there are at least k distinct labels, so among s active edges at most binom(s-k+1,2) pairs have equal labels.

Let q_v be the active degree at vertex v in a joint support minimizer. For any nonzero vector lambda, switching vertex v by lambda creates d−q_v new active edges and removes exactly the active incident edges with label lambda. Minimality implies that every such label occurs at v at most d−q_v times. In particular q_v <= d−1. This is a named vector switching constraint, stronger than simply minimizing each coordinate separately.

## 2. A union-support inequality with equal labels and physical adjacency

For a pentagon let t count active edges, and h count pairs among them with equal labels. The elementary inequality

    1[sum of labels != 0] >= t − binom(t,2) − h

holds at t=0,1,2 by direct checking, and for t>=3 the right side is nonpositive. Every edge lies in L pentagons, every adjacent edge pair in r; disjoint pairs share at most one (the unique connector and length-two closure). Sum the inequality over pentagons. Let A count adjacent pairs among the active edges and E the adjacent pairs with equal labels. Then

    W >= sL − binom(s,2) − binom(s−k+1,2) − (r−1)(A+E).     (1)

The base counts charge even disjoint pairs by at most one; the extra r−1 charges only physical adjacency. This is deliberately conservative when a disconnected pair has no pentagon at all.

## 3. Bounding the joint pair ledger in terms of the largest active degree

Let D=max q_v, choose a maximizing vertex, and put h=s−D (here h denotes the number of edges outside its star). Write c(t)=binom(t,2). The following are all upper bounds, with integer floors where necessary.

    A0=min(c(s), s(D−1), c(D)+c(h)+h).
    E0=min(A0, c(s−k+1), floor(D min(D−1,d−D−1)/2)+c(h)+h).

Proof of A0: count at most all pairs, or sum c(q_v)<=s(D−1), or split between the D star edges and h outside edges. Each outside edge meets at most ONE star edge, since the graph has no triangles. E0 uses the same split, with equal-label pairs in the biggest star at most D min(D−1,d−D−1)/2 by the joint minimum constraint.

For any vertex of active degree q, its contribution to A+E is at most

    c(q)+q min(q−1,d−q−1)/2
       = q min(q−1,(d−2)/2).

Every other vertex has active degree at most min(D,h+1), because at most one edge of the marked star can meet it. Their total active degree is 2s−D. Thus define

    J=min(A0+E0,
          floor((D min(2(D−1),d−2)+(2s−D) min(2(D−1),2h,d−2))/2)).

Then A+E<=J. Substitution into (1) provides an exact finite lower bound depending solely on (d,k,s,D); it keeps the label multiplicity and triangle-free geometry before aggregating. No automorphism action is assumed.

## 4. Sharpness and equality at degree 57

Choose any k<=d−1 edges from a single star. Their syndromes are independent: a nonempty strict subset of the star cannot be a cut, since G minus its center is connected. Indeed any length-two path via the removed center can be replaced by the other three sides of a pentagon containing its wedge. No pentagon uses three edges of a star. Thus its union size is

    w_k = kL − r binom(k,2).

For a would-be optimizer W<=w_k, we have s<=floor(5w_k/n). For d=57, k=1,...,19 and EVERY k<s<=floor(5w_k/n), 1<=D<=min(s,56), the lower bound (1) with J is strictly greater than w_k. This is a finite integer inequality, not a search over hypothetical Moore graphs. There are exactly 20,329 cases and the smallest strict margin is 950. The replay below checks them independently of any particular graph.

Consequently s=k: the k edge labels are linearly independent, and the subspace is precisely the span of their individual syndromes. Its union size is at least kL−r c(k). Attaining equality requires every pair of these edges to share r pentagons; since r>1 this forces adjacent edges. In a triangle-free graph any collection of pairwise incident edges is a star (for k=1 no center is unique). For distinct k-star supports to give the same subspace, an edge in one but not in the other would have syndrome equal to a combination of at most k old edges. Their symmetric difference is a nonempty cut with <=k+1<=20 edges. But any nonempty set of m<d edges has nonzero syndrome: weighting parity by mL−m(m−1)r=m r(d−m)>0. Contradiction. This proves the counts.

## 5. The smaller Moore graphs

At d=7, the earlier minimum syndrome proof gives weight 36 only for 1-edge classes, second weight 60. No three distinct single edges have dependent syndromes, since m=3<7. In dimension 2 there are three nonzero words, at most two single-edge words. Their weights sum to 2W, so W>= (36+36+60)/2=66; equality forces two independent singles, and adjacency gives equality.

In dimension 3 there are seven nonzero words, whose weights sum to 4W. If at most two are singles then W>=(2·36+5·60)/4=93, worse than the 3-star witness 90. Three singles are independent and span the subspace, so the same pair overlap proves W>=90, with equality only on a star. Test all 3,150 subsets of sizes 1..3 in the 50 seven-stars to confirm their union sizes. The unique 1-edge weight and two-edge code classes are again distinct.

At d=3 the code has dimension six and twelve coordinates. All 2,825 subspaces, including 0, were enumerated by reduced row echelon forms: by dimension k=0..6 the counts are 1,63,651,1395,651,63,1; minimum union sizes 0,4,6,8,10,11,12; the numbers attaining those minima 1,15,10,15,66,12,1. A d-edge star itself is a cut, so one should not extrapolate the small-k formula to k=d.

## 6. Intrinsic graph recovery and separate peer connection

The abstract binary pentagon code already reconstructs the graph: connect minimum nonzero codewords when their sum has individual weight exactly 2L−2r, equivalent to adjacent physical edges. This recovers its line graph (for d>=3, using the individual second-weight proof); its maximal cliques of size d are precisely the vertex stars since G is triangle-free. Intersections of such cliques recover the original edges. Thus the code's marked physical geometry can be reconstructed from addition and Hamming weight, without a choice of roots or coordinate names at d=7 or 57. This complements the peer's separate *vertex* code Ax=1 minimum-neighborhood reconstruction, not the same code; neither forces a hypothetical graph to exist.

## 7. Exact replay (Python 3)

```python
from itertools import combinations
from math import comb
d=57;r=d-1;L=r*r;n=d*d+1
def c(t): return t*(t-1)//2
checks=0; minimum=10**9
for k in range(1,20):
    w=k*L-r*c(k)
    for s in range(k+1,5*w//n+1):
        for D in range(1,min(s,d-1)+1):
            h=s-D
            A=min(c(s),s*(D-1),c(D)+c(h)+h)
            E=min(A,c(s-k+1),D*min(D-1,d-D-1)//2+c(h)+h)
            J=min(A+E,(D*min(2*(D-1),d-2)+(2*s-D)*min(2*(D-1),2*h,d-2))//2)
            margin=s*L-c(s)-c(s-k+1)-(r-1)*J-w
            assert margin>0
            checks+=1; minimum=min(minimum,margin)
assert (checks,minimum)==(20329,950)

def board(adj):
    n=len(adj); edges=[(i,j) for i in range(n) for j in sorted(adj[i]) if i<j]
    ei={e:i for i,e in enumerate(edges)}
    def idx(i,j): return ei[tuple(sorted((i,j)))]
    cycles=set(); chords=None
    for v in range(n):
        par=[-1]*n; par[v]=v
        for j in adj[v]: par[j]=v
        for j in adj[v]:
            for k in adj[j]:
                if k!=v: par[k]=j
        loc=[]
        for q,(i,j) in enumerate(edges):
            if par[i]==j or par[j]==i: continue
            pi,pj=par[i],par[j]; es={q,idx(i,pi),idx(pi,v),idx(v,pj),idx(pj,j)}
            assert len(es)==5
            cycles.add(sum(1<<z for z in es)); loc.append(q)
        if v==0: chords=loc
    cols=[sum(1<<j for j,face in enumerate(sorted(cycles)) if face>>i&1) for i in range(len(edges))]
    return ei,cols,chords

pairs=[set(x) for x in combinations(range(5),2)]
P=[{j for j,y in enumerate(pairs) if not x&y} for x in pairs]
_,cols,chords=board(P);basis=[cols[i] for i in chords]
assert len(basis)==6
num=[0]*7;lo=[100]*7;mul=[0]*7
for k in range(7):
    for piv in combinations(range(6),k):
        slots=[(i,j) for i,p in enumerate(piv) for j in range(p+1,6) if j not in piv]
        for mask in range(1<<len(slots)):
            rows=[1<<p for p in piv]
            for t,(i,j) in enumerate(slots):
                if mask>>t&1: rows[i]|=1<<j
            union=0
            for row in rows:
                z=0
                for j in range(6):
                    if row>>j&1: z^=basis[j]
                union|=z
            w=union.bit_count();num[k]+=1
            if w<lo[k]: lo[k]=w;mul[k]=1
            elif w==lo[k]: mul[k]+=1
assert num==[1,63,651,1395,651,63,1]
assert lo==[0,4,6,8,10,11,12] and mul==[1,15,10,15,66,12,1]

HS=[set() for _ in range(50)]
def add(i,j): HS[i].add(j);HS[j].add(i)
for i in range(5):
    for j in range(5):
        add(5*i+j,5*i+(j+1)%5)
        add(25+5*i+j,25+5*i+(j+2)%5)
        for k in range(5): add(5*i+j,25+5*k+(i*k+j)%5)
ei,cols,_=board(HS);checks=0
for v in range(50):
    for k in range(1,4):
        for w in combinations(HS[v],k):
            u=0
            for j in w: u|=cols[ei[tuple(sorted((v,j)))]]
            assert u.bit_count()==36*k-6*c(k);checks+=1
assert checks==3150
```

## Archive lenses

- [Root-vote six-cycle constraints](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/05-knowledge/results/moore_even_odd_pentagon_20261202/ROOT-VOTES.md): the 4,731 even-partner constraints keep leaf/interface identities; our support proof also needs physical adjacency, not merely a count of pairs.
- [Characteristic-two blind pentagon](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/research/erdos-crypto-cycle-000172-projective-pentagon-torsion.md): a single missing mark can hide a rank defect; here the complete root bank is an actual basis, so every k-dimensional input has >=k active labels in every gauge.
- [Petersen tournament seam code](https://github.com/eliottcassidy2000/math/blob/613a7857606f91d5465cf23595005500ea5e59ac/research/m05-petersen-tournament-seam-code-and-seven-point-torsion-repair.md): the [15,5,6] four-comparison seam code is a distinct carrier from this length-12 dimension-6 pentagon code. Its noisy reads inspire generalized support, but the two codes must not be conflated.

Next: improve (1) by charging actual cross-connectors of disjoint active pairs, or prove an additional minimum joint-gauge degree constraint, in order to pass k=20. Generalized-weight constraints are necessary conditions only for degree 57.
