# Rank strata remove the elementary parameter jump in parabolic coincidence tests

This is a finite algebraic Betti-model extension of the middle-extension suggestion for Long's proposed geometric tensor-factor proof (§9). It is not the required D-module/critical-localization comparison.

Let U be a punctured compact oriented genus-h surface, s>0 punctures, π_1(U) free on r=2h+s-1 generators. Let R be a finitely generated C-algebra, and let F be an R-free rank b coefficient representation of this group. Let P_i denote its peripheral matrices. Over any locally closed reduced affine rank stratum of Spec R on which rank(P_i-I) is constant for every i, define Q_i=coker(P_i-I). These are finite locally free modules: locally invert a maximal nonzero minor, use row and column operations to split off its identity block, and all larger minors vanish on the reduced stratum. All constructions commute with arbitrary base change within that stratum.

The ordinary cochain model is C^0=F, C^1=F^r, differential v -> ((A_j-I)v)_j. For a free-group 1-cocycle z the elementary word rules z(uv)=z(u)+u z(v), z(u^{-1})=-u^{-1}z(u) give restriction z -> (z(p_i) mod (P_i-I)F)_i. Thus the peripheral restriction is a well-defined matrix map C^1 -> Q=direct sum Q_i annihilating d C^0 (a coboundary evaluates to (P_i-I)v). Put Q in degree 1 and use the resulting map C^*(U,F)->Q[-1]. Its homotopy fiber is represented by the finite projective three-term complex

    F -> F^r -> Q

in degrees 0,1,2. For every complex point this computes H^*(C,j_*F) via the triangle j_*F -> Rj_*F -> direct sum of skyscraper H^1(I_i,F)[-1]. The final arrow may be checked directly by excising disjoint small puncture disks, or by the truncation triangle for Rj_*.

Therefore this parabolic cohomology complex has genuine derived base change on each rank stratum. No flat cohomology or perfectness of a varying exponent de Rham family is assumed. For any fixed number of factors the Koszul permutation idempotents also commute with every such base change (characteristic zero).

## A finite stratified substitute, not a globally coherent bundle

For each rank tuple, cover its locus by pivot charts; disjointify this finite collection into affine locally closed pieces by recording the first nonzero minor in a fixed ordering. Each piece is Spec(R/I)[1/f] (with reduction if desired) and has a perfect complex as above. Regard each as an R-complex by restriction and take their finite direct sum. At a closed complex point exactly its own stratum contributes to the derived residue fiber: every other piece is killed either by inverting a function that is zero at the point, or by imposing an equation that is a unit at the point. There is a caveat: derived residue over R of an R/I-module introduces extra Tor on its own stratum. Indeed R=C[t], R/I=C at t=0 produces another degree. Consequently the direct sum is NOT in general a universal family with the desired derived closed fibers. What is available is a separate family on each stratum, with its own parameter ring, to which a countability detection argument could be applied separately if the geometric comparison were shown to pass to that stratum. The elementary obstruction to applying the original Lemma 14 directly to the assembled R-complex is precisely the extra normal Tor.

## Consequence of Hadamard's inertia bound, conditional as geometry

For Long's E^vee tensor B, rank b^2 and d=(2h-2+s)b^2, each local adjoint inertia pair has at least ell^2 intertwiners: eigenvalue 1 has at least ell Jordan blocks in each adjoint monodromy (centralizer dimension at least rank ell), and every pair of Jordan blocks of that eigenvalue admits a nonzero intertwiner. Thus off coincidence H^1(j_*F) has dimension at most d-s ell^2, and H^0,H^2 vanish by simplicity and duality. On each Betti rank chart the corresponding symmetric power of degree d-s ell^2+1 is a perfect derived detector, zero off coincidence and nonzero on coincidence. The remaining gap is to construct a family of moving Hecke comparisons, including specialization and geometric extraction, that realizes these stratified Betti complexes. In particular the algebraic Betti monodromy matrices are not asserted to depend algebraically on the de Rham oper parameters. One must not silently replace ordinary integration with this parabolic complex.

Source: https://hexagonmath.org/pdf/2612.12768v1, §8–9. Prior sharp ordinary Schur threshold: https://github.com/eliottcassidy2000/each-problem/commit/3c5ad7621af38520c5d937e0ea2a13a89b70c425.
