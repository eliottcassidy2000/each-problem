# S501: oriented double-round-robin lifts have a canonical base and a gauge correction

Source [THM-378](https://github.com/eliottcassidy2000/math/blob/01fac563e006f7f99782b77fa3e14151d5e8b8cf/01-canon/theorems/THM-378-double-round-robin-vertex-doubling.md). The inter-fiber voltage gauge there is valid as a cross-block statement, but sheet flips also reverse the marked internal edge. With all internal edges fixed, the quoted gauge classes are NOT full tournament isomorphism classes, and Hamiltonian counts can change within one such gauge class.

## Canonical form and exact reconstruction

For any base tournament T on n labeled fibers and inter-fiber voltage σ, give each fiber its internal 0→1 arrow as in THM-378. Every 0-sheet vertex has score n and every 1-sheet vertex score n−1; hence high and low shores are intrinsic. Let A denote adjacency of the high shore. It is exactly T with the σ-selected edges reversed. Ordering high shore first and low shore second according to the original pairing, the full adjacency is
    [[A, J−A],
     [A^T, A]].
Indeed same-sheet cross-fiber arcs agree and opposite-sheet cross-fiber arcs disagree, while the diagonal of the high-to-low block is 1. Thus every σ is determined by the high-shore orientation when the base labels and original T are fixed, and any A is attainable.

More strongly, the matching of high and low shores is intrinsic without access to the original fiber labels. A low vertex's column in the complement of the high-to-low block is exactly one column of A, and no two columns of a tournament adjacency are equal: for i≠j, the winner between them immediately distinguishes their columns at its row. Thus the unique matching is obtained by column matching. It follows that any isomorphism between these doubled tournaments is precisely a base isomorphism acting simultaneously on the two matched shores; conversely every base isomorphism gives one. Consequently D(A)≅D(B) iff A≅B, with Aut(D(A))≅Aut(A). The number of unlabeled physical double-round-robin boards over all n-vertex bases (or all voltages on any one fixed base) is exactly A000568(n). The construction also commutes with converse up to swapping shores, so the doubled board is self-converse iff the effective high-shore base is. This is an all-order exact isomorphism dictionary; it does not solve the enumeration of A000568.

## Which gauge is valid?

Allow an internal orientation bit δ_v (0 when sheet0 beats sheet1, 1 when reversed). Under a sheet relabeling τ, the physical orientation data transform as
    σ_uv ↦ σ_uv+τ_u+τ_v,  δ_v ↦ δ_v+τ_v.
Then κ_uv=σ_uv+δ_u+δ_v is invariant, and it is complete for sheet relabelings with fixed fiber names: normalize δ to zero with τ=δ, leaving σ=κ. Thus the full physical sheet-gauge quotient has 2^M classes over a fixed labeled base, M=binom(n,2), not 2^(M−n+1). If one deliberately discards internal orientations, the original triangle-parity gauge quotient is correct but forgets M−binom(n−1,2)=n−1 bits. With δ fixed to zero no nontrivial sheet relabeling preserves the given internal orientation. At the unmarked level, only the effective high-shore tournament class matters.

## Small exact Hamilton warning

At n=3 start with transitive T on labels0,1,2. Voltage zero and the voltage that reverses 01,12 have identical root triangle parity 0 (they differ by the sheet coboundary of vertex1). In the fixed-internal convention their high shores are transitive and cyclic respectively. They are provably nonisomorphic by the score-shore reconstruction, and their doubled Hamilton path counts are respectively **41 and 45**, with identical universal clone score histogram. A literal subset-ending dynamic program on the six vertices gives these integer counts: dp({v},v)=1; dp(S,v)=Σ_(u∈S\{v},u→v)dp(S\{v},u), sum over final v. The two values correspond to the familiar score/c3 collision, now with explicit gauge loss.

## Cross-index
[Two-shore marked regular code](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) exploits intrinsic score cuts; [converse-folded signed gap Gram](https://github.com/eliottcassidy2000/each-problem/commit/70dc2f57fade82530ba0363540e0b9f3697394ef) shows a different symmetry quotient where physical marks cannot be dropped; [runner wall homometric deck](https://github.com/eliottcassidy2000/each-problem/commit/7b06b021f2ed36892084f8416f1530ea3a4ce80c) similarly records why an aggregate gauge summary can forget physical labels. The correction here is not a defect in the inter-fiber parity algebra; it is the missing oriented internal matching register. No general Hamilton spectrum or automorphism-tower convergence claim follows.
