# S274 transfer 486: all holonomy sectors have an optimal local mixed two-cover decoder

The pinned [rooted-seam geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/geometry/PROOF.md) proves every cut-gauge sector has the same first moment of every specified oriented forest, while scalar Hamiltonian variance already collides at order six. The following marked decoder uses mixed second moments, yet needs only tiny forests. It completely resolves sector recognition in this observation grammar (NOT scalar H-moment recognition, unframed isomorphism, or target count control).

Let the fixed directed Hamilton path be 1→2→...→n, n≥4. The free-edge graph G=K_n minus its path edges is connected. Bits t in F₂^E encode chord reversals relative to increasing orientation. A sector t+C is a coset of the cut space; choose uniform gauge x and orientation bits t+δx. Its cycle charges are the evaluation of t on F₂ cycle space of G, of dimension q=(n−1)(n−4)/2.

## 1. Every sector is determined by triangles and quadrangles

Any simple cycle with a chord splits, in F₂ edge space, into the sum of two shorter cycles. Thus chordless cycles generate the whole cycle space. A chordless cycle of length ℓ in G has ℓ−3 nonneighbors within its vertices at every vertex, whereas each vertex of G is missing at most two neighbors (its adjacent path labels). Hence ℓ≤5. A chordless five-cycle is impossible: its complement on those five vertices is another five-cycle, but the missing edges form a subgraph of the fixed path and cannot contain a cycle. All chordless cycles are therefore triangles or quadrangles.

Enumerate all triangles and quadrangles of G and retain an independent spanning list by exact binary elimination on edge-incidence vectors. This produces exactly q basis cycles each of length 3 or 4, with no hidden dependence on a long fundamental path. For n=4, q=0 and the unique sector requires no read.

**Sharper all-triangle basis from n=7.** At n=7 the nine triangles 135,136,137,146,147,157,246,247,257 form an independent basis. In any zero linear combination, edges 35,36,37 force the first three coefficients to vanish; then edges 15,25,27,24,46,47 successively force the remaining coefficients of 157,257,247,246,146,147 to vanish. The rank is q_7=9. Inductively a newly added terminal vertex N is adjacent in the free graph to labels 1,...,N−2, whose induced free graph is connected. For each edge of a spanning tree on these neighbors, take the triangle formed with N. Their projections on the new incident-edge coordinates form the independent tree-incidence basis of even subsets of neighbors, so the N−3 new triangles are independent modulo the preceding cycle space. Since q_N−q_(N−1)=N−3, this gives a basis using triangles alone at every order N≥7. The decoder then needs only queries with nonzero outcome 1/4, and the shared-sample error bound improves to q(3/4)^M. Direct binary rank checks for n=4,...,14 agreed; exactly one quadrangle is necessary in addition to triangles at n=5 and n=6, where their respective triangle spans have ranks 1 and 4.

## 2. A two-cover experiment reads one binary cycle charge exactly

For a basis triangle, split its edges into a two-edge path and one singleton edge. Give the two-edge path a consistent directed orientation along its traversal, and give the other edge either prescribed orientation. Treat them as two marked spanning directed-path covers, filling unused vertices with singleton paths. Each cover has at most two nontrivial edges.

For a basis quadrangle, split its edges into two alternating matchings, orient each edge arbitrarily, and again fill each cover with singleton paths. Each event is simply the indicator that all its prescribed free arc orientations occur. There are no backward compulsory path-edge requirements.

Let I_1,I_2 be those two indicators. Their union is exactly the chosen cycle C. Simultaneous realization is the system

x_u+x_v = t_uv + b_uv  (in F₂, one equation per cycle edge),

where b encodes the named event orientations relative to the increasing reference. A cycle incidence system has rank |C|−1; it is consistent iff the sum of its right-hand sides is zero. Consequently the conditional mixed second moment of these two marked cover events is

E_sector[I_1 I_2] = 2^(−(|C|−1))  if t·C=b·C,
                  = 0             otherwise.

Thus a triangle returns exactly 1/4 or zero; a quadrangle exactly 1/8 or zero. The known b charge decodes t·C. Their separate first moments are t-independent, as in the original theorem. This is real simultaneous named information, not an assumption that the events factor.

## 3. Optimal number of binary reads and robust finite replications

Repeat for the q basis cycles. Their decoded binary values determine the sector uniquely by cut/cycle orthogonality. The q mixed experiments are also information-theoretically minimal in this specific binary-response model: distinguishing 2^q sectors requires at least q binary answers in the worst case, including adaptive decision trees. This does not claim a lower bound for arbitrary multi-valued aggregate experiments.

If only independent actual uniform samples from the sector are available, for each named experiment observe both covers on each sample. Classify the response as its positive value iff at least one sample realizes both. A zero response is never misread; if positive, the missed-detection probability after M samples is ≤(7/8)^M. A union bound over q reads gives failure ≤q(7/8)^M. All q tests can be applied to the SAME M independently sampled boards, so M=ceil(log(q/ε)/log(8/7)) suffices for simultaneously recovering the whole sector with error ≤ε. This bound presumes access to the full labelled arc realization and the chosen frame; it is not a complexity bound on a black-box Hamilton count.

Cut-space sectors depend on the chosen frame. This decoder reconstructs its named cycle charges, not the unframed tournament or a universal orbit invariant. Scalar aggregated second moments cannot generally select these particular joint events; they may continue to collide. Likewise reconstructing the sector is not yet reconstructing individual rooted path-count responses after arbitrary gauge moves.

## Archive and peer lenses

- [Three-mode seam-fan response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/constructions/PROOF.md) separates the operation-specific observer packet from scalar continuation.
- [Moment compatibility hierarchy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session274_rooted_seams_20261111/moments/PROOF.md) provides general union-of-forests compatibility; the new point is that two tiny covered forests suffice for a full cut-sector basis.
- [Inherited tiling line/gauge theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4729-closed-and-open-tilings-hamiltonian-cycle-bipartition-of-the-metagraph-lines-and-the-forced-arrangement.md) retains the framed free-tile coordinates.
- Peer [endpoint closure exterior lattice](https://github.com/eliottcassidy2000/each-problem/commit/2614129d6248feef60883e982bc685171fea3c00) similarly distinguishes named integral cycle relations from relaxed feasibility; here every charge has a literal small mixed-event witness.

Chan–Pak remains open.
