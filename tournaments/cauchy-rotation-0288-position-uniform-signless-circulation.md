# Rotation 288 — S25c: position uniformity is not NONHAM vanishing; exact signless circulation obstruction

Pinned [S25c](https://github.com/eliottcassidy2000/math/commit/8a9dfdf6e8970a23394f79d5a743aeb7a9610ea4) conjectures that uniform Hamiltonian vertex positions force cancellation of the non-Hamiltonian split-pair contribution (NONHAM). Rotation286 independently verified a nonzero off-diagonal transfer on a vertex-transitive F21 board. We use it to refute the conjecture, and give the correct structural consequence of position uniformity, with an exact minimal support geometry useful for marked observer design.

## Refutation and corrected statement

For each actual unordered pair e={u,v}, choose its tournament direction u→v. Let N_j(e) count Ham paths with u,v consecutive at positions j,j+1, j=0,...,n−2. Concatenating the signed split on this actual arc shows M_uv=Σ_j(−1)^j N_j(e). Symmetry M_vu=M_uv (rotation283) means the very same number equals NONHAM(v,u), since v→u is absent. Thus NONHAM vanishes identically iff the off-diagonal transfer vanishes; no scalar conclusion follows from uniform position counts alone.

Take G=Z7⋊Z3 and the Cayley connection set D={6,5,4,7,17,20,16,19,15,18} in the index 7v+u. Left multiplication acts transitively, so every position is occupied equally often by every vertex, exactly H/21 times. Yet rotation286's literal modular endpoint DP gives M_0,1≡627909 mod1000003, nonzero; since 1∉D the entry is directly a NONHAM witness. This refutes the archived all-order implication with exact, reproducible computation, not sampling. Uniform position at even n is impossible: each row entry would have to be H/n, but H is odd (Rédei).

What uniformity DOES imply: let h=H/n. Each N_j is the edge-weight vector of a nonnegative 2h-regular undirected multigraph, since a vertex occupied either of its two positions in exactly 2h paths. At odd n there are an even number of gap layers. So

  M_off = Σ_j (−1)^j N_j,   B M_off = 0,

where B is the signless vertex–edge incidence of the complete graph. Indeed any Hamilton path contributes cancelling adjacent signed edge weights at each interior position, +1 at the start and −1 at the end. Even without position uniformity, B M_off = start-count vector − end-count vector for odd n. The layer pairing N_(2j)−N_(2j+1) already has zero incidence separately under uniformity. This is exact signed transport conservation, not edgewise cancellation.

## Every integer signless circulation is an alternating-walk sum

Given f∈Z^E with Bf=0, replace each edge by |f_e| labeled copies colored + or − according to sign. At each vertex the number of positive and negative half-edges is equal. Match them arbitrarily there; following a matched half-edge after traversing an edge produces disjoint alternating closed walks of even length covering every copy. Their signed edge counts sum to f. This is a constructive integral decomposition; it requires no tournament structure. Repeated vertices or double traversal of connecting paths may be indispensable.

Minimal support of a nonzero signless circulation is exactly:
1. an even simple cycle with alternating ±1 weights;
2. two odd cycles joined by a path (length zero for a shared vertex), with alternating ±1 around each cycle and ±2 on the bridge, scaled by a common nonzero factor.

Proof: in a minimal support graph each vertex degree is at least two and the graph is connected (otherwise isolate one component). An even simple cycle supplies its own circulation, hence must equal the support. Without an even simple cycle, the graph is an odd-cycle cactus: a noncactus block contains a theta, whose two same-parity routes form an even cycle. A single odd cycle cannot carry a nonzero signless balance by alternating around it; thus at least two cycles. Pick two consecutive cycle blocks in the block tree and the intervening bridge path. Alternation gives the indicated signed circulation, fixing the support by minimality. At the odd-cycle junction the two incident cycle weights add, hence twice the bridge magnitude; at shared vertex the two defects oppose. Primitive magnitudes are as stated. For n≥4 the rational dimension of the total signless kernel on K_n is binom(n,2)−n, because any linear dependence of its rows has x_i+x_j=0 on every edge and a triangle forces all x_i=0 over characteristic≠2. No equivalence with the ordinary oriented cycle space.

## Additional constraint from vertex transitivity

Tournament automorphism groups have odd order (an involution must reverse a swapped arc). Each unordered-pair G-orbit of a transitive action has constant degree 2|G_a:G_(a,b)|, hence positive EVEN degree. An invariant nonzero signless circulation must involve at least two pair orbits to balance, so its support has at least 2n edges. This is sharp for the abstract invariant kernel on any odd Cayley group with at least two inverse-pair orbits: assign +1 to one inverse-pair orbit and −1 to another. It need not be realized by the actual tournament transfer, a distinct restriction.

For the non-SC F21 witness, the regular left group gives ten inverse-pair classes, each degree two, so the invariant signless kernel is the nine-dimensional hyperplane Σ weights=0. Our exact mod-p witness has all ten inverse-pair residues nonzero and sum zero. Thus position uniformity removes only the trivial incidence coordinate, not these nine allowed modes. Stronger anti-orbital cancellation (rotation286) can kill every pair coordinate separately.

Three historical roots: S25c split-pair conjecture, S25b uniform positions, T119 alternating trace. Peer Wilson homology observer distinguishes ordinary cycle support from actual curvature; our signless kernel has an odd-cycle barbell primitive in addition to even cycles, with a doubled seam. This is another precise dictionary between named tournament transfer, graph topology and modular observers, not a Chan–Pak proof.

## Reproducibility

The F21 modular DP and group atlas are pinned in [rotation286](https://github.com/eliottcassidy2000/each-problem/commit/9221caa09ef1dd9230590f4b7ad9d241450abf8e), inverse-pair mask8. Full offdiagonal row at identity:
```
[627909,593318,126724,126724,593318,627909,682469,949735,754290,976491,718975,780739,789371,682469,780739,976491,949735,789371,718975,754290]
```
Sum modulo 1000003 = 0, entry at label1=627909. Inverse symmetry follows from group translation plus matrix symmetry and is directly checked in the row.
