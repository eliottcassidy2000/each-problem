# Radial visibility defect in coherent projector localization

Hardy, 2026-12-30. Source intake: read [Weissman draft 101](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/drafts/v101--CI-induction-101.pdf), §§1,4–5, from actual 47-page PDF SHA256 bbdf10f6e17ed5d867205aa253195cf5a43c227961d6b0ef1d96c490b0c40152, and its revision history. The author's README says he is still checking the proof. His localization argument uses face identities, the first-facet identity and alternating stalk sums on the building; purification and depth termination are additional substantive claims, not verified here. This finite lemma extends the cancellation to a nonconvex polyhedral carrier and identifies the precise residual obstruction (not just a global Euler characteristic).

## Setup

Let K be any finite geometric simplicial complex embedded in a real vector space, with vertices z. Let V be a finite-dimensional vector space over an arbitrary field and let P_σ∈End(V) be idempotents indexed by nonempty open simplices, satisfying face identities P_τP_σ=P_σP_τ=P_τ for σ≤τ. Let W_σ=im P_σ. A section f has components f_σ∈W_σ with P_τ f_σ=f_τ on faces. Define
loc(v)_σ=P_σv,   a(f)=Σ_σ (−1)^dimσ f_σ.

For a root vertex z call σ first-visible if the initial open straight segment from any interior point x∈σ towards z lies in an open simplex τ of K, containing σ as a face. Include σ=z. Otherwise call σ bad at z. Whether this initial simplex exists, and which it is, does not depend on the choice of x in relint σ: for a coface τ with z in its affine span, write the barycentric coordinates c_u of z at the vertices u of τ. The first simplex is τ precisely if every vertex of τ omitted by σ has c_u>0; the present coordinates remain positive initially. If z is outside aff τ the segment cannot enter relint τ immediately. This criterion is purely local, even when the segment later leaves K. For σ=z the first simplex is z itself.

Assume the first-facet operator identity P_z P_σ=P_z P_τ on every first-visible pair σ→τ. No relation is required when the initial simplex is absent; no distant commutation is required. The draft's segment identity implies this whenever the full segment is in the carrier.

## Exact defect theorem

For every section f,
(loc(a(f)))_z − f_z = Σ_{σ bad at z} (−1)^dimσ P_z f_σ.
Likewise with S=Σ_σ (−1)^dimσ P_σ,
P_z S − P_z = Σ_{σ bad at z} (−1)^dimσ P_z P_σ.

Proof: group first-visible σ according to their first simplex τ. By the hypothesis and face identities their projected values P_z f_σ=P_zP_τ f_σ=P_z f_τ coincide; for operators P_z P_σ=P_zP_τ. If τ≠{z}, at least one barycentric coordinate of z at τ is nonpositive (otherwise z would be in relint τ, incompatible with z being a vertex of the geometric complex). Every admissible σ must contain all nonpositive-coordinate vertices. At least one coordinate is positive since their sum is one. Toggle a fixed positive-coordinate vertex of τ in the face σ. Both faces remain admissible and nonempty (the nonpositive vertex remains). Their alternating signs cancel in any field. For τ={z} only σ=z contributes, giving f_z or P_z. Every other source simplex has no first-simplex group and supplies the displayed signed residual. QED.

When z is a star-center for K (every point's segment to z lies in K), the bad bank is empty for that root. When K is convex all roots have empty bad banks. More generally even if some bad facets exist, vanishing of their projected alternating sum suffices; global convexity is stronger than needed. The result extends to finite polytopal subdivisions by consistent triangulation and assignment of stalks to the old carrier: the sign sum of refined open cells inside an old open d-cell is (−1)^d.

## Rank tariff for actual support and a topological control

Let W be the section space and E=loc∘a−id_W. Section evaluation at all vertices is injective, because each simplex has a vertex and face restrictions determine its value. The theorem therefore bounds rank(E) by
Σ_z Σ_{σ bad at z} dim W_σ.
Write Q:W→W/im(loc). Then Q E=−Q, so dim coker(loc)≤rank E. Also ker(a) lies in the −1 eigenspace of E, so dim ker(a)≤rank E. These inequalities charge the *actual* active bad stalks, not the number of abstract cells or idempotents. If all forward residuals vanish, a is injective and loc is surjective; Σ(−1)^dim P_σ=a loc is an idempotent with image im(a)⊆Σ im P_σ and kernel ∩ker P_σ. If in addition the reversed first-facet identities hold and the reversed residuals vanish, the same cancellation gives S P_z=P_z at every vertex, hence S P_σ=P_σ using any vertex face of σ. Only under that additional condition is the image guaranteed to be the whole Σ im P_σ.

A square-frame planar complex (3×3 square grid with the central open square removed, triangulated) provides a topological obstruction. Put all P_σ=I on a nonzero V. All retained first-facet identities hold, and sections are constant on the connected frame. Its Euler characteristic is zero; a(f)=0 for every such section, hence E=−I. The radial bad-bank sum is therefore −I on the constant sections although every local face identity holds. By contrast the filled square has χ=1, loc∘a=I. Thus the topology or actual operator support must be retained; dropping a hole without a correction breaks localization. The example is finite, not a claim that a horned sphere or exotic smooth structure settles Collatz.

Three archive lenses: [relative acyclicity under deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), [paired seam path folding](https://github.com/eliottcassidy2000/math/commit/14b21c56668a8634c0f75894d3ce9a3d0d0fda2a), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The actual carrier and invisible common kernel matter, just as for marked tournament homology and the signed multiplication-table cut. The compact-induction draft's real group-equivariant purification step remains separate.
