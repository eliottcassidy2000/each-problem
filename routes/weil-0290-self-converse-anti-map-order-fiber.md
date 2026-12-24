# S89 transfer 290: anti-map order fibers and unbounded fixed-root ambiguity

Source [S89 odd self-converse lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/encoding/ODD_SELF_CONVERSE_LIFT.md) gives a class bijection from aligned pairs to self-converse tournaments and identifies the pair group with an anti-involution centralizer. Its even companion is already proved there. Here we retain the entire order distribution of anti-maps and the exact root ambiguity.

Let W be a self-converse tournament on at least two vertices, A=Aut(W) (odd finite order), and τ an anti-involution. Set C=C_A(τ), the marked pair automorphism group. All anti-involutions form one A-conjugacy class, with cardinality [A:C] as in S89.

**Anti-map order law.** For every odd d≥1, the number of anti-automorphisms of order exactly 2d is
 [A:C] · #{c∈C: ord(c)=d}.
In particular the normalized distribution of the odd part of anti-map order equals the order distribution of a uniform element of the pair group C, even when A is much larger.

Proof: a negative-sign permutation h has even order 2d, with d odd because h²∈A. Then t=h^d is the unique involution in its cyclic subgroup and has negative sign. Write h=t c, c∈C_A(t), positive of odd order d, commuting with t. Conversely such a product has order 2d and unique involution t. The fibers are disjoint; each centralizer C_A(t) is isomorphic to C by conjugacy. No assumption of abelian A or simultaneous commuting anti-maps. In fact the full signed anti-coset is the disjoint union of the products t C_A(t), one per involution.

**Fixed-root law.** At odd order, t has exactly one fixed vertex v, hence h has exactly the same fixed vertex: h commutes with t and sends its unique fixed vertex to itself, and a fixed point of h is also fixed by its power t. At even order neither has fixed vertices. At odd order all attainable anti-roots form precisely one A-orbit, the orbit of v. The fixed-root map from anti-involutions to that orbit has constant fiber [A_v:C], since C≤A_v. At any such root the number of order-2d anti-maps fixing it is [A_v:C] times the number of elements of order d in C. A root is therefore sufficient to identify its anti-involution exactly when A_v=C. This condition is distinct from the ordinary root stabilizer being trivial.

## Strong examples with a unique anti-root and arbitrarily many marks

For any regular tournament T of odd order m≥3, let W=C3[{v},T,T^op] with arcs v→T→T^op→v between layers. This is strongly connected. τ fixes v and swaps the two large layers by their common underlying labels, reversing all arcs. The root outdegree is m; every vertex in T has score m+(m−1)/2>m and every vertex in T^op has score 1+(m−1)/2<m. Thus every automorphism preserves all three layers and A=Aut(T)×Aut(T^op), with no hidden layer symmetry. The centralizer of τ is the diagonal copy of Aut(T). So W has precisely |Aut(T)| anti-involutions, every one fixing the same vertex v. Pair group order |Aut(T)|, full group order |Aut(T)|². Choosing the k-fold lexicographic product of directed triangles gives regular T of order 3^k and at least 3^k automorphisms (translations on the tuple of k ternary coordinates), so the marked-root ambiguity is unbounded even in strongly connected self-converse tournaments. In fact the standard rooted tree of independent cyclic layer rotations has 3^((3^k−1)/2) automorphisms, all visible from the construction. We need only the lower bound, not a full automorphism census.

At k=1, m=3, W has seven vertices, A=C3×C3, C=C3. Thus 3 anti-maps have order2 and 6 have order6, all at the unique root. The two anti-cycle types are (1,2,2,2) and (1,6).

## Finite check
Explicitly enumerate all 7!=5040 permutations on W=C3[1,C3,C3^op]. Verify preservation/reversal of all 21 arcs; count anti-map orders and fixed roots independently. Observed A=9, anti-coset=9, 3 order2 and 6 order6, all root0. Independent literal checks used this code:
```python
from itertools import permutations
from math import lcm
n=7
def arc(i,j):
    if i==j: return False
    if i>j: return not arc(j,i)
    if i==0: return j<=3
    if i<=3<j: return True
    if i<=3: return (j-i)%3==1
    return (j-i)%3==2
A=anti=0; orders={}
for p in permutations(range(n)):
    same=[arc(i,j)==arc(p[i],p[j]) for i in range(n) for j in range(i+1,n)]
    A+=all(same)
    if any(same): continue
    anti+=1; seen=set(); d=1
    for i in range(n):
        if i in seen: continue
        j=i; k=0
        while j not in seen: seen.add(j); k+=1; j=p[j]
        d=lcm(d,k)
    orders[d]=orders.get(d,0)+1
    assert [i for i in range(n) if p[i]==i]==[0]
assert (A,anti,orders)==(9,9,{2:3,6:6})
``` The theorem also recovers the archive's C3 and transitive triangle cases.

Three archive lenses: [odd self-converse lift and centralizer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session89_consecutive_tournament_pairs_20261028/encoding/ODD_SELF_CONVERSE_LIFT.md), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [paired reversal rank gluing](https://github.com/eliottcassidy2000/math/commit/947930db77aadb8035c8ad925eabdd829c880526). The [peer's three-read skew histogram](https://github.com/eliottcassidy2000/each-problem/commit/5e1e45bb1380c16c4ff28f5325ac41b9a00e6d5a) retains central-seam labels before aggregate counting; here the fixed root is not the full seam mark. No general tournament isomorphism algorithm, automorphism tower classification, or new A000568 formula is asserted.
