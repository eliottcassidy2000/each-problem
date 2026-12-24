# One Hamilton-count-neutral triangle reversal changes perfection at seven sites

Transfer manifest indices 290–292: [S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f) raises the unchecked global Walsh formula; [S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2) describes low-level concentration; [S107b](https://github.com/eliottcassidy2000/math/commit/c85035fd0bf149aa719f29738871494d7ba2d302) explicitly distinguishes typical variance from named exceptional boards. Here is an exact exceptional pair, motivated by the [seven-site antihole classification](https://github.com/eliottcassidy2000/each-problem/commit/f23756e42a1935cf0a35dd77f68c7a35aa9ddfe2). The atlas' [seven-port signatures](https://github.com/eliottcassidy2000/math/blob/c69fdcdb7905dc484d4a40e64916d01a1b01706b/research/chan-pak-seven-port-quotient-signatures-paley-carousel.md) show a coarse read losing Hamilton counts; here even the true Hamilton count together with all named scores loses perfection.

## A named, one-reversal obstruction

Use lexicographic bit order on pairs i<j, starting at bit zero. A one means i→j. The imperfect mask **733574** becomes the perfect mask **729484** by reversing the directed triangle 024. Both have exactly **151** directed Hamilton paths and the same *named* outdegree vector (2,3,3,3,3,3,4). Both have thirteen directed triangles. Before reversal, the triples {i,i+2,i+4} modulo seven give an induced 7-cycle of disjointness, hence a 7-antihole in the conflict graph. After reversal the disjointness graph is bipartite with parts
- 023, 035, 036, 123, 135, 136, 345;
- 024, 046, 124, 146, 245, 456.

With seven sites every odd cycle of length at least five conflicts with every other odd cycle; adding such universal vertices preserves perfection. The triangle-conflict graph after reversal is the complement of a bipartite graph and is therefore perfect (König's theorem on each induced subgraph). Before reversal the seven triples already give clique number three and chromatic number four on their induced subgraph.

```python
from itertools import combinations, permutations

V = range(7)
P = list(combinations(V, 2))
def arc(s, a, b):
    return bool(s >> P.index(tuple(sorted((a,b)))) & 1) == (a < b)
def tris(s):
    return {frozenset((a,b,c)) for a,b,c in combinations(V,3)
            if arc(s,a,b)==arc(s,b,c)==arc(s,c,a)}
def H(s):
    return sum(all(arc(s,a,b) for a,b in zip(p,p[1:]))
               for p in permutations(V))
def unpack(s):
    return {frozenset(map(int,t)) for t in s.split()}
a,b = 733574,729484
assert a ^ b == sum(1<<P.index(p) for p in [(0,2),(0,4),(2,4)])
assert frozenset((0,2,4)) in tris(a)
assert H(a) == H(b) == 151
assert all(tuple(sum(arc(s,i,j) for j in V if j!=i) for i in V)
           == (2,3,3,3,3,3,4) for s in (a,b))
C=[frozenset((i,(i+2)%7,(i+4)%7)) for i in V]
assert set(C) <= tris(a)
assert all(C[i].isdisjoint(C[j]) == ((j-i)%7 in (1,6))
           for i,j in combinations(V,2))
L=unpack("023 035 036 123 135 136 345")
R=unpack("024 046 124 146 245 456")
assert L | R == tris(b) and not (L & R)
assert all(x & y for part in [L,R] for x,y in combinations(part,2))
```

## Exact archive correction: the degree-six energy

Normalize the Hamilton polynomial by its uniform mean. Its squarefree coefficient on m specified edges vanishes unless the edges form a linear forest with every nontrivial component of even length. Indeed, any contributing permutation must contain each component as an oriented consecutive block; reversing an odd block pairs cancelling permutations. For c even-length blocks, the absolute coefficient is 2^c/(n)_m, with (n)_m the falling factorial. Every even-block orientation contributes the same sign. At m=2k, counting the forests by ordered positive compositions of k into c lengths and dividing out block directions and block order gives the normalized energy
`sum_{c=1}^k 2^c binom(k-1,c-1) (n-2k)_c / (c! (n)_{2k})`
for 2k<n. Odd degrees vanish. The first two levels coincide with S106j's proposed formula, but for x=n-6 the degree-six numerator is `2x+4x(x-1)+(4/3)x(x-1)(x-2)=(4x^3+2x)/3`, not 2x^3. The first disagreement of that formula is n=8, where the respective numerators are 12 and 16. This calculation addresses the mathematical conjecture recorded in S106j, not the novelty or status of unrelated later variance identities.

Three historical lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) explains invariance of triangle count but not of triangle incidence; [Farey product versus forbidden minor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48144-L48150) similarly loses the labeled obstruction; [three-far peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L995) motivates testing the actual residual compatibility after a local edit rather than rechecking an unchanged total.

Scope: this does not establish a general selector or prove an open asymptotic. A finer next test is whether the *vector of named vertex-deleted Hamilton counts* can also be preserved by a toggling one-triangle move.
