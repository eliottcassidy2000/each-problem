# The twelve one-center normals and the twelve five-vertex tournament classes

## The exact bridge and its obstruction

The [Size addendum](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex) gives the sharp 84-vertex example by subdividing four selected triangular faces of the truncated dodecahedron and coning its eleven-sided faces. The twelve new midpoints are precisely its normals with one center incidence. This is the designated 84-vertex example, not necessarily arbitrary maximum-size auxiliary surfaces.

The four selected triangles correspond to a partition of the twelve vertices of the dual icosahedron:
```
p u0 u1 ; u2 u3 v2 ; u4 v3 v4 ; q v0 v1.
```
Each new midpoint is associated to the unique adjacent center (an original dodecahedral face), hence canonically to one vertex of the dual icosahedron. Thus the twelve normals are the twelve vertex-flags of this four-face partition.

**Geometric symmetry theorem.** The bank's stabilizer in the icosahedral graph automorphism group has order 12 and is isomorphic to A4. It acts regularly on the twelve flags. Its action on the four face groups is the ordinary even-permutation action. In particular the normal bank is an A4 torsor. The three nonidentity involutions act with six two-cycles, and the eight elements of order three act with four three-cycles.

The exact certificate below uses the coordinates and the literal bank in the source, not an arbitrary tetrahedral picture. In the computed group every induced face permutation is even; all twelve distinct even permutations occur. Every nontrivial stabilizer permutation has no fixed flag. This also recovers the full designated triangulation's combinatorial symmetry: a color-independent geometric automorphism preserving the designated centers permutes the degree-five single-center normals. Their induced four triangles identify the midpoint subdivisions. Reversing those subdivisions and deleting the coning centers restores the truncation; contracting its triangular faces to dodecahedron vertices and dualizing recovers the marked icosahedron. Conversely every bank-preserving automorphism of the icosahedron extends through truncation, coning and the specified subdivisions. Only the explicit combinatorial construction and the designated centers are used; no continuous spatial angle claim is needed.

A regular A4 flag bank has two complementary factorizations: the three cosets of its normal Klein four subgroup V4 are four-point blocks, and the four triangular face groups are cosets of a C3 stabilizer. Incidence between these two partitions is a literal 3 by 4 chart: every C3 coset meets every V4 coset exactly once, because A4=V4⋊C3 and their intersection is trivial. This is a structural 3×4 identity, not merely the count twelve.

## The five-vertex tournament side

There are 2^10=1024 labeled tournaments. A nonidentity permutation of even order cannot preserve a tournament, because a power of it would be a nontrivial involution, which reverses some unordered pair. The only remaining cycle types in S5 are one 3-cycle with two fixed points, and one 5-cycle. A 3-cycle fixes 2^4=16 labeled tournaments (one common orientation of its internal triangle, two uniform external contacts, and the exterior edge); a 5-cycle fixes 2^2=4 (two opposite difference pairs). Burnside therefore gives
```
(1024 + 20*16 + 24*4)/120 = 12.
```
More precisely, the four classes having automorphism group C3 are **exactly** a cyclic triangle module plus two singleton sites, with all arcs between modules uniform. Contract that cyclic triangle to a marked vertex of a three-vertex tournament. The quotient has four possibilities: a transitive triple with the marked module first, middle or last, or the cyclic triple with the marked module at any position. Conversely expanding the marked vertex into a directed triangle gives a C3 symmetry. These are distinct, as the C3 subgroup and its support can be recovered; the automorphism group has odd order dividing 120 and cannot have order 15 (a group of order 15 is cyclic, whereas S5 has no element of order 15), so a tournament containing a 3-cycle automorphism has precisely C3. Hence four such classes. The unique class with automorphism C5 is the cyclic regular tournament: the four choices of connection set of its 5-cycle action are multiplication-equivalent. The other seven classes are rigid.

This is the actual four-by-three bridge: four geometric face groups with three cyclic phase flags, versus four C3-symmetric tournament module types, each with an internal three-vertex cycle. A pointed vertex in that cycle is still isomorphic to its rotations, so the three flags are *frames*, not three new unmarked isomorphism classes. Identifying the four module types with the face groups requires a chosen labeling or extra mark: the geometric A4 is transitive on all four groups, while the cyclic-quotient module type is intrinsically different from the three transitive-quotient ones.

### Complete five-tournament census

Canonical representative m is the smallest ten-bit mask over all relabelings, with unordered pairs in lexicographic order and bit 1 indicating i→j for i<j. H counts directed Hamilton paths, scores sorted, SCC sizes sorted. The last column is the canonical converse mask.

|Mask|Scores|Directed triangles|H|SCC sizes|Aut order|Converse mask|
|---:|---|---:|---:|---|---:|---:|
|0|01234|0|1|11111|1|0|
|2|11134|1|3|113|3|11|
|4|11224|2|5|14|1|9|
|5|02224|1|3|113|3|5|
|8|11233|3|9|5|1|8|
|9|02233|2|5|14|1|4|
|10|11233|3|9|5|1|10|
|11|01333|1|3|113|3|2|
|12|12223|4|11|5|1|12|
|40|12223|4|15|5|3|40|
|41|12223|4|13|5|1|41|
|76|22222|5|15|5|5|76|

