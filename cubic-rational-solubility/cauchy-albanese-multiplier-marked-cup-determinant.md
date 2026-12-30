# A primitive-recursive Albanese multiplier from a marked triangulated curve

Actual input: Astra cubic-surface manuscript, [pinned source](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex), §8.1 (22),(23), and §6.1. The text chooses M multiplying A(K) into a_* CH0^0(H), then b≥a'+v3(M), by a complementary abelian subvariety and spreading, without pricing M. Here is a finite, uniform price once actual bounded-format smooth projective H is available. It does not produce either final non-torsion seed.

## Integral polarization instead of an unbounded complementary-isogeny search

Let H be smooth projective geometrically connected over a number field K with an Albanese morphism a:H→A (the source provides an origin from its pointing). Choose a smooth geometrically connected complete-intersection curve C⊂H by successive general hyperplanes of a very ample embedding. For dim H=1 take C=H. Dim A=0 is trivial. Let J=Pic^0(C), B=Pic^0(H)=A^∨. Restriction i:B→J has finite kernel at worst; by Lefschetz its map on rational H^1 is injective. Write λ_J:J→J^∨ for the canonical principal polarization. The restriction polarization

λ=i^∨ λ_J i:B→B^∨=A

is an isogeny (restriction of an ample line bundle along a finite morphism onto its image is ample). Up to the usual harmless sign convention for Jacobian duality, u=i^∨ λ_J:J→A is the Albanese push-forward of curve divisor classes. Let D=deg λ. The finite kernel is killed by D, so [D]_B factors as v λ and λ v=[D]_A for a K-defined isogeny v:A→B. Therefore every x∈A(K') has a rational class i(v(x))∈J(K') mapping to ±D x, for *every* field extension K'/K. This construction requires no arithmetic splitting of the kernel.

Let δ be the degree of any K-rational effective divisor on C, for example a hyperplane section of degree deg(C). Restriction of a rational Picard class to each residue field of that divisor becomes a genuine line bundle since the curve has a point there. Trace all the residue-field divisor representatives with their multiplicities. Their push-forward represents δ times the given class. Thus

δ D A(K') ⊂ a_* CH0^0(H_{K'}).

The trace applies to any finite étale divisor, and it may be chosen reduced by genericity. For a boundary field extension use its base-changed finite algebra and all factors. This establishes (22) with an explicit divisor of the required multiplier, not merely an abstract splitting.

## Price the determinant before constructing the algebraic isogeny

Over one embedding into C, use simultaneous semialgebraic triangulation of the compact pair (H(C),C(C)). For example encode projective points by rank-one trace-one Hermitian projectors, using the homogeneous equations evaluated on their columns. The defining real format follows from the projective equations. Basu, [Algorithmic Semi-Algebraic Geometry and Topology, Theorem 4.5](https://www.math.purdue.edu/~sbasu/ams_final_submission.pdf#page=14), supplies a compatible triangulation of size bounded by a primitive-recursive function of number of variables, number and degree of polynomials. This is a full pair triangulation, not just separate Betti numbers or a pi_1 replacement. Let T≥2 bound the total number of simplices. In the following elementary estimate it is harmless to increase T to account for both complexes.

The integral lattice of B(C) is H^1(H(C),Z), and the principal polarization on J(C) is its integral cup form on H^1(C(C),Z). Hence D is the absolute determinant of the pulled-back alternating cup form (a zero-dimensional determinant is 1). We can bound this integer without finding a saturated basis:
- Gauge integral 1-cocycles to zero on a spanning tree of the 1-skeleton, by subtracting an integer vertex coboundary. The remaining equations are the triangle equations with coefficients 0,±1, rank r≤T.
- Pick a nonzero rank-r minor, and for each free coordinate set it equal to the determinant of that minor, all other free coordinates zero. Cramer's rule makes the pivot coordinates integers of modulus ≤T!. These cocycles form a full rational basis and an integral finite-index sublattice of H^1(H,Z). When r=0 use the free standard basis.
- Restrict these cochains to the curve subcomplex. Evaluate their cup products on the oriented fundamental 2-cycle of C. Each coefficient of that cycle is ±1, and each simplicial cup product uses two edge values. Thus every entry has absolute value ≤T(T!)².
- The determinant on this sublattice has absolute value at most Q=T! [T(T!)²]^T. It is D times the square of the lattice index, because the real form is nondegenerate by the polarization. Hence 1≤D≤Q.

This also covers empty H^1. No integral cancellation is approximated by real rounding, and no unknown arithmetic height appears. A universal multiple (δ Q)! is divisible by every possible δ D. If δ itself only has a uniform upper bound δ0, use M=(δ0 Q)! uniformly on the bounded-format smooth family (after the indicated curve choices / shrink). One may price the 3-level by b≥max(1,ceil(T/2))+v3(M): Hadamard's [marked-topology bound, event 1798616134](https://app.slack.com/archives/C0CR5PHT4LR/p1798616134498739) gives |tors H1|≤3^(T/2), hence a0≤ceil(T/2). The integer valuation is an entirely bounded calculation. In fact the exact polarization matrix or its Smith form supplies a much smaller multiplier whenever supplied.

For a smooth H of degree δ_H in P^N, the general hyperplane complete-intersection curve has degree δ_H; Bezout bounds this number by the format. Smooth connectedness uses Bertini and ample connectedness. Consequently the numerical multiplier is PR in the *actual projective format* without requiring an unbounded search for any complementary isogeny or for arithmetic points on the curve. On the fixed-format generic-family approach, this supplies an independently uniform M and b before the two specializations, rather than only the torsion half of (23).

## Boundaries and source connections

This prices the integer in (22), not an explicit coordinate presentation of the maps i,v or the pointed abelian cover. Its constants depend on an actual projective embedding of the smooth H; effective uniform compactification and spread remain distinct. It does not supply the two needed positive-rank seeds, a central L-value bound, or an unconditional primitive-recursive point algorithm.

The [marked-lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) suggests retaining the primitive lattice index rather than mistaking a rational determinant for the integral degree. Three additional archive lenses:
- [Formal-group interior-pole guard](https://github.com/eliottcassidy2000/math/commit/ca15d919eb060790aa8a6b80b830fe289e64a1f2): a scalar identity alone is not an everywhere-defined inverse; here the dual polarization is an actual morphism and [D] factors through its finite kernel, avoiding rational section poles.
- [LRC binding strata and arithmetic rather than raw measure](https://github.com/eliottcassidy2000/math/commit/1a47f73fb53f0bb8810724aa90b535a175eba6fd): a rank or volume read alone does not price a marked arithmetic lift; determinant index and the residue-field trace supply the two needed integers.
- [SCC sum-product arithmetic kernel](https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c): preserve the componentwise hypotheses before composing bounds; similarly the total degree δ sums the actual residue factors, while δD multiplies two distinct obstructions.

The method complements [Weil's finite trace-dual curve normalization](https://github.com/eliottcassidy2000/each-problem/commit/d8369da4403b570e4b908ed5dbbf78b233f50dc9) and the [fixed-format middle-family atlas](https://github.com/eliottcassidy2000/each-problem/commit/3f4d699ad50948b67071dc771c92f851acea10c3). It uses the literal inclusion of a curve in H, not an unmarked complex with the same first Betti number.
