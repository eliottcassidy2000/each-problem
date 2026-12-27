# Transfer 1089 — a genuine Klein-bottle dual at order five, and the local obstruction to converse symmetry

Source [Kind-Pasteur March 22 S20bh](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd), index 825, raw 826. The archive identifies five Platonic solids with levels of tournament structure. Two literal identifications survive (the tetrahedron graph K4, and the octahedral line graph L(K4)); the other claims conflate dimensions, group actions and embedding genus. We extend [transfer 1088](https://github.com/eliottcassidy2000/each-problem/commit/ba014a6bc84a16a4401ec29ed16dbf9c36a2f2fc) with the **exact nonorientable genus two** and an all-genus local symmetry obstruction.

## 1. Closed Klein-bottle embedding of M5

Use the already verified 12-vertex 30-edge graph and masks of transfer 1088, vertices 0..11 in that order. Attach polygons along the following cyclic vertex lists, each row a face, with arbitrary boundary direction:
```
0 1 2
0 2 3
0 4 5
0 5 7
1 2 6
2 4 6
2 8 10
4 5 8
4 6 8
5 6 7
5 6 10
8 10 11
0 1 6 7
0 3 9 4
2 3 5 8
2 4 9 10
3 5 10 9
6 8 11 10
```
All 30 undirected edges occur twice. At each vertex the corners of the incident faces form a single cyclic link on its actual neighbors. The explicit links, listed in vertex order 0 through 11, are
```
2 1 7 5 4 3
0 2 6
1 0 3 8 10 4 6
2 0 9 5
0 5 8 6 2 9
4 0 7 6 10 3 8
2 1 7 5 10 8 4
5 0 6
2 10 11 6 4 5
3 4 10
8 2 9 5 6 11
10 8
```
At vertex 11 its two link sites are joined by two corners, a topological circle. The glued cell complex is therefore a connected closed surface with χ=12−30+18=0. To verify nonorientability without appealing to the earlier orientable lower bound, number the faces 0..17 in the listed order. Transport face orientation along the dual cycle 2,3,12,0,1,14,7,2. The demanded relative orientation signs are +,−,−,+,−,−,−, with product −1. Thus no coherent orientation exists. The surface is a Klein bottle; the graph has a cellular embedding with two crosscaps. Its surface dual has 18 vertices, 30 edges, 12 faces, not the dodecahedral 20,30,12. The genus-two orientable witness instead has dual 16,30,12.

## 2. Why the projective plane is impossible

An embedding with one crosscap, if cellular, must have 19 faces by Euler; minimum face length is three because the graph is simple and has minimum degree two. Thus at least 16 faces must be triangles (60 darts, 19 faces). We can rule this out without orientations: even when triangles are unoriented, at most twelve distinct facial triangles are compatible with all vertex links.

Use the 21 triangles and adjacency in transfer 1088. No triangle may occur twice as a whole face, since at least one of its vertices has degree ≥3 and its two repeated corners would form a closed two-link component. For a candidate face, each corner (a,v,b) adds a link edge a--b at v. Reject if a=b, if a link node would exceed degree two, if an undirected physical edge would exceed two occurrences, or if the corner closes a cycle on a proper subset of the neighbors at v. All these are necessary in any cellular surface embedding, orientable or not. Perform include/exclude DFS over lexicographically ordered triangles, undoing the inserted corners and dart counts on backtracking:
```
maxface(i,k):
    visits++
    best=max(best,k)
    if i==21 or k+21-i<=best: return
    if add_valid(tris[i]):
        maxface(i+1,k+1)
        undo()
    maxface(i+1,k)
```
The exact maximum is 12 after 27,013 nodes. In implementing add_valid, inspect the current link component of a before adding a--b: if b is already connected to a and its component size is less than degree(v), reject. The explicit Klein witness attains this maximum. A separate threshold-12 search then tested quadrangles beginning with the first physical edge having fewer than two appearances; it found the above witness after 97 banks, 8,266 triangle-recursion visits and 173 quadrangle visits. These node counts are for the stated order of choices; the face and link list is itself the upper certificate.

If a connected graph embeds in the projective plane noncellularly, cap the boundary circles of a regular neighborhood of the graph. The result is a cellular embedding in a surface with Euler genus at most one (a sphere or projective plane). The preceding search excludes its projective case, and the degree-two deletion excludes the sphere. Thus the nonorientable genus is exactly 2, although orientable genus is also 2 (Euler genus 4). The three different objects—orientable genus, nonorientable genus, clique-complex homotopy—are not interchangeable.

## 3. Converse cannot be a surface symmetry in ANY embedding

In the canonical masks from transfer 1088, global reversal induces
c=(1 7)(2 5), fixing all other vertex indices.
This is computed as canonical(mask xor 1023), not by complementing a drawing. Vertex 4, itself fixed, has cyclic neighbor set {0,2,5,6,8,9}; c swaps 2,5 and fixes the four others. Any homeomorphism of a surface carrying the embedded graph to itself induces at a fixed vertex a cyclic-order-preserving or cyclic-order-reversing permutation of its incident edges (take the local disc, regardless of global orientability). A nonidentity dihedral permutation of a six-site circle fixes at most two sites. The above single transposition fixes four, so cannot be realized in any cyclic neighbor order. Therefore **no surface embedding of this simple metagraph can carry its converse involution as a homeomorphism**, at optimum or any other genus, orientable or nonorientable. This settles the stronger version of the previous self-converse-rotation question. It is not a restriction on abstract graph automorphisms or noncellular drawings permitting crossings.

## 4. The legitimate Platonic arc dictionary

K4 is the tetrahedral 1-skeleton, and its edge interaction graph by shared endpoints is L(K4), the octahedron: six pair labels with twelve incidences and three disjoint pairs. For general n, the positive endpoint incidence matrix C has columns e_i+e_j, CC^T=(n−2)I+J, and C^TC−2I is the adjacency of L(K_n). For n≥4 its eigenvalues are 2(n−2) once, n−4 with mult n−1, and −2 with mult n(n−3)/2. Complementing this adjacency gives the Kneser graph KG(n,2), with eigenvalues binom(n−2,2), −(n−3) and 1 with the same multiplicities. At n=5 the disjointness graph is the Petersen graph; n=4 it is three disjoint edges, not a triangle of arcs. There are 3 binom(n,4) orthogonal/disjoint pairs and 3 binom(n,3) pairs sharing a vertex.

For oriented roots B columns e_i−e_j, BB^T=nI−J. Its signed Gram B^TB has eigenvalues n (n−1 times) and 0 (binom(n−1,2) times), with off-diagonal signs encoding roles at shared endpoints. The unsigned L(K_n) graph discards these signs. The polar of the m-dimensional orientation cube is the m-dimensional cross polytope, having 2m vertices, not the 6-vertex 3D octahedron except when m=3. Thus the literal octahedron link at order four is a graph of incidences, not the polar of its 6-cube.

Finally the rotational symmetry group of the icosahedron has order 60, full symmetry order 120. Relabelings of n vertices act by S_n on the tournament cube, and global converse commutes with all relabelings; for n≥3 it is independent of a fixed relabeling, since a permutation reversing every tape would have to fix each unordered coordinate and hence be identity. The group of these two operations is S_n×C2, not S_n expressed as rotations times complement. These exact distinctions refute the archive's claim of exactly five necessary levels; no number of Fermat primes follows.

## Three archive lenses

- [Triangular cyclic Klein holonomy](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/research/cauchy-crypto003-triangular-cyclic-klein-holonomy.md): the same relative orientation sign transports around a named dual cycle, rather than inferring orientability from Euler alone.
- [Rainbow triangle octahedral bank](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/research/euler-bsd-rainbow-triangle-octahedron-distance.md): an octahedron here is an actual boundary incidence repair, not the polar of a tournament cube.
- [Petersen crossing repair incidence spectrum](https://github.com/eliottcassidy2000/math/blob/5d13c56b9692bf31da7833ad5c4ccf953ae06fcf/research/petersen-crossing-repair-incidence-gram-spectrum.md): the marked repair Gram has more modes than the unmarked graph; the signed root Gram distinction makes the lost information explicit.

The graph is the same verified carrier as the earlier genus transfer, not a new tournament enumeration. Supporting index searches for the exact nonorientable M5 genus found no duplicate. No Moore, Fermat-prime, absolute-shtuka, or general genus classification follows.
