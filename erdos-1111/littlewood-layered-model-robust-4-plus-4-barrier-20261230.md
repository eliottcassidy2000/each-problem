# The layered random graph for Erdős 1111 has a robust anticomplete 4+4 pair

## Scope and source

The [linked manuscript](https://github.com/mysticflounder/erdos-1111/blob/21237b7631f9bb0f4d7f9925c90f9a90109fc7a5/proof.md) improves Liu–Meng's disproof of the El-Zahar–Erdős conjecture to constant 4: arbitrarily high chromatic number and girth, but every anticomplete pair has one side of chromatic number at most 4. The author reports a Lean proof; I read the human-readable argument but did not rerun the kernel. Section 5 explicitly leaves the case c=4 open and proposes, heuristically, that the same layered random graph has anticomplete 4+4 pairs for r≥11.

Here is a proof of that heuristic, in stronger form with r≥8. It establishes a barrier to improving the constant from 4 to 3 in this random construction, **not** a solution of the general c=4 question.

## Theorem

Let r≥8 be fixed, let H_n be the random graph on r independent blocks V_1,...,V_r of size n, with independent cross edges of probability D_ij/n. Use exactly the manuscript's positive fixed parameters and order condition (O):
- every D_ij≥100r³;
- for pairs in increasing second-index and decreasing first-index order, D_f≥D_e^36 whenever e≺f.

There is ε>0 depending only on the fixed parameters such that, with probability tending to one as n→∞, H_n has disjoint anticomplete sets A,B with the following robust property: **for any Z⊆V(H_n) of size at most εn, both H_n[A\Z] and H_n[B\Z] are 4-chromatic**.

In particular deleting one vertex from each cycle of length below any fixed g, as in the manuscript, does not remove this obstruction. Thus the resulting high-girth examples still possess anticomplete 4+4 pairs whp.

### 1. Expansion and a long alternating path

We use the manuscript's (L): any U⊆V_i, U'⊆V_j with sizes both at least s_ij=n D_ij^(-1/3) have an edge between them. Its elementary union bound applies to H_n: the probability of failure for a fixed pair is at most 4^n exp(-nD_ij^(1/3)), hence o(1) over fixed r.

Separately, expose only H_n[V_1∪V_2]. On (L) for this pair it contains a path of at least n/4 vertices. To see this, run depth-first search, keeping popped vertices P, unvisited vertices U, and the current stack, which is a path. There are never edges P–U. At the step |P|=floor(n/2), if the stack had at most n/4 vertices, each of V_1,V_2 would have at least n/4 vertices in U, and one side of P would have at least floor(n/2)/2 vertices. As s_12≤n/(100r³)^(1/3)<n/8, these opposite side sets violate (L) for all sufficiently large n. Thus the stack is a path longer than n/4. Fix such a path by a deterministic selection depending only on the exposed edges.

### 2. A tiny but robust nonbipartite lower set

Write M=D_17 and P_*=D_48. Choose fixed constants
[
\delta=1/(100M),\qquad \gamma=1/(100P_*),\qquad
K=\lceil 10^5/\delta^2\rceil,\qquad \beta=\delta/(10K).
]
For n sufficiently large, split an initial segment of the alternating path into m=floor(δn/(2K)) vertex-disjoint consecutive chunks of 2K vertices, each with K vertices in each of V_1,V_2. Let L_{12} be the union of the chunks. Set L_3 to the first floor(δn) vertices of V_3 and L=L_{12}∪L_3. We claim that whp no deletion of at most βn vertices from L can make H_n[L] bipartite.

Expose only edges from L_3 to L_{12}. A proposed 2-colouring of intact chunks fixes each chunk's orientation, because it contains the consecutive alternating path. There are at most 3^m partial states, one of three choices for each chunk (damaged, either 2-colour orientation). For a state with at least m/2 intact chunks, each colour class in those chunks has size ≥Km/2≥δn/5, for sufficiently large n. For a fixed connector v∈L_3, its edges to the two disjoint colour classes are independent. Each edge probability is at least 1/n. Consequently the probability it has a neighbour in both colours is at least
[
(1-e^{-\delta/5})^2\ge \delta^2/100.
]
The inequality follows from 0<δ≤1 and 1-e^{-x}≥x/2 for 0≤x≤1. The number of connectors seeing both colours is a sum of independent indicators of mean at least δ³n/200 for sufficiently large n. By the usual multiplicative Chernoff bound, the probability it is less than δ³n/400 is at most exp(-δ³n/1600). For completeness, if a sum of independent indicators has mean μ, then E exp(-tX)≤exp(-(1-e^-t)μ); setting t=ln2 yields P(X≤μ/2)≤exp(-μ(1-ln2)/2)≤exp(-μ/8).

Union bound over all partial states gives failure probability at most
[
3^m e^{-\delta^3n/1600}
\le \exp\left([\delta\ln3/(2K)-\delta^3/1600]n\right)=o(1),
]
because K≥10^5 δ^-2. This holds conditionally on the chosen path, since the exposed edges to V_3 are independent of H_n[V_1∪V_2].

Now suppose a deletion of at most βn vertices made L bipartite. At most βn chunks are damaged, and βn<m/2 for large n. Restrict the supposed 2-colouring to intact chunks, giving one of the states above. At least δ³n/400 connectors see both colours, and β≤δ³/10^6<δ³/400, so at least one remains undeleted. It cannot be given either colour. Contradiction. This proves the claim.

### 3. Upper port forces the fourth colour on B

Take T to be the first floor(γn) vertices of V_8 and B=L∪T. B uses four independent blocks, so χ(B)≤4. Choose ε>0 with
[
\epsilon\le \min(\beta/4,\gamma/100,1/100).
]
Suppose |Z|≤εn and B\Z is 3-colourable. Some colour occurs on at least |T\Z|/3≥γn/4 vertices of T for sufficiently large n. For i=1,2,3, D_i8≥D_38≥P_*^36, so
[
 s_{i8}/n=D_{i8}^{-1/3}\le P_*^{-12}<\gamma/4.
]
By (L), that colour occurs on fewer than s_i8 vertices of L∩V_i. Delete this colour from L\Z. The remaining L is properly 2-coloured, obtained by deleting at most εn+3nP_*^-12 vertices. But P_*≥M^36 (because (1,7)≺(4,8)), and M≥100, so
[
 3P_*^{-12}\le3M^{-432}<\beta/2.
]
For the last inequality, K≤100001δ^-2 implies β≥δ³/1000010=1/(1000010·10^6 M³), and 6·1000010·10^6<M^429 for M≥100. Thus fewer than βn vertices were deleted from L, contradicting Step 2. Hence χ(B\Z)=4 for every such Z.

### 4. Four middle blocks give an anticomplete partner

For a=4,5,6,7 let A_a consist of vertices of V_a with no neighbour in B, and A be their union. A and B are disjoint and anticomplete. Conditional on the edges used in constructing L, all edges joining B to the four middle blocks are still mutually independent. Every D_ia for i≤3,4≤a≤7 is at most M, and D_a8≤P_* for 4≤a≤7. Since |L|≤2δn, |T|≤γn, a fixed middle vertex is removed with probability at most (union bound)
[
2\delta M+\gamma P_*=3/100.
]
The events for distinct middle vertices are independent conditional on L. Thus whp every A_a has size at least 3n/4 (e.g. by Chebyshev, since the removal counts have variance ≤n). This probability estimate holds before imposing (L) for the other pairs; intersect the two whp events by union bound. For any |Z|≤εn, every A_a\Z still has ≥n/2 vertices.

If A\Z were 3-colourable, one colour would occur on ≥n/6 vertices of each of four nonempty blocks (allowing different colours for different blocks). Two blocks must choose the same colour. Their D_ij≥100r³>216, so s_ij<n/6. By (L) those two same-coloured sets have an edge, impossible. A\Z is therefore 4-chromatic, with upper bound four from its four independent blocks. This completes the theorem.

### 5. High girth and exact scope

For fixed g and D_max the expected number of cycles of lengths below g is bounded by Σ_{3≤l<g}(r D_max)^l=O(1), by the same count as the linked paper. Thus with probability 1-o(1) deleting one vertex per short cycle costs ≤√n=o(n). The theorem's robust pair survives any such deletion, even if the deletion is chosen adaptively.

Intersect also the paper's (S), (N), and expansion events (L), all of probability 1-o(1), and its high-chromatic-number conclusion. The resulting large-girth construction has min{χ(A),χ(B)}≤4 for every anticomplete pair by the linked theorem and achieves equality 4 on the two explicit sets above. Hence the **constant 4 is sharp for this particular random model whp**, even after cycle removal. This is not a proof that all high-chromatic bounded-clique graphs contain an anticomplete 4+4 pair, nor does it rule out a rare exceptional realization or a modified random construction.

## Three archive connections

- [Signed-transversal min-cut and noisy-read parity](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/noisy-read-stopping-signed-transversal-min-cut.md): a path chunk's 2-colouring has exactly one parity gauge bit, while a connector seeing both bits is a physical obstruction. This proof charges damaged chunks, not independent residual cycle counts.
- [Connected-cluster parity hierarchy](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/weil-crypto176-single-defect-parity-hierarchy-cost.md): the marked connected chunk compresses a large internal object to two orientations and a deletion state; counting those states by 3^m is the actual uniformity budget enabling a Chernoff bound over *all* 2-colourings.
- [Anticompleteness of Moore/Hoffman–Singleton shores](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/lagrange-moore-hoffman-singleton-anticomplete-equivalence.md): here too the named shores are essential. A has four large middle blocks after excluding exactly the neighbours of B, while B has three tiny lower blocks and an upper port. Merely measuring the total density or the chromatic number of H does not see the two opposing shadows.

This rigorizes and strengthens the manuscript's Section 5 heuristic (r≥8 rather than r≥11). To settle c=4 negatively, a genuinely different construction has to defeat the connected-chunk parity mechanism or the four-middle-block expansion argument. For a positive proof one must lift the argument beyond this particular hierarchical random model.
