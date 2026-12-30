# Radial Euler cancellation for idempotents on a convex polyhedral complex

This extends the finite tree and single-cell calculations inspired by [Weissman's v101](https://github.com/MartyWeissman/compact-induction-theorem/blob/main/drafts/v101--CI-induction-101.pdf). No p-adic purity or compact-induction claim is needed.

Let X be the compact support of a finite polyhedral complex in real affine space. Each relatively open cell σ has an idempotent P_σ on V over any field. Put P_x=P_σ on the open cell containing x. Assume:
1. If σ is a face of τ, P_σP_τ=P_τP_σ=P_τ.
2. If y lies on [z,x]⊂X, then P_zP_x=P_zP_yP_x for ordered endpoints z,x.

Define a section f by f_σ∈im P_σ and f_τ=P_τ f_σ at every incidence σ≤τ. Put S=Σ_σ(−1)^dim σ P_σ and a(f)=Σ_σ(−1)^dim σ f_σ.

**Radial identity.** At every vertex z from which X is star-shaped, P_z a(f)=f_z and P_z S=S P_z=P_z. In particular if X is convex (even with arbitrarily many cells), these identities hold simultaneously at all vertices, with no global matching assumption. Then S is a projector onto the sum of stalk images with kernel their common kernel, and the maps a and loc(v)_σ=P_σv are inverse between the section space and im S.

**Proof.** Fix z. The function on X that assigns P_zf_{cell(x)} to x is finite-valued constructible, and its Euler integral is P_z a(f), with the compact-support convention χ_c(open d-cell)=(−1)^d. On a ray from z, exclude z and subdivide the resulting (0,L] into open intervals (t_i,t_{i+1}) and their right endpoints. A right endpoint b is in a face of the interval carrier σ, possibly σ itself. For interior y of the interval, the segment and face identities give
`P_zP_b=P_zP_yP_b=P_zP_σ`.
Thus P_zf_b=P_zf_σ because f_σ=P_σf_b. Each interval plus its right endpoint has Euler integral zero by −1+1. Integrate by rays using the standard [constructible Euler Fubini rule](https://www2.math.upenn.edu/~ghrist/preprints/eulertome.pdf): the direction map from X excluding z to the sphere is semialgebraic, and every fiber integral is zero, so the integral there is zero. This works for vector or operator values by grouping the finitely many values before taking the scalar Euler characteristics. The only remaining point contributes f_z. Applying the same argument to P_zP_x, and in reverse order to P_xP_z, gives the operator identities.

When X is convex, face incidence with any vertex of σ extends the identities from vertices to every cell by multiplying by P_σ. It likewise extends P_z a(f)=f_z to σ. Now S fixes each stalk image and maps into their sum. If Sv=0 then P_σv=P_σSv=0 for every σ, with the converse by definition. Finally loc(a(f))=f, and a(loc(v))=Sv. This is valid in positive characteristic since Euler coefficients are integers read in the ground field; no averaging denominators are introduced.

The hypothesis on rays is genuine: a gap can leave an unpaired left endpoint. The lemma treats full compact convex subdivisions by a single rootwise cancellation, including compatible tilings by rhombic or truncated-octahedral cells, provided the segment identity holds across the subdivision. It is not a proof of that identity for the projectors of a given representation.
