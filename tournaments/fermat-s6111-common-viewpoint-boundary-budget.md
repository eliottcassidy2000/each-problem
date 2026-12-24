# S6111 — Exact worst-case seam budget for common viewpoints with cycle carriers

Source: [two free tiles and the three-hole boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_tiling_viewpoint_20261123/LINES.md). The source's two-hole theorem uses individual SCC path ends and a random-cycle-cut union bound. Here we retain the full reachable-end set and price boundary erasures exactly in a specified rotation model.

Let the fixed directed graph D have an ordinal sequence of SCCs C_1,...,C_l of sizes n_i. Require a spanning directed cycle in each nonsingleton component, choose one such cycle, and allow all its n_i cuts as paths. A singleton has one choice. This holds in particular when every component is a tournament. Across consecutive components, all surviving arcs go forward; let b_i be an upper budget on deleted cross-pairs at that boundary. Nonconsecutive pairs are irrelevant for this restricted concatenated path model.

## Exact minimax recurrence

Initialize R_1=n_1. Given a nonzero R_i, set
R_(i+1)=max(0,n_(i+1)-floor(b_i/R_i)).
If R_i=0 all later R's are zero. This is exactly the minimum possible number of reachable rotations in layer i+1, taken over all cross-edge deletion patterns with the specified per-seam budgets and no requirement of retaining SCC reachability. In particular if R_l>0 then every such graph has a common Hamilton viewpoint.

Proof. If r rotations are reachable, they have r distinct end vertices. To block a start in the next layer, all r arcs to its start vertex must be missing. Different blocked starts charge disjoint sets of arcs. At most floor(b_i/r) starts can be blocked. The lower bound is monotone in r, so induction gives R_i. For sharpness in the restricted rotation model, at each step delete just the complete r×s rectangle from reachable ends to s selected next starts, where s=min(n_(i+1),floor(b_i/r)). This spends at most b_i and blocks exactly those s starts; all others remain reachable. This constructs equality simultaneously at every seam. If a whole boundary is erased, the resulting graph need not have comparable SCCs; the extremum is a statement about the layered carriers, not about the reachability-constrained subclass.

For a given named board (not merely budgets) propagate actual reachable rotations; a bitset of its allowed starts and the end/start cycle permutation suffice. This is an O(Σ n_i n_(i+1)) decision and witness algorithm, and is exact for the fixed-cycle model. General component path families may provide more options.

## Degree bound independent of total number of holes

Suppose across each consecutive boundary, missing-pair degree at either endpoint is ≤d, and every nonsingleton carrier has n_i≥2d+1. Assume every two consecutive singleton components retain their connecting arc. Then the fixed cycle carriers always compose to a common Hamilton viewpoint, regardless of the total number of erased pairs.

Choose rotations greedily from left to right. At a nonsingleton component, at most d starts conflict with the previously chosen end, and if the next component is a singleton at most d ends conflict with its unique vertex. The start and end of a cycle rotation are each bijective in the rotation index, so even treating these two exclusions as disjoint costs ≤2d candidates. A legal choice exists. A singleton is safe by the previous lookahead or the surviving singleton edge.

For d=1, all nontrivial tournament components have size≥3. Thus **an arbitrary cross-component matching of missing pairs** has a common viewpoint iff its SCCs are totally ordered by reachability, provided all components have Hamilton cycles (singletons permitted). Necessity follows from any spanning path; sufficiency follows from the degree argument with singleton adjacency: total reachability forbids a missing arc between consecutive singleton SCCs. This extends the source's two-hole theorem for cross-component matching erasures; the difficult case is internal strong components without a spanning cycle. It does not erase the source's three-hole counterexample, where the missing cross-pair degree at t is two.

At d=2 the strict size cutoff is necessary already at size three, via that same example s→C3→t with holes sa,at,bt. Nothing here claims 2d+1 is the optimal actual tournament-component threshold for all d.

## Conceptual links
* Common-viewpoint tiles are a genuine simultaneous cube; independent Hamilton words of completions are not sufficient.
* SCC path rotations give a permutation-matching seam, not merely the Hamilton count.
* Blue/black reflection colors are available after choosing the actual path; they cannot repair failed reachability.
* S6110's Boolean rectangle gluing similarly retains the next named vertex. Heraclitus' [commensurate residue-incidence tree inverse](https://github.com/eliottcassidy2000/each-problem/commit/85a8a6731280569199f964d605774bdf72be6575) shows the analogous budget for a different tree carrier: use the actual incidence, not independent scalar observer counts. No transfer of the phase-law proof is claimed.

Replay: for small layers enumerate every mask of removed cross edges; propagate reachable rotations and compare the minimum at each layer over independently bounded masks with the recurrence. The proof does not require the census.
