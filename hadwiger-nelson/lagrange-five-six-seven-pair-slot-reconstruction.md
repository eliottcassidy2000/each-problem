# The 5–6–7 reconstruction threshold for three marked pair slots

The [Parity section, lines 101–124](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/parity.tex#L101-L124) and the [nonfull-mask inverse](https://github.com/eliottcassidy2000/each-problem/commit/536090d309935af452d5803d23d9d60a77bee37b) use a missing color F. Use instead the full alternating template $(a,F,b,F,c,F)$ and require $a,b,c$ to be pair letters. In this grammar **every** ordered triple of pair letters is allowed, with repetitions: each adjacency and each opposition has an F endpoint. The supply of triple letters can now be arbitrary, including empty. This is a count over legal completions of a grammar, not over physically realized words in a coloring.

For a simple graph on a known number of colors, a probe counts ordered triples of edges satisfying one fixed Boolean predicate invariant under relabeling the colors. The slots stay ordered. No graph-specific weights, no names of the colors and no access to unused edges. Define $S$ to count **all** triples except those for which
$$
a\ne b,\qquad c\cap a\ne\varnothing,\qquad c\cap b\ne\varnothing,\qquad a\cap b\subseteq c.
$$
In words: reject a third edge meeting both distinct earlier edges and containing their common part. This distinguishes a triangle from a claw without separately querying the triangle count.

* On **five** colors, $S$ alone identifies all 34 graph types up to isomorphism, not only the nine in the restricted grammar. Three slots are necessary even on the restricted list. For the path $P_5$ and the triangle plus an edge, each two-slot histogram has 4 equal, 6 ordered disjoint and 6 ordered incident distinct pairs. No invariant two-slot tests can distinguish them. The three-slot scores are 48 and 52 respectively.
* On **six**, the best single predicate identifies only 150 different values among 156 classes, and $S$ attains 150. Add the count of ordered triples of pairwise disjoint edges, and the two counts identify all 156. The two-probe bound is sharp.
* On **seven or more**, even every possible predicate together is insufficient. The path $P_7$ and $C_4\sqcup P_3$ agree on the complete ordered triple inventory. Pad by isolates for higher orders. Both have six edges, five unordered adjacent pairs, no triangles or claws, and four three-edge paths. Indeed on choosing three distinct edges there are respectively four triples with two meeting pairs, twelve with one (count the $5\cdot4$ incidences of an adjacent pair in a triple, subtract eight), and four with none. Equalities and repeated edges are already fixed by the two-edge inventory.

Only the first bullet concerns the source's palette size. The second and third study the same combinatorial observer, not proposed colorings.

## Formula and exact certificate

For $m$ edges and degrees $d_i$,
$$
S=m^3-\sum_i d_i^2(d_i-1)-2N(P_4).
$$
Here paths count edge subsets, not induced subgraphs. When the first two edges meet, choose them in order at a center $i$ and take any third edge there. When disjoint, a third meeting both is the middle edge of a three-edge path, with two orders for its ends.

The following standard-library Python verifies the classification. The three pairwise intersection sizes and triple intersection size fix all Venn region sizes by subtraction, since every set has size two. Thus the 15 or 16 observed types exhaust all inputs to a predicate. Columns equal across all graphs can be grouped: choosing any $k$ of $m$ identical columns contributes exactly $k$ copies, with every $0\le k\le m$ attainable. This searches every Boolean predicate without relying on heuristic scoring. The four rejected types in the code follow directly from the displayed rule.

```python
from itertools import combinations,permutations,product
from collections import Counter
def typ(t):
 a,b,c=t
 return ((a&b).bit_count(),(a&c).bit_count(),(b&c).bit_count(),(a&b&c).bit_count())
def census(n):
 P=list(combinations(range(n),2))
 E=[2**i+2**j for i,j in P]
 R=[[E.index((1<<p[i])+(1<<p[j])) for i,j in P] for p in permutations(range(n))]
 G=[];seen=set()
 for i in range(1<<len(P)):
  if i in seen:continue
  A=[j for j in range(len(E)) if i>>j&1]
  seen.update(sum(1<<p[j] for j in A) for p in R)
  h=[E[j] for j in A]
  G.append(Counter(map(typ,product(h,repeat=3))))
 T=sorted(set().union(*G))
 return T, [tuple(x[t] for t in T) for x in G]
R={(0,1,1,0),(1,1,1,1),(1,1,2,1),(1,2,1,1)}
for n in (5,6):
 T,G=census(n)
 f=[sum(row)-sum(row[T.index(t)] for t in R) for row in G]
 print(n,len(T),len(G),len(set(f)))
 if n==6:assert len(set(zip(f,(r[0] for r in G))))==156 and T[0]==(0,0,0,0)
 columns=Counter(zip(*G))
 best=0
 for weights in product(*(range(m+1) for m in columns.values())):
  score={sum(x*y for x,y in zip(weights,row)) for row in zip(*columns)}
  best=max(best,len(score))
 print('best',best)
def path(i,k):return [3<<(i+j) for j in range(k-1)]
def bank(h):return Counter(map(typ,product(h,repeat=3)))
assert bank(path(0,7))==bank(path(0,4)+[9]+path(4,3))
```

Output: 5 colors: 15 types, 34 graphs, 34 values, best 34. 6 colors: 16 types, 156 graphs, 150 values, best 150. The extra disjoint probe and seven-color collision pass the assertions.
