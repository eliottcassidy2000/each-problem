# S617 transfer: exact first negative power-of-two symmetry in Royle graphs

**Theorem.** For k=2^a with a≥2, the minimum vertex count of a simple graph whose least order of an orientation-reversing-sign automorphism is k is exactly k+6. For k=2 the minimum is 2. Here "negative" means the orientation-sign character of Royle et al., not vertex-permutation sign or degree parity.

Consequently, on n vertices (n≥2), to decide orientation-evenness it suffices to test all automorphisms of 2-power order at most
```
C(n) = 2                                    (2≤n≤9)
     = 2^floor(log_2(n−6))                   (n≥10).
```
No lower order cutoff suffices for every n. This is a sharp order cutoff, not a claim that finding all these automorphisms is computationally easy.

Source: [S617 equinumerosity vs retained fibers](https://github.com/eliottcassidy2000/math/commit/252a61208178cffc28037e90fd169f245d210cf5); primary definition and count: [Royle, Praeger, Glasby, Freedman and Devillers (2023)](https://doi.org/10.1007/s10801-022-01197-0). The archive's [signed Burnside and antipodal orbit lemma](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4721-twisted-burnside-on-odd-fixed-point-sets-sylow-refinement-of-even-graphs-and-tournaments-components-walsh-basis.md) is the starting point.

## Notation and lower bound

For any choice of edge orientations, let χ(g)=(-1)^(number of edges whose orientations g reverses) on Aut(G). It is independent of orientation and multiplicative. If χ(g)=-1 and ord(g)=2^a u with u odd, then χ(g^u)=-1 and ord(g^u)=2^a. Thus the least negative order is a power of two.

Suppose g has order k and negative character on a graph with n≤k+5, where k≥4. In the cycle decomposition of this permutation some cycle A has length k (all lengths divide k; their least common multiple is k). Write indices i mod k on A, so g is the rotation i→i+1. For k≥8 there is just one such cycle and outside it there are at most five vertices. Hence the other g-orbits are either all of lengths 1 or 2, or one length-4 orbit B plus at most one fixed vertex. For k=4 the same dichotomy holds: if another length-4 orbit occurs, there is at most one remaining vertex.

The graph induced on each orbit is an undirected circulant, so inversion followed by a translation on that orbit preserves its internal edges. Between an orbit of size k and any orbit of size d dividing k, invariance under g says cross adjacency is specified by the difference of indices modulo d.

If all remaining orbits have sizes 1 or 2, invert indices i→−i on A and fix every other vertex. This is a graph automorphism s: cross adjacency depends only on i modulo 1 or 2, which inversion leaves unchanged; all remaining edges are untouched. Moreover s²=1 and sgs=g^-1.

If B is of length 4, write its index j mod4. The A–B edges are specified by S⊂Z/4, the permitted i−j residues. Every subset of Z/4 is invariant under some reflection x→c−x: the empty and whole sets are trivial; a singleton or complement of one is fixed by reflection about that singleton; for two elements u,v use c=u+v. So invert A indices and reflect B by j→−c−j. Cross offsets transform as i−j→c−(i−j); these edges are preserved. The B internal circulant is preserved and the one possible fixed vertex connects to either all or none of each orbit. Again s²=1 and sgs=g^-1.

In either case both s and sg square to 1. Since χ(sg)=−χ(s), one has negative sign and must have exact order two, contradicting least negative order k≥4. This proves n≥k+6.

## Matching construction

Let A_i, i mod k, B_j, j mod4, C_t, t mod2, be distinct named vertices. Add precisely the following edges:

* A_i A_(i+1) and A_i A_(i+k/2) (the cycle and antipodal matching, counting unordered edges once).
* B_j A_i whenever i≡j or j+1 mod4.
* C_t A_i whenever i≡t mod2.
* B_j C_(j mod2).

No other edges. It is connected and has k+6 vertices. The common rotation g sends each index to index+1 in its own modulus, so order k.

We show the automorphism group is exactly C_k. For k≥16 the three parts A,B,C are distinguished by respective degrees 6,k/2+1,k/2+2. For k=4 these are also distinct (6,3,4). For k=8 B has degree5, while A,C have degree6. Each degree-six vertex has two B-neighbors. For an A vertex those B indices are cyclically adjacent; for a C vertex they are opposite. Adjacent B vertices share exactly k/4=2 common neighbors (all in A); opposite B vertices share exactly one (in C). This recovers A,C and distinguishes all three parts from the graph itself.

For k≥8 the A-induced graph's cycle edges are in exactly one square and antipodal edges in exactly two: a simple square cannot have zero matching edges (k≥8), an odd number (one jump of k/2 cannot be canceled by three ±1 steps), or consecutive matching edges. Its two matching edges and two cycle edges must alternate. Thus the cycle in A is recovered intrinsically and any automorphism on A is dihedral. At k=4 the A-induced graph is K4; the four B-neighborhood pairs in A are exactly the cyclic-adjacent pairs and recover the cycle instead.

Every B vertex is determined by its two A residue classes, and every C vertex by its A parity class. Any rotation on A therefore extends uniquely to the displayed common rotation. If an automorphism restricted to A were a reflection i→a−i, it would necessarily send
```
B_j -> B_(a−j−1)
C_t -> C_(a−t)
```
by those neighborhoods. But B_j is joined to C_(j mod2), and the proposed new indices have opposite parity. Hence the reflection is impossible. This proves Aut(G)=<g>.

Orient all A-cycle edges forward, orient antipodal edges from i to i+k/2 for 0≤i<k/2, and orient all interpart edges coherently from one part to another. Rotation preserves all but precisely one antipodal edge direction (the edge from k/2−1 to k−1). Therefore χ(g)=−1. Inside C_k every negative element is an odd power of g, of order exactly k. The theorem follows, including k=4,8.

## Exact cutoff and scope

An odd graph has a negative 2-power element by odd-part removal. Its minimum such order is either 2 or k≥4, and the lower bound gives k≤n−6. Hence only the listed cutoff need be checked. Conversely pad the construction of largest permitted k by isolated vertices. It is connected apart from the isolated points, and their permutations have positive character; for any negative automorphism the restriction to the original graph has order k, so its order is a multiple of k. The original negative rotation extended by identity still has order k. For the cutoff 2 use a single edge with isolated points. Thus all n≥2 have a witness establishing optimality. In particular all involutions suffice through nine vertices, fail at ten, the first order-eight obligatory witness is at fourteen, and the first order-sixteen at twenty-two.

## Replay

Direct color-refined backtracking of all automorphisms of the displayed boards found (k,n,|Aut|,minimum negative order):
(4,10,4,4), (8,14,8,8), (16,22,16,16), (32,38,32,32), (64,70,64,64), (128,134,128,128). The all-order proof above is independent of this computation.

## Structural consequence

Royle equinumerosity and signed Fourier bases keep an orientation character, not merely the order-two part visible in the set of involutions. A single negative cyclic orbit can be invisible to every smaller order. Equivalently its signed Walsh orbit sum cancels under the full stabilizer, even though every proper subgroup of the cyclic stabilizer sees positive sign. The six extra vertices form a parity seam between a four-state and two-state register. The related [Moore rooted sign computation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/moore_even_odd_pentagon_20261202/LAYERS.md) uses extra information about fixed centers to avoid this obstruction, while the [metagraph parity views](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/metagraph_parity_views_20261203/ROYLE.md) retain the full stabilizer character. This result does not construct a tournament/even-graph type bijection, resolve path homology, or settle Moore-57.
