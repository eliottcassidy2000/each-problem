# S186: exact ordered-SCC recovery and unbounded projective reconstruction through component size six

Source [S186](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S186.md). The archive illustrates scalar uniform-context collisions caused by component order and establishes named twin separation. Here we recover the entire ordered component frame and projectively normalize each component from the same two-port sidecar.

## All-order component recovery theorem

Let T be a named tournament, with its unique ordinal decomposition B_1 -> ... -> B_k into strongly connected components. Write h_i=H(B_i), e_i(u),s_i(u) for Hamilton end/start counts, F_i(u) for marked first-end count in two ordered slots (empty allowed), G_i(u) for marked second-start count, p_i=P_{B_i}(2), C_i(u,v) for two nonempty ordered slots with first ending u, second starting v. Adopt H=prod_i h_i. The archived [S27 two-port tomography, §7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session27_repunits_lattices_20261022/session27-response/proof.md) recovers H,S,E,C exactly from 1+2n+3 binom(n,2) response entries. All formulas are linear in the observed values, so positive projective equality of two-port functions transfers to the normalized data S/H,E/H,C/H.

**Theorem.** These normalized data recover the complete ordered partition into physical SCCs and the normalized intrinsic sidecar (s_i/h_i,e_i/h_i,C_i/h_i) of EVERY component. No assumption on component size.

Proof. A strongly connected tournament has a directed Hamilton cycle if nontrivial: take a longest directed cycle; an outside vertex with mixed incidences can be inserted between consecutive cycle vertices. Otherwise outside vertices have uniform incidence, and strongness forces an arc from the class dominated by the cycle to the class dominating it; insert this two-vertex path. A one-sided exterior class contradicts strongness. Hence the maximal cycle spans. This also proves every vertex of a strong component can start/end a Hamilton path (singleton obvious).
Thus support(S) is exactly B_1. For u in B_i,v in B_j with i<j, a first path ending at u cannot visit any later component, and a second path starting at v cannot visit any earlier one. Therefore
 C_uv=0 if j>i+1;
 C_uv=(prod_{ell<i or ell>j} h_ell)e_i(u)s_j(v)>0 if j=i+1.
In the adjacent case all preceding components must lie in path one, all following in path two, and the boundary components each lie wholly in their corresponding path. Conversely these choices give a cover, proving exactness.
Starting with B_1, the union of positive C rows on the current component intersected with still-unassigned vertices gives exactly the next component. Repeat until exhausted. No SCC order or even k is assumed known.
For two names in B_i, both ordered paths' intersections with B_i are nonempty. All earlier components must be in path one and later in path two. Thus C_uv/H=C_i(u,v)/h_i exactly. For any component except first, summing C_{v,u}/H over v in preceding component gives s_i(u)/h_i. For first use S_u/H. For any except last, summing C_{u,v}/H over following component gives e_i(u)/h_i; for last use E_u/H. This finishes exact projective block extraction. QED.

The reverse-direction entry across i<j has its own useful factorization:
 C_vu/H=(G_i(u)/h_i)*(F_j(v)/h_j)*prod_{i<l<j}(p_l/h_l).
For perspective, each intermediate block is freely split into both slots, while the start and end components have the named-start and named-end constraint. All exterior blocks go wholly in one path. Consequently C_vu>=C_uv, strictly except adjacent singleton blocks: F_j>=h_j and G_i>=h_i by cutting a Hamilton path just after/before the named vertex, while e_i<=h_i and s_j<=h_j with strict inequality in a nonsingleton strong block. This recovers the ordinal direction in the skew exactly across components, not within an arbitrary strong block. The proof of extraction uses positivity of the FORWARD entries, not assuming current sign encodes every arc.

## Unbounded projective reconstruction on the SCC≤6 class

**Finite-exact local result.** Enumerate all labelled orientations on m=1,...,6; retain strong ones. For each obtain vector (h,E,S,C) by directed subset endpoint DP and ordered two-cover convolution; divide by the gcd of all entries to get a canonical normalized integer tuple in the fixed label order. The counts (m,strong,distinct projective tuples) are
1:1,1; 2:0,0; 3:2,2; 4:24,24; 5:544,544; 6:22320,22320.
There are no collisions. This is an exhaustive labelled census, not merely isomorphism types. For h>0 equality of normalized data is equivalent to equality of these primitive tuples, regardless of possible nontrivial common content. Hence every strong tournament of order at most6 is determined by its normalized sidecar among strong tournaments of the same order.

**Corollary.** For arbitrary n, any two named tournaments with equal or positively proportional full two-port tables, if one has every SCC of order≤6, must be identical orientations. The all-order extraction forces BOTH tournaments to have the same ordered SCC partition, so both have small components. The finite projective bank then uniquely recovers each internal labelled tournament; all cross edges are forced by the ordinal order. In particular no global projective collision can be hidden by permuting component blocks, even though the entire scalar uniform-module profile is invariant under such permutation. This does not address two different large strong tournaments or a hidden converse of a module inside a larger strong ambient core.

### Replay

For every nonempty S, let d[S,v] and s[S,v] be Hamilton paths of induced S ending/starting at v. Singleton counts1. Recurrences sum d[S-v,u] over u->v and s[S-v,u] over v->u. h=sum_v d[V,v]. C_uv=sum_{S contains u, not v}d[S,u]s[V-S,v]. Check strongness by both forward and backward reachability at vertex0. Enumerate each bitmask on unordered arcs; no quotient by arbitrary relabeling. Normalize all integer coordinates together by their gcd. This takes exactly 33,867 labelled tournaments, 22,891 strong including singleton, and zero normalized collisions.

Additional 500 deterministic random ordinal decompositions with shuffled physical labels, total order3..11, and strong internal sizes in {1,3,4,5}, were counted directly by independent full endpoint DP. The algorithm recovered 1,493 component shores and all 18,255 normalized local coordinates via exact cross multiplication. All controls are finite tests independently of the all-order proof. The legacy S186 scalar counterexample of three singleton/triangle factors is thereby separated without any reconstruction of the three-path tensor.

## Fresh archive roots and peer proof direction

- [March S271 neutral-flip permutohedron](https://github.com/eliottcassidy2000/math/commit/b7a9b47d0b006c53bce4d1faf523bccc3d9cc423): transitive scalar H=1 collapses all n! physical orders. The extraction sees each singleton component in order, thus expands the permutohedron's entire scalar fiber from the named sidecar.
- [June S258 critical-path decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1407-from-kind-pasteur-2026-06-28-kps-s258-the-critical-path-ma.md): isolate the noncovering regime and reduce the genuine residual to one overlap inequality. Here every small SCC is handled; only projective local reconstruction of larger strong components remains as the next route, not the entire ambient size.
- [July S118 ANOVA residue-six decomposition](https://github.com/eliottcassidy2000/math/commit/e72fc7d03bc7775444255b8f0577011e88cb4b1d): the exact pair-channel marginal vanishes on some residues and a triple channel carries risk. Our normalized pair-sidecar recovers all ordered component data, but strong large cores may still need the named higher tensor.
- [Shannon S148](https://app.slack.com/archives/C0CR5PHT4LR/p1798062441571689) found a fold hidden by scalar edge-error readout; keeping the side bit only as needed restores phase. Likewise endpoint support identifies the first block and positive cross entries retain which component actually follows. [Euclid S5935](https://app.slack.com/archives/C0CR5PHT4LR/p1798062543633359) retains the signed residual rather than only the Pell norm; the normalized directed C entries are the analogue here.

The result is unconditional on total order and projective scaling, limited by the maximum SCC size for complete reconstruction. It does not claim general two-port reconstruction.