The table gives six strong and six nonstrong classes. It also shows eight self-converse classes and two converse pairs. In particular a **converse-equivariant identification of the two twelve-element sets is impossible** if converse is to be a geometric symmetry of the marked bank: every nonidentity geometric involution is fixed-point free, whereas tournament converse fixes eight classes and swaps two pairs. The identity does not realize converse either. The count twelve alone does not produce a canonical bijection. In fact any map from the geometric flags to unmarked tournament classes invariant under all the geometric symmetries is constant. One marked flag kills the regular A4 action and removes this symmetry obstruction, but does not specify a bijection by itself.

## Connection to the two linked logic sources

[Gao–Hu–Zou, Strong Borel Asymptotic Dimension and Commuting Function Graphs](https://arxiv.org/html/2612.49509v1), especially Theorems 1.2–1.3, distinguishes commuting generators, free parts, and proximity hitting sets. For the literal finite normal bank there is a sharp obstruction **before** any Borel issue: a commuting family of geometric automorphisms generates an abelian subgroup of A4. Every abelian subgroup has order at most four (an element of order three has centralizer C3; otherwise the subgroup lies in V4). Thus from one normal, commuting geometric moves can reach at most four of the twelve flags; exact four is attained by V4. The quotient C3 permutes the three V4 orbits, and its conjugation cycles the three nontrivial involutions, so the two layers cannot be flattened to a commuting, single-bank transitive action. For arbitrary commuting maps on a finite set, a transitive monoid action would force each map to be a permutation: its image is nonempty and invariant under every commuting generator. The restriction to actual geometric symmetries is essential, since a freely chosen twelve-cycle does traverse an abstract twelve-element set. The graph here is finite (ordinary asymptotic dimension zero); no infinite Borel theorem is being inferred.

[Prunescu–Negulescu, How much set theory does a model of mathematics require?](https://arxiv.org/html/2612.49117v1), §§1, 6–7, distinguishes a first realizing level, a common stabilization stage, and a uniform witness bound. The exact analog here is finite and bounded: the 1024-mask/120-relabel bank is fixed in advance, whereas the existence of abstract eventual values does not itself give a uniform bound for all codes. The finite relation between canonical labels, automorphisms and converse is decidable by explicit bounded enumeration, hence every concrete instance is absolute once the finite input/certificate is present in a transitive model closed under the relevant finite constructions. Neither the theorem on transfinite Collection nor the Borel separation theorem is needed for the finite result. The actual shared principle is to retain a common marked coordinate register before quotienting and to distinguish pointwise realization from a uniform witness compiler.

## Reproducible exhaustive certificate

The following independent Python-style pseudocode gives full enumeration, with assertions for the advertised results; an equivalent JavaScript implementation was executed in this session.

```python
from itertools import permutations, combinations
p, q = 0, 11
U, V = list(range(1,6)), list(range(6,11))
A = [[False]*12 for _ in range(12)]
def add(i,j): A[i][j]=A[j][i]=True
for i in range(5):
    k=(i+1)%5
    add(p,U[i]); add(q,V[i])
    add(U[i],U[k]); add(V[i],V[k])
    add(V[i],U[i]); add(V[i],U[k])
bank = [{p,U[0],U[1]}, {U[2],U[3],V[2]},
        {U[4],V[3],V[4]}, {q,V[0],V[1]}]
def extend(z):
    i=len(z)
    if i==12:
        yield z
        return
    for j in range(12):
        if j not in z and all(A[i][k]==A[j][z[k]] for k in range(i)):
            yield from extend(z+[j])
auto=list(extend([]))
stab=[z for z in auto if all({z[i] for i in B} in bank for B in bank)]
assert len(auto)==120 and len(stab)==12
act=[tuple(bank.index({z[i] for i in B}) for B in bank) for z in stab]
assert len(set(act))==12
assert all(sum(g[i]>g[j] for i,j in combinations(range(4),2))%2==0 for g in act)
assert sorted(sum(z[i]==i for i in range(12)) for z in stab)==[0]*11+[12]

P=list(permutations(range(5)))
E=list(combinations(range(5),2))
def arc(m,i,j):
    if i>j: return 1-arc(m,j,i)
    return (m>>E.index((i,j)))&1
def relabel(m,g):
    return sum(arc(m,g[i],g[j])<<k for k,(i,j) in enumerate(E))
def canon(m): return min(relabel(m,g) for g in P)
C=sorted(set(canon(m) for m in range(1024)))
assert C==[0,2,4,5,8,9,10,11,12,40,41,76]
assert sum(canon(m^1023)==m for m in C)==8
assert sorted(sum(relabel(m,g)==m for g in P) for m in C)==[1]*7+[3]*4+[5]
```

## Follow-up

A marked cyclic module is a genuine 3→5 expansion; the geometry is a genuine three-phase fiber over four groups. The negative equivariance result isolates what a unifying constructor must retain: not just a scalar count of 12, but the local stabilizers, phase frames and converse operation. One next question is whether adjoining a compatible chirality frame, rather than a bare vertex mark, yields a canonical representation of the entire tournament converse groupoid in a doubled 84-vertex geometry. This is open, not a claimed isomorphism.
