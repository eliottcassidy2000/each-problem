# Seven-site erasures at every multiplicity: the missing 14-board construction

Lagrange, 2027-01-01. Follow-up to the [six-chart bowtie](https://github.com/eliottcassidy2000/each-problem/commit/7623783b8cc84d72b92aa0a9fe3a5d0c4e633c15) and [five-site multiplicity theorem](https://github.com/eliottcassidy2000/each-problem/blob/5ab5aecc0164841870fc1d35d4d2613d2df4feb9/hadwiger-nelson/lagrange-regular-frame-parity-and-sharp-erasure-cost.md). This is exact for regular tournament sign frames, not a geometric realization of Hadwiger–Nelson witnesses.

Let $B(k)$ be the minimum size of a multiset of labeled regular tournaments on seven sites such that after erasing any up to $k-1$ occurrences, at every vertex the remaining restricted sign rows span the five-dimensional zero-sum space on its six neighbors. For $k=4t+r>0$, $0\le r<4$,
$$
 \boxed{B(1)=5;\qquad B(k)=10t+(0,4,6,9)_r\quad(k>1).}
$$
The first eight costs are 5, 6, 9, 10, **14**, 16, 19, 20. Fourteen is not 10 plus a standalone bank of four. In fact the residual four splits cannot themselves be glued, even ignoring rank.

## Two cuts at every root

Choose a reference neighbor and negate each row locally to make that coordinate negative. Drop it. The other two negative entries mark an edge of an auxiliary five-vertex multigraph. The new rows are $1-2(e_i+e_j)$, obtained by applying the invertible matrix $J/2-2I$ to the signless incidence vectors. Dropping the coordinate loses no rank as the original rows are balanced.

A vector orthogonal to all incidence rows alternates over each edge, so the rank is five iff there is no bipartite component (count isolated vertices). Only one nonbipartite component fits on five sites. Thus a bank of $b$ reads works exactly if at each root every nontrivial cut has size in $[k,b-k]$: the lower bound prevents disconnection, the upper prevents making the graph bipartite by deleting the within-part edges. This criterion adds under multiset union, with thresholds adding.

In particular $b\ge\lceil5k/2\rceil$ by degrees. For every pair of the five sites, its cut has size $d_i+d_j-2m_{ij}\le b-k$. Consequently
$$
 m_{ij}\ge\left\lceil(3k-b)/2\right\rceil.
$$
At the bare degree bound for $r=2,3$ this would force at least $t+1$ copies of every edge, impossible. For $r=1$ at $b=10t+3$ the inequality forces at least $t$ copies each. Removing the uniform $tK_5$ leaves three edges, minimum degree at least one, and every two-site cut of size at most two. But the only degree sequence is $(2,1,1,1,1)$, and pairing the degree-two site with a nonneighbor gives a cut of three. This proves the lower bounds, using dimension separately for $k=1$.

## Two translation orbits give 14

Number sites by $\mathbb Z/7$. Use decimal masks with bit 0 on the first lexicographic pair, a set bit meaning smaller beats larger. Take all seven translations of **60530** and all seven translations of **415123**. At any root, recenter it to 0 and label the other sites by offsets 1 through 6. Record the sign triple not containing 6; order within a triple is irrelevant. Reading the original seed roots 0 through 6 gives

| seed | triples |
|---|---|
| 60530 | 134, 234, 134, 145, 345, 124, 123 |
| 415123 | 125, 235, 135, 125, 245, 345, 234 |

This certifies regularity directly (each triple or its complement has size three) and gives all ten triples once, plus $134,234,125,345$. With reference 6 the edges are the complements of the displayed triples in the first five labels. Thus every root sees precisely
$$
 K_5+\triangle_{125}+\{34\}.
$$
One-site cuts have size 5 or 6. Two-site cuts have size at least 6 and at most $6+3=9$, since the triangle plus disjoint edge admits at most three crossings. Thus the threshold is five, at all roots simultaneously. No search assumption is needed.

**Why the excess cannot be peeled off.** At each root these four excess splits have a common same-sign pair (offsets 3,4), and are distinct. Even three regular tournaments cannot have distinct splits with a common same-sign pair at *every* root, allowing that pair to vary. Indeed locally normalize the three rows to make the pair positive. The third positive coordinate differs between the three rows. Thus their pairwise distances are all 2. Undoing the normalizations changes either zero or two of the distances to 4. The sum of all three distances at a root is therefore 6 or 10, always 2 modulo 4. Across seven roots this gives 2 modulo 4. Yet each undirected edge of the original tournaments contributes either zero or four to this sum: both ends count it, and either all three orientations agree or two of the three comparisons disagree. Contradiction. In particular no exact ten-class subbank can be removed from this fourteen.

## The remaining blocks

* **10, threshold 4.** Take the seven translations of 183955. Their recentered triples are 125,245,235,134,345,123,234. Add the three circulants 140596,610986,733606 whose constant triples are 124,135,145. Hence each local graph is $K_5$, with cuts 4 and 6. Deleting one gives **9, threshold 3**.
* **6, threshold 2.** Take the six dilations of 30307 by nonzero elements of $\mathbb F_7$ (reversing whole tournaments is immaterial). The representatives with highest bit zero are 30307,734413,709270,639909,445036,956913. At root 0 with reference 1 the six edges are 26,34,46,36,25,56. At root 1 with reference 0 they are 34,45,35,26,25,56. Both are two triangles sharing a vertex. Multiplication acts transitively on nonzero roots; after any deletion the graph stays connected with an odd cycle. Deleting one gives **5, threshold 1**.
* Repeat the ten-bank as needed, using $t-1$ copies with the fourteen-bank for $r=1$, $t\ge1$. This proves every upper bound.

## A short replay

The assertions compute the two cut extremes for every root, with the same reference rule for every bank. The residual four-split obstruction above is analytic.

```python
from itertools import combinations
V=range(7)
def board(m,a=1,b=0):
    A=[set() for _ in V]
    for i,(u,v) in enumerate(combinations(V,2)):
        if not (m>>i)&1: u,v=v,u
        A[(a*u+b)%7].add((a*v+b)%7)
    assert all(len(R)==3 for R in A)
    return A
def orbit(m): return [board(m,b=b) for b in V]
def check(F,k):
    for root in V:
        ref=(root+6)%7
        W=set(V)-{root,ref}
        edges=[W & R if ref in R else W-R for R in (A[root] for A in F)]
        assert all(len(e)==2 for e in edges)
        cuts=[sum(len(e & set(s))==1 for e in edges)
              for j in (1,2) for s in combinations(W,j)]
        assert min(cuts)>=k and max(cuts)<=len(F)-k
T=orbit(183955)+[board(m) for m in (140596,610986,733606)]
S=[board(30307,a=a) for a in range(1,7)]
for F,k in [(S[:-1],1),(S,2),(T[:-1],3),(T,4),
            (orbit(60530)+orbit(415123),5)]: check(F,k)
```
