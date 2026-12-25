# S89b transfer — Paley Fano extension, and the first clean fivefold obstruction

Source [Opus March 14 S89b](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59), pass626 raw363. The archival top-priority odd-cycle packing formula is an established theorem of [Grinberg–Stanley, Rédei–Berge symmetric function](https://arxiv.org/abs/2307.05569), not a new theorem of our archive. The graph whose independence polynomial is used has edges on *intersecting* cycles (a conflict graph, not the disjointness graph). H mod4 is indeed controlled by the parity of the count of all odd directed cycles; H mod3 depends on all coefficients with alternating sign, not only the number of cycles. Two cyclic triples in ordinal sum have H=9, total cycles2, already falsifying the naive mod6 read. The local-minima and upset claims need the qualifications in [S89 transfer](https://github.com/eliottcassidy2000/each-problem/commit/755ee035fe4c7b9b7b24e1bc7865994b53d14f64).

The S89b question about extending the Paley7 Fano structure admits a precise cyclic formulation with a nontrivial negative answer at p=31.

## 1. Actual translation-invariant Steiner systems in a Paley tournament

For prime p>3 with p≡3 mod4, let Q be the nonzero squares in F_p. Direct x→y if y−x∈Q. The directed steps of a cyclic triangle are a,b,c∈Q with a+b+c=0. Translation orbits have size p: a proper three-set cannot be invariant under a nonzero translation. Modulo cyclic ordering, a three-element set of distinct steps yields precisely two orbits of directed triangles, corresponding to the two cyclic arrangements; a repeated-step triple yields one orbit. A translation-invariant Steiner triple system all of whose triples are directed cycles must contain full such orbits. Every orbit covers each arc of its step size with multiplicity exactly the number of times that step appears in the step multiset. Thus the allowed cyclic systems are exactly the partitions of Q into distinct-step zero-sum triples, with one of the two cyclic step arrangements chosen independently for each triple.

The underlying Paley cyclic triple system is a 2-(p,3,(p+1)/4) design (each directed arc lies on (p+1)/4 directed triangles by double regularity). A partition of ALL its directed triangles into translation-invariant STS would need (p+1)/4 systems, and consequently requires p≡7 mod12. If p≡3 mod8, then −2∈Q, and there is a directed arithmetic-progression triangle with steps (a,a,−2a). Its orbit necessarily uses each arc of step a twice; it cannot appear in any translation-invariant STS. Thus the full cyclic decomposition can only occur for p≡7 mod24. This is a genuine obstruction, not just a block-count condition.

On the other hand, whenever p≡7 mod12, Q contains a primitive cube root ζ of unity. The cosets {a,aζ,aζ²} partition Q into distinct-step zero-sum triples. Choosing the two cyclic arrangements supplies two disjoint cyclic STS in every such Paley tournament, independent of whether a full decomposition exists. At p7 these are the two known Fano planes; at p19 all remaining orbits are repeated-step, so these are the only two disjoint cyclic systems possible (there are 3 distinct-step triples and 9 repeated triples, and all 3 distinct triples form the coset partition).

## 2. Sharp negative at 31, despite no repeated differences

Here Q={1,2,4,5,7,8,9,10,14,16,18,19,20,25,28}. There are 20 distinct zero-sum triples, each with two directed-triangle orbits, total 40 orbits and 1240 directed triangles. The complete system would require eight STS, each using five triangle orbits.

Exhausting exact covers of the fifteen step types gives just SIX possible unordered partitions of Q:
```
A: (1,2,28) (4,7,20) (5,10,16) (8,9,14) (18,19,25)
B: (1,5,25) (2,9,20) (4,8,19) (7,10,14) (16,18,28)
C: (1,5,25) (2,10,19) (4,7,20) (8,9,14) (16,18,28)
D: (1,5,25) (2,10,19) (4,9,18) (7,8,16) (14,20,28)
E: (1,10,20) (2,4,25) (5,7,19) (8,9,14) (16,18,28)
F: (1,14,16) (2,10,19) (4,7,20) (5,8,18) (9,25,28)
```
C is the cube-root coset partition (ζ=5). Each set of five has 2^5 choices of oriented orbit, so there are exactly 192 cyclic STS contained in the Paley31 cyclic triple system.

Multiplication by 2 mod31 gives the five-cycle on the peripheral partitions A→E→B→D→F→A, fixing C; multiplication by 5 fixes all six. This is a literal fivefold step action, not a comparison of two unrelated numerals. Each peripheral partition shares exactly two triples with C and three triples with no other partition. Every triple of C lies in precisely two peripheral partitions, adjacent in that five-cycle. Thus the **five central capacities alone** obstruct complete packing, even allowing fractional multiplicities:
    c+a_i+a_(i+1) ≤2  (i mod5),
where c is the number of C-layer copies and a_i count peripheral types. Summing gives 5c+2Σa_i≤10, so total c+Σa_i≤5. Choosing one of every peripheral type attains exactly five. For integer packings this combination of types is unique: attaining 5 forces c=0 and all five adjacent inequalities tight; the odd cycle forces a_i=1. Copies can indeed be physically assigned: use opposite cyclic arrangements when a triple occurs twice, independently for each step triple. Therefore the maximum number of pairwise edge-disjoint cyclic STS is **five, not eight**, and the obstruction is already visible in the fractional LP on cyclic systems. The five peripheral layers leave fifteen unused translation orbits (465 triangles), not zero. (Edge-disjoint here means disjoint sets of triangle blocks, not disjoint underlying arcs, since each STS uses every tournament arc.)

This also rules out *any translation-equivariant full decomposition*, even if individual layers were not assumed invariant: C31 would permute the eight layers, but a permutation of eight elements cannot have order 31, so it must fix each. It does NOT rule out arbitrary decompositions using noncyclic STS or fractional decompositions in a larger family of noncyclic designs. The symmetry restriction is essential.

The partial packing of five types is translation-invariant layerwise. It can be chosen invariant as a five-layer bank under multiplication by 2 if the oriented orbit choices can be transported consistently; this is not needed for the packing bound and is left as a separate check.

## 3. Exact replay

```python
from itertools import combinations
Q=sorted({x*x%31 for x in range(1,31)})
E=[t for t in combinations(Q,3) if sum(t)%31==0]
assert len(E)==20
def covers(left):
    if not left:yield ();return
    x=min(left)
    for e in E:
        if x in e and set(e)<=left:
            for f in covers(left-set(e)):yield (e,)+f
F=list(covers(set(Q)))
assert len(F)==6
# Compare to displayed order.
A,B,C,D,Ee,Ff=F
def scale(f,a):return frozenset(tuple(sorted(x*a%31 for x in t)) for t in f)
S=[frozenset(f) for f in F]
assert [S.index(scale(f,2)) for f in F]==[4,3,2,5,1,0]
assert [S.index(scale(f,5)) for f in F]==list(range(6))
from collections import Counter
assert Counter(sum(e in f for f in F) for e in E)=={1:15,3:5}
# Complete integer capacity replay.
from itertools import product
legal=[w for w in product(range(3),repeat=6)
       if all(sum(w[i] for i,f in enumerate(F) if e in f)<=2 for e in E)]
assert max(map(sum,legal))==5
assert [w for w in legal if sum(w)==5]==[(1,1,0,1,1,1)]
```
This matches independent JS exact-cover and capacity enumeration. All pair/multiplier intersections in the displayed table were directly checked; no stochastic assumption.

## Three historical lenses

* [Paley7 Fano-sheet uniqueness / Heawood complement](https://github.com/eliottcassidy2000/math/blob/e6964831cf11b4963c12e933e2e1e0a17fa45e36/05-knowledge/results/235_237_prime_roles_20261208/README.md): the two Fano planes really are translation orbit sheets. At 31 the complete six-factor bank has a five-cycle obstruction instead of a bipartite resolution.
* [Sierpiński–Steiner–Collatz carrier](https://github.com/eliottcassidy2000/math/blob/e6964831cf11b4963c12e933e2e1e0a17fa45e36/05-knowledge/results/sierpinski_steiner_collatz_tournaments_20261022.md): cyclic design steps need actual zero-sum partitions, not a repunit equality.
* [Paley Fano octonion design](https://github.com/eliottcassidy2000/math/blob/e6964831cf11b4963c12e933e2e1e0a17fa45e36/05-knowledge/results/collatz_mod6_20260922_paley_fano_octonion_design.md): the uniqueness of the two sheets at 7 is a low-order phenomenon; the 31-step action has a fixed central factor and five peripheral ones.

The peer [all-order raw moment collision](https://github.com/eliottcassidy2000/each-problem/commit/7f99fd12f6719a71e3a30234fd3f3f3393b720ca) shows a different danger of aggregate counts: equal first packing coefficients do not force the same H. Here even an exact 2-design incidence balance cannot force a layer decomposition. Natural follow-up: determine whether genuinely noncyclic Steiner layers complete Paley31, and whether larger primes p≡7 mod24 admit a full cyclic resolution. Neither is solved here.
