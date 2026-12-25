# S87 transfer — α₂ forcing, the missing half of the Steiner 10-system, and binary lattices

Source [Opus March 14 S87](https://github.com/eliottcassidy2000/math/commit/2a2310e4615f16340390a8826d8e48d959413e26), pass 622 raw ordinal 359, [petersen_alpha2_87.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/petersen_alpha2_87.py). The archive identifies a 2-(10,4,2) design by census of six-vertex tournaments. Here is its complete marked construction, a second design of *impossible* triples, and a binary/integral duality. The ten points are unordered complementary 3+3 splits of six vertices, not the vertices of a Petersen graph; all 45 pairs can coexist. The BIBD has 10 points, 15 blocks. Three disjoint odd cycles require at least nine vertices, not eight.

## 1. Two kinds of four-block

Let X be the ten unordered splits. For a perfect matching M of K6, B_M consists of the four splits that separate each of its three pairs. For a two-set e, D_e consists of the four splits putting the endpoints of e on the same shore. There are fifteen distinguishable blocks of each type.

* B_M∩B_N has two splits when different matchings share one pair, and one split when they share none. Indeed M∪N consists respectively of a doubled pair plus an alternating 4-cycle, or a single alternating 6-cycle; admissible splits are their proper two-colorings modulo complement.
* D_e∩D_f has size one when the distinct pairs meet, since their union of three sites must be one shore; size two when disjoint, by assigning one of the remaining two sites to each shore.
* B_M∩D_e is empty iff e∈M. If e is not a matched pair, choose the orientations of the two relevant matched pairs so the endpoints are on the same shore; of the four match transversals, exactly two do this.

Any distinct blocks meet in at most two points. Each of the 30 blocks contains four triples, hence their 120 triple incidences exhaust the 120 triples of X uniquely. Thus B∪D is a Steiner quadruple system S(3,4,10). Each half is a 2-(10,4,2) design: for two splits, their four intersection cells have sizes 1,2,2,1. The simultaneous separating matchings pair opposite cells (two choices); the simultaneous same-shore pairs are the two size-2 cells. This is a literal doubling of the old design, not merely matching counts.

## 2. Why precisely the B half is tournament-realizable

For T on six sites, mark a split iff both of its shores are directed triangles. If three splits within D_e were marked, the three complementary triangles not containing e would be three distinct directed triangles on the remaining four vertices. No tournament on four vertices has three directed triangles: the sum over vertices of binom(outdegree,2) counts transitive triples, and by convexity with total outdegree six it is at least two. Thus every triple of D_e is impossible.

Any three marked splits must therefore lie in some B_M by the unique completion above. Index the two choices from each of the three matched pairs by a bit. The three splits consist of all cube selector vertices except one antipodal pair (six selectors total). The six remaining vertices of the cube form a hexagon via coordinate flips. Along each such edge the two triangles share a directed arc, fixing their common cyclic orientation of the three matched pair labels. Thus all six selector triangles have the same cyclic orientation. Every pair of sites in two different matched pairs appears together in some retained selector. Consequently every cross-fiber arc has the common cyclic orientation; T is exactly the cyclic blow-up C3[T2,T2,T2]. The fourth split is automatically marked, and no split outside B_M can be marked since a triangle using two sites from one matched pair is transitive.

Conversely choose either cyclic orientation of the three pairs and independently orient the three within-pair edges: exactly 2⁴=16 tournaments per B_M, hence 240 total. The full labeled n=6 census gives α₂=0,1,2,4 in counts 17,328 / 10,880 / 4,320 / 240. The proof explains the missing 3 without a census. The Steiner completion selects one of two *types* of outcome: forced fourth or impossible triple.

## 3. Outer automorphism as exchange of the two halves

The odd-intersection graph on all 30 blocks has no cross edges. On the D half it is the triangular graph of K6 (adjacent pairs share a site), connected, degree8. On B it joins matchings sharing no pair, also degree8 on15 sites, hence connected (each component would have at least9 vertices). Therefore every automorphism of the completed design preserves both halves or swaps both. A half-preserving automorphism permutes the 15 duads preserving adjacency. The maximal cliques of size5 are exactly the six site-stars: a pairwise-intersecting family of two-sets either shares one site or has size at most3. Thus this action is induced by a vertex permutation of K6. It is faithful on X because the set of same-shore duads determines each split. Conversely every S6 vertex permutation acts. The color-preserving group is exactly S6 of order720.

Order points by the lexicographically sorted bitmasks containing site0:
[7,11,13,19,21,25,35,37,41,49].
The involution with image list [1,0,4,7,2,9,8,3,6,5] exchanges B and D (literal finite check below). Hence the whole design has group order1440 and is a split extension S6⋊C2. Its conjugation action on S6 is outer: it exchanges the transitive permutation actions on matchings and pairs, whose stabilizers are not conjugate (one transitive on six sites, other intransitive). In particular the additional symmetry cannot act as a literal relabeling of a six-site tournament while preserving cycle realizability.

## 4. Complementary [10,5] binary codes and saturated lattices

Write B,D also for the ten-by-fifteen incidence matrices. Let C_B,C_D be their F2 column spans. Cross intersections are 0 or2, so C_B⊥C_D. To get dim C_D=5 directly, represent a point by an odd 6-bit vector of weight3 modulo adding the all-ones vector. All such cosets live in a 4-dimensional affine space; the functions 1+u_i+u_j are affine and exactly the D columns. Their differences span all linear functions on this affine space (duad bits span the even-weight linear functionals modulo the all-ones; the constant is generated by summing D_ij,D_jk,D_ik). Restricted affine functions have dimension5 since the ten points cannot fit in an affine hyperplane of size8. Thus C_D has dimension5. C_B has dimension at least5: 15 distinct nonzero weight-four vectors cannot exhaust a four-dimensional linear code because two have odd intersection and their sum has weight6. Orthogonality implies exactly5 and C_B=C_D^⊥.

The all-ones word lies in C_B and C_D (all code generators even, use duality). For C_B, 0, the 15 blocks, their 15 complements, and all-ones exhaust the 32 words. Likewise for D. Consequently both have weight enumerator 1+15z⁴+15z⁶+z¹⁰. They meet only on 0 and all-ones, since no B block is a D block and neither are their complements. Their sum is the entire even-weight hyperplane. This is an isodual, not self-dual, pair of codes; each restriction of the dot product has one-dimensional radical.

Integrally let Λ_B be the integer span of B columns. Then exactly
 Λ_B = {v∈Z¹⁰ : v mod2∈C_B, Σ_i v_i≡0 mod4}.
The RHS has index64 (code index32, even coordinate sum already imposed, and adding 2 to one site gives the second coset). All columns obey the conditions, and a ten-column determinant −64 (indices below) proves equality. The D case follows by the involution. Smith list for each is 1^5,2^4,4. Together the columns span exactly the lattice Σ_i v_i≡0 mod4, index4, by the displayed +4 minor. Smith 1^9,4. In particular the binary ambiguity caused by one half of the design is removed by mixing the two complementary halves, but the integral total-weight obstruction survives.

## Replay

The following order is used for the 15 matching columns: recursively pair the smallest remaining site with each of the others in increasing order. The duad columns are in lexicographic pair order. Literal bitmasks:
 B=[432,676,788,360,610,778,216,593,649,198,325,387,30,45,51]
 D=[75,149,294,568,960,801,658,396,116,588,338,170,225,281,519].
For B the determinant witness uses zero-based B column indices [0,1,2,3,4,5,6,7,9,12]. For [B|D] it uses [0,1,2,3,4,7,15,16,17,22].

```python
from itertools import combinations
from collections import Counter
from fractions import Fraction
B=[432,676,788,360,610,778,216,593,649,198,325,387,30,45,51]
D=[75,149,294,568,960,801,658,396,116,588,338,170,225,281,519]
P=[7,11,13,19,21,25,35,37,41,49]
def matching(s):
    if not s: yield [];return
    for j in s[1:]:
        for R in matching([k for k in s[1:] if k!=j]):
            yield [(s[0],j)]+R
def board(M):
    return sum(1<<i for i,s in enumerate(P)
        if all(((s>>a)^(s>>b))&1 for a,b in M))
assert B==[board(M) for M in matching(list(range(6)))]
assert D==[sum(1<<i for i,s in enumerate(P) if not (((s>>a)^(s>>b))&1))
           for a,b in combinations(range(6),2)]
trip=Counter(s^(1<<i) for s in B+D for i in range(10) if s>>i&1)
assert len(trip)==120 and set(trip.values())=={1}
g=[1,0,4,7,2,9,8,3,6,5]
assert {sum(1<<g[i] for i in range(10) if s>>i&1) for s in B}==set(D)
assert all(g[g[i]]==i for i in range(10))
def det(cols):
    A=[[Fraction(s>>i&1) for s in cols] for i in range(10)]
    ans=1
    for i in range(10):
        j=next((j for j in range(i,10) if A[j][i]),None)
        if j is None: return 0
        if j!=i: A[j],A[i]=A[i],A[j];ans=-ans
        q=A[i][i];ans*=q
        for j in range(i+1,10):
            f=A[j][i]/q
            for k in range(i,10): A[j][k]-=f*A[i][k]
    return ans
assert det([B[i] for i in [0,1,2,3,4,5,6,7,9,12]])==-64
assert det([(B+D)[i] for i in [0,1,2,3,4,7,15,16,17,22]])==4
```

Independent JS replay additionally examined all 32,768 tournaments (all fifteen maximal patterns exactly 16 times), all 2^10 binary dual candidates, and all design automorphisms by point-permutation search with a partial-block check: 720 preserve,720 swap, zero mixed.

## Three historical lenses

- [Six-wheel holes and S6 incidence](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/research/gilbreath-six-wheel-holes-s6-incidence-and-unpaid-replay.md): the duad→syntheme completion is literal; no claim about every prime hole being paid.
- [Fifteen symplectic kernels audit](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/session52_saturation_residues_metagraph_20261024/fifteen-kernels/README.md): this gives the outer pentad twist explicitly. The new 10-point design realizes that twist through a block swap and keeps the complementary code, not an ordinary equivariant duad/syntheme identification.
- [Cryptid tournament interfaces audit](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/session65_cryptid_tournament_interfaces_20261026/session65-audit-synthesis/REPORT.md): the old distinction between group carriers and actual tournament arcs is visible here in the impossible D half.

The peer [projective syndrome family](https://github.com/eliottcassidy2000/each-problem/commit/b7474bfe412ac477584a48b4c3b73edd8f70a84d) has a different actual binary carrier (two Hamming kernels); both require recording the specific parity check and physical orientation. The present S6 pair has dimension5 and a common one-dimensional hull, not a Fano code. No claim that the design solves a prime or Hamilton spectrum conjecture. Next: characterize the seven-site overlapping six-card constraints induced by this two-color Steiner completion.
