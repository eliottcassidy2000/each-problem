# Fixed rims: ten simultaneous transversals, but at most eleven center-stable types

Use the [physical five-neighbor notation and ten-cover enumeration](https://github.com/eliottcassidy2000/each-problem/blob/fb89a8fad49eb7f392854c36f89a20c90046af38/hadwiger-nelson/lagrange-all-twelve-types-on-physical-links-with-fixed-scores.md). For an oriented icosahedral face $(i,j,k)$ use literal rim order
$$ (i,o_{ik},x_k,x_j,o_{ij}), $$
cyclically repeated for the other two links. Require the same word of five forward comparison bits starting at the center on **every** potential link.

There are two different simultaneous questions:

1. **Each of the ten surgeries sees all twelve tournament types once.** Possible, with a single assignment of comparisons on the 132-site parent, for each of the ten locally universal words.
2. **The type attached to center i must also be independent of which incident face was used.** Impossible to use twelve different types. The best over all words is **eleven**.

This is an actual shared-comparison problem. No choice of comparisons from geometry alone is asserted. The unrestricted-rim construction had both properties simultaneously.

## One patch

Compare with the [size figure](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex#L112-L133). Of the five chords exactly two recur in a different link. Record bits for $3\to1$ and $2\to4$ in zero-based rim order. For link i these test $x_j\to o_{ik}$ and $x_k\to o_{ij}$. The latter is the first test at j. The overlap is a cycle, not a tree. For each desired type t form the two-bit relation $D_t$ by enumerating chord completions with that rim. Three types $a,b,c$ fit iff for some bits $u,v,w$ we have
$$ (u,v)\in D_a,\quad(v,w)\in D_b,\quad(w,u)\in D_c. $$
Every other comparison is private. Different faces never test the same pair.

## All covers

As in the [partition census](https://github.com/eliottcassidy2000/each-problem/commit/688bb9e82973d2e3aab56327a7af627faff713db), put the five covers of each chirality on opposite sides of a bipartite graph. Each of the twenty faces is an edge between its two covers. Each vertex has degree four, so Hall gives a perfect matching and iteration partitions the edges into four matchings. Give each matching a triple of types, using four compatible triples partitioning the twelve types. All faces in that matching can use the same triple in cyclic order from their least corner. Every cover then sees the full list. This uses each face's comparisons only once, even though the face appears in two covers.

The only locally universal words are two adjacent ones with three zeros, and their complements. For 00011, in indices into sorted canonical masks $(0,2,4,5,8,9,10,11,12,40,41,76)$, use
$$ (0,1,5),\quad (2,3,6),\quad (4,7,8),\quad (9,10,11). $$
The check below supplies such a partition for every allowed word, up to global arrow reversal. This proves the first answer.

For the second, every face now tests the **same center labels** wherever they recur. To seek an injective assignment, fix the transitive type at vertex zero by rotational transitivity, and extend over the other eleven vertices without repetition. Reject a partial labeling only when some completed face fails the two-bit test. The exhaustive check below leaves no leaf in any of the five cases up to converse. For 00011 a noninjective assignment of eleven distinct types is exhibited and checked on all twenty faces. It follows that every simultaneous transversal has to change a center's output somewhere, even if its comparisons on shared pairs are fully consistent.

## Balance, separately

A useful general completion lemma: on even $n$, any partial tournament with maximum specified degree $\Delta\le(n-2)/4$ extends with **any prescribed** half of the vertices scoring $n/2$ and the rest scoring $n/2-1$. For each unassigned pair pick its winner by matching the required remaining win slots to incident free edges. For a set of $s\le n/2$ vertices the sum of target wins minus the $\binom s2$ internal wins is at least $s(n-1-s)/2\ge s\Delta$, enough for every forced outward arc. The complementary inequality for losses supplies the same lower bound on required outward wins for larger sets by subtraction from the full cut size. Equivalently every set needs at least as many residual wins as it has internal free edges; this is Hall on the edge side, with equal total counts. Singleton requirements are nonnegative. This also shows sharpness of the universal integer degree threshold: force $\lfloor(n-2)/4\rfloor+1$ disjoint perfect matchings from the low half to the high half.

Here a center is tested in five links of size five on the parent, and all other vertices in at most two, so $\Delta\le20$ on 132; on one chosen 84 only $\Delta\le8$ is needed. The lemma gives a nearly regular parent, or a nearly regular single board with chosen high scorers, not by itself a simultaneous balanced extension across restrictions.

## Exact Python check

One bit per lex pair, least significant first; a set bit means the smaller index wins. Five cases give respectively 1082, 1042, 1082, 1042, 739 allowed ordered triples out of 1728. The search covers all orders consistent with the chosen origin. In the last witness the type indices are in traversal order, not vertex-number order.

```python
from itertools import permutations,combinations,product
Q=list(combinations(range(5),2))
P=list(permutations(range(5)))
def edge(x,a,b):
 return (x>>Q.index(tuple(sorted([a,b])))&1)^(a>b)
def relabel(x,p):return sum(edge(x,p[a],p[b])<<j for j,(a,b) in enumerate(Q))
C={}
for x in range(1024):
 if x not in C:
  for p in P:C[relabel(x,p)]=x
T=sorted(set(C.values()))
print(T)
def allowed(sub):
 return set.intersection(*[{tuple(edge(x,a,b) for (a,b) in sub) for x in C if C[x]==t} for t in T])

# x_i rim i, Oik, xk, xj, Oij, with chords xj-Oik (shared with k) and xk-Oij (shared with j)
R=[(j,(j+1)%5) for j in range(5)]
L=sorted(allowed(R))
def uv(x): return 2*edge(x,3,1)+edge(x,2,4)
D=[[{uv(x) for x in C if C[x]==t and tuple(edge(x,*e) for e in R)==r} for t in T] for r in L]

def test(a,b,c):
 return any((2*i+j in a) and (2*j+k in b) and (2*k+i in c) for i,j,k in product(range(2),repeat=3))
def score(U):
 return sum(test(*s) for s in product(*(D[j] for j in U)))
faces=[]
for i in range(5):
    j,k=(i+1)%5,(i-1)%5
    faces.extend([(10,i,j),(i,5+i,j),(i,5+k,5+i),(11,5+j,5+i)])
A=range(72)
J=range(20)
order=[0,10,1,2,3,4,5,6,7,8,9,11]
faces=[tuple(order.index(i) for i in f) for f in faces]

def divide(S):
 if not S:return []
 i=min(S)
 for j,k in permutations(sorted(S-{i}),2):
    if (i,j,k) in B:
        out=divide(S-{i,j,k})
        if out is not None:return [(i,j,k)]+out
for l,d in enumerate(D[:5]):
 B={p for p in product(range(12),repeat=3) if test(*(d[t] for t in p))}
 F=[[f for f in faces if max(f)==i] for i in range(12)]
 def search(a,s):
    if len(a)==12: return [a]
    n=len(a)
    for t in sorted(s):
        b=a+[t]
        if all(tuple(b[v] for v in f) in B for f in F[n]):
            q=search(b,s-{t})
            if q:return q
    return []
 assert not search([0],set(range(1,12)))
 print(L[l],len(B),divide(set(range(12))))
 if l==0:
    witness=[0,2,4,5,6,7,10,1,8,9,8,11]
    assert len(set(witness))==11
    assert all(tuple(witness[v] for v in f) in B for f in faces)

```
