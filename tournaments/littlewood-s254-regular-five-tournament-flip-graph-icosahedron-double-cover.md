# S254: the 24 labeled regular five-tournaments form the bipartite double of the icosahedron

[Opus S254](https://github.com/eliottcassidy2000/math/commit/1f3c1a52496870fea0982651fc9fde115bba0d52) notices 24 regular five-tournaments and a degree-five triangle-flip graph, but identifies the 24-cell only by cardinality. The **exact adjacency** is instead the bipartite double cover of the ordinary icosahedral graph. This gives a literal Platonic relationship and an antipodal twelve-site quotient, not a deformation analogy.

## A Cayley chart

There is one isomorphism class of regular tournaments on five vertices. Fix a vertex 0 with out-neighbors a,b and in-neighbors c,d, naming a→b and c→d. In the remaining cross edges b must beat both c,d, a must beat c, and d must beat a, by their common score two. This determines the whole board, is the cyclic interval tournament with steps 1,2 mod 5, and admits no nonidentity automorphism fixing 0. All 24 labeled states are therefore indexed uniquely by p in S4 acting on labels 1..4 while fixing 0. Use p=(p(1),...,p(4)) as the cyclic list (0,p(1),...,p(4)); a label beats the next two labels.

The five directed triples of the identity state give exactly the neighbor permutations
(12),(23),(34),(1234),(1432).
For example, in order matching the list of generators above, their three flipped edges are respectively {12,14,24}, {02,03,23}, {13,14,34}, {01,03,13}, {02,04,24}. Relabeling transports triangle flips, proving the graph is the Cayley graph of S4 with these five right generators. All are odd, so the graph is bipartite.

## Exact icosahedron isomorphism

Put phi=(1+sqrt(5))/2, and list the 12 ordinary icosahedron vertices in the order
for s=-1,1, and for t=-1,1, append (0,s,t phi), (s,t phi,0), (t phi,0,s).
Two distinct vertices are adjacent iff their dot product equals phi. The bipartite double has vertices indexed 0..23, where index j represents vertex j mod12 and sheet floor(j/12), with edges iff the sheets differ and the two underlying vertices are adjacent.

Order the S4 lists lexicographically. The following explicit bijection p-index -> double-cover index is a full adjacency certificate (indices start at 0):
```
1234 -> 0
1243 -> 13
1324 -> 14
1342 -> 4
1423 -> 3
1432 -> 20
2134 -> 18
2143 -> 2
2314 -> 10
2341 -> 17
2413 -> 12
2431 -> 7
3124 -> 8
3142 -> 21
3214 -> 16
3241 -> 6
3412 -> 11
3421 -> 22
4123 -> 19
4132 -> 1
4213 -> 5
4231 -> 23
4312 -> 15
4321 -> 9
```
Check each of the 276 unordered pairs: edge in the tournament interchange graph iff the two ten-bit tournament boards differ in exactly three positions (degree preservation forces those three arcs to be a directed triangle); edge in the double iff sheets differ and the coordinate dot product is phi. Using the exact ring Z[phi], phi²=phi+1, all 276 checks agree, with no floating-point comparisons. Thus the ordinary icosahedral adjacency appears exactly after a literal bipartite doubling, rather than on the unlabelled 12 tournament classes.

## Spectrum and antipodal quotient

The Cayley generating sum acts in the trivial and sign representations as +5 and -5. On the four-point permutation module its matrix is
```
2 2 0 1
2 1 2 0
0 2 1 2
1 0 2 2
```
The reflection-symmetric subspace gives eigenvalues 5 and 1, and the antisymmetric subspace eigenvalues ±sqrt5. Removing the trivial mode yields the 3D standard eigenvalues 1,±sqrt5. Its sign twist supplies −1,±sqrt5. In the 2D irreducible representation from the S3 quotient acting on the three matchings, the five generators map to transpositions with multiplicities 2,2,1. Their sum on the centered 2D module is the negative of the singleton transposition, since the class sum of all three transpositions acts as zero. This gives eigenvalues ±1. The regular representation multiplicity of each irreducible equals its dimension, so the exact adjacency spectrum is
+5,-5 (one each), +1,-1 (five each), +sqrt5,-sqrt5 (six each).
Equivalently the characteristic polynomial is (x²−25)(x²−1)^5(x²−5)^6; direct matrix power traces and Newton identities independently agree.

The distance sphere sizes around the identity are 1,5,10,7,1 (breadth-first traversal with the five explicit generators). The unique distance-four vertex corresponds to reversal of cyclic order p=4321, exactly global converse. By transitivity every state has its converse as the unique antipode. Quotient by this involution has two parity shores of six sites: converse is even, preserves all triangle-flip adjacencies, and no two neighbors of a vertex lie in one antipodal pair (their distance would be at most two instead of four). Hence the quotient is 5-regular and bipartite with six vertices on each shore, necessarily K6,6 with a perfect matching removed. The 24-state graph is not distance regular: among seven states at distance three, five have four neighbors in sphere two and one in sphere four, but two have all five in sphere two.

This identifies explicitly three different objects formerly conflated: the 24 labeled regular-tournament triangle-flip graph, the true icosahedron with 12 vertices, and its distinct 12-site antipodal quotient crown graph. The 24-cell skeleton is 8-regular and is not this graph; the cardinality coincidence is insufficient. The full unlabelled tournament metagraph also is not this regular-state graph; no general expander or Cayley–Dickson phase transition follows.

Three archive lenses: [Petersen/Cayley marked gluing](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/half_trace_pythagorean_petersen_gluing_20261209.md), [Platonic edge-orientation census](https://github.com/eliottcassidy2000/each-problem/commit/63d0e1ab0d50984e210d4a740332ab179c51fb06), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md). The reviewed [complementary-rail weighted tree law](https://github.com/eliottcassidy2000/proven-conjectures/commit/61a49f86c1169808fc8923a4528e08e5493f7a65) similarly retains the exact adjacency or incidence rather than identifying structures on cardinality alone.
