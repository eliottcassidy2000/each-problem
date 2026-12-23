# S91: the integral Smith defect of guarded-flip leakage

**Proved for all finite simple constraint graphs, unit named flip weights.** This extends [S91's rational guarded leakage rank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session91_packing_golden_carriers_20261029/operators/GUARDED_FLIP_LEAKAGE.md). Do not substitute the Gram D=LL^t for the rectangular boundary L in the Smith statement.

For H with c connected components, b of which are bipartite (isolates included), let I be its independent-set count. Let L be the integral feasible-by-infeasible one-bit flip incidence matrix, rows labelled independent sets, columns forbidden supports. Then
[
\operatorname{coker}_{\mathbb Z} L\cong \mathbb Z^{2^b}\oplus (\mathbb Z/2)^{2^c-2^b}.
]
Equivalently the positive Smith diagonal has I−2^c units and 2^c−2^b copies of 2. Over every odd field the rank is I−2^b, while in characteristic 2 it is I−2^c. The entire prime-2 defect is now explicit.

## Proof
As in the source, every nonzero column is a pin e_S (one feasible predecessor), or a signless exchange column e_S+e_T (two feasible predecessors). A forbidden support cannot have three predecessors: each of the conflicted edges must contain every deleted predecessor vertex.

On each connected exchange component J, the cokernel is the free abelian group on its vertices modulo e_S+e_T=0 for edges and e_S=0 for pins. Choose a spanning tree and eliminate all but a single generator with signs. A pin kills that generator, an odd cycle imposes precisely 2g=0, and in an unpinned bipartite component there is no further relation. Thus each pinned component contributes nothing, each unpinned bipartite component contributes Z and each unpinned nonbipartite component contributes Z/2. All eliminated generators give unit Smith factors.

For connected H, source S91 shows every ≥2-particle exchange component contains a pin, via decreasing a closest occupied-pair distance until distance two. The only unpinned components are the empty support and the connected singleton exchange graph H itself; it is bipartite iff H is. For disjoint H, the exchange graph is the Cartesian product of the local exchange graphs (the move changes just one component), and a state is pinned exactly if some factor is pinned. Hence there are 2^c unpinned components, one choice of empty or singleton component per connected H. The Cartesian product is bipartite exactly when every chosen factor is bipartite, giving 2^b. This proves the claimed full Smith form.

## Finite replay
All 1,100 labelled simple graphs on 0..5 vertices passed direct integer Smith reduction of L. Enumerate all edge subsets; list independent supports V, forbidden supports U; construct L_{S,Y}=1[popcount(S xor Y)=1]; count components and bipartite components of H by BFS; reduce L over ZZ and compare its nonzero absolute Smith diagonal with the theorem. This includes empty and isolate-only graphs.

## Consequence and cross-link
For connected nonbipartite constraint graphs, the leakage *boundary* always has exactly one order-two obstruction. It cannot produce odd-prime cokernel torsion, whereas the guarded *Gram* can, e.g. S91's C5 Gram coker Z⊕Z/5⊕Z/100. This distinction joins [the peer signed metagraph forest determinant](https://github.com/eliottcassidy2000/each-problem/commit/29ebd37021879f70fbe9af43f366fa29612b60bc) and our [integral cubic chamber endpoint tariff](https://github.com/eliottcassidy2000/each-problem/commit/a7e67d1ddf4f510f0e710ce674b0f6a098eb8f76). The exact local defect disappears under odd-prime reduction before interacting with the Gram's determinant. Next: classify Gram torsion by pinned rooted trees and unbalanced unicycles, retaining the actual exchange graph rather than merely I,b,c. This is not an absolute-shtuka existence theorem.