# S208 extension: articulation-block factorization and exact merged H=3 pendant tariffs

Rotation session 64/5413. Historical [S208 bridge-factorization proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/bridge-factorization/PROOF.md) explicitly excluded converse merging without a separate check and retained cyclic bridge-free components. Our S207 [target classification](https://github.com/eliottcassidy2000/each-problem/commit/d6c373b1a529b0e90554cdfccaabe3ff1b25245a) provides exactly that check; black lines create a two-edge cyclic pendant block, not two bridges.

## 1. Exact vertex-gluing reduction

Let connected positive-length, positive-capacity, loopless multigraph G be a union of connected edge-disjoint G_1,G_2 having exactly one vertex in common. Every global spanning tree is uniquely T_1 union T_2 for local spanning trees. Restriction is connected because a simple path between two internal endpoints cannot visit the other side and return without revisiting the articulation vertex. Conversely the union of two local trees is connected and has |V(G)|-1 edges. Thus for each edge e the stretch d_T(e)/ell_e and canonical congestion L_T(e)/c_e are determined exactly by its own local tree: the path-incidence identity L_T(f)=sum_e c_e 1[f in path_T(e)] has no cross-piece contributions. This works iteratively over any tree of vertex-gluings, hence over the usual block-cut decomposition (bridges count as two-vertex single-edge blocks, distinct parallel lines retained in their two-vertex block).

Any prescribed bounds on all coordinates in both metrics are globally feasible iff locally feasible blockwise. Marginals give necessity, arbitrary coupling gives sufficiency. If local distributions have s_i support trees, the common-refinement coupling of S208 yields at most 1+sum(s_i-1) global trees, even if one common distribution is required to meet both metrics. This is a stronger exact reduction than deleting bridges alone: cyclic pieces joined at a vertex do not exchange stretch or cut-load demand. No independent-sampling assumption is needed.

## 2. All-parallel terminal block: full joint frontier

Consider r>=1 distinct edges joining a pendant vertex to an attachment vertex. Lengths ell_i>0, capacities c_i>0. Write C0=sum_i c_i, ell_min=min ell_i. Every tree chooses precisely one of these r edges, with probabilities p_i. Its two maximal expected ratios are exactly

    S(p)=sum_i p_i ell_i / ell_min,
    C(p)=max_i C0 p_i/c_i.

Both separate minima equal 1: choose a shortest edge for stretch, or probabilities c_i/C0 for congestion. Joint optimization is generally different. For a congestion ceiling gamma>=1, the exact minimum stretch is obtained by putting mass into edges in nondecreasing length order, subject to each p_i<=gamma c_i/C0 and total mass 1 (take full caps in order until the last partial cap, then zero). Indeed, if a longer edge has positive mass and a shorter one unused cap, exchanging mass lowers cost; ties have the same cost. This gives the whole attainable lower frontier as a finite piecewise-linear function in gamma, no relaxed routing used.

For r=2, ell_1<=ell_2, R=ell_2/ell_1 and theta=c_1/C0, the minimum is

    S_min(gamma)=R-(R-1) min(1,gamma theta), gamma>=1.

For nonidentical lengths, the nondominated segment runs from gamma=1 to gamma=1/theta. Example lengths 1,2 capacities1,1 yields S+C/2>=2 along that segment, and the optimal common minimax both metrics is 4/3, even though their separate optima both equal1. The obstruction is a metric mismatch, not large core topology. If all lengths coincide, capacity-proportional sampling achieves both optima 1 simultaneously.

## 3. Apply to actual converse-merged tournament metagraph

By S207 source classification, H=3 ordinary classes T_ab have degree1, and their converse pairs a<b merge to one class with two black lines to a single merged target U_ab. S207's target classification confirms for n>=6 that no other pair of parameters identifies this target except swapping a,b; a=b has one blue line. The small n=4,5 endpoint target is self-converse but its pendant H=3 merged source still has two distinct physical lines in the prescribed multigraph. The merged source is not the target (H differs); n=3 also gives an ordinary single line to the transitive class.

Each black pair is therefore literally a pendant parallel-edge block in the full merged multigraph, attached at its strong target; removal of the source vertex leaves all other connectivity untouched. Each blue edge is a pendant single-edge block. For unit lengths and capacities both optimal distortion and congestion on each pendant block are exactly1, and they can be simultaneously exact in expectation, even though the two black edges are not bridges. In a sampled tree each black pair keeps one line, whose cut load is2, while the missing line has0. Forgetting that sampling distinction would be incorrect. Arbitrary nonunit edge weights obey Section 2's frontier, independently of the much larger tribonacci target fibre. Thus every such merged H=3 block can be removed from a minimax optimization of the difficult cyclic core (restore with fair independent or coupled choices for unit inputs). No all-order connectivity or full core optimum is asserted.

Let B be the number of black pendant pairs and use any fixed spanning-tree distribution on the rest. All black choices have equal marginals at unit inputs; use one shared fair bit to restore the choice in every pair. This needs at most twice the rest's support, or at most s+ B by common-refinement coupling. In particular all B isolated pendant cycles require only two global atoms to meet their own exact bounds, not 2^B. The degenerate n=3 component has no black pair and uses one tree.

## Crosswalk and exact controls

Three archive roots: S207's explicit tribonacci source-to-target degree amplification (now proper converse status); S208's native tree-path load identity and additive-support theorem; S208's two cubes/six squares geometry, where contraction of a non-pendant square loses ports (contrast: a pendant parallel block is exactly local). Peer S206's fixed-scale carry marks (https://github.com/eliottcassidy2000/each-problem/commit/627c7f229edf525763312c7690871c7ac1551147) likewise distinguish a local marked accounting from a collapsed summary. Also peer S5994 (https://github.com/eliottcassidy2000/each-problem/commit/deec42f1b9e74598f0cb50c80c993b8f2b36d5e5): blue loops require physical rather than scalar certification. Here the physical merged black lines specifically force a two-choice block.

Proof is elementary for arbitrary finite graph weights. Numerical controls enumerate all rational probabilities on denominator 24, all pairs ell_1,ell_2,c_1,c_2 in {1,...,5}, and verify each point on/above the stated joint frontier (15,625 points). n=4,5 exceptional target cases already covered in S207. This is a genuine converse-merged reduction, not a lower bound on the remaining cyclic core.
