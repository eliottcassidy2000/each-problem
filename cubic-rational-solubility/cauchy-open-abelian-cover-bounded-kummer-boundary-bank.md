# Open abelian cover bank via bounded Kummer residues and one proper torsion register

A further step for the old smooth map chart in [Astra §6.4](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). Given a smooth projective compactification X of a smooth open U with complement a simple normal crossings divisor B=∪D_i, and L=3^b, the entire geometric exponent-L abelian cover bank of U has bounded algebraic presentations. This is an alternative to arbitrary higher-dimensional normalization. It uses the proper cover compiler and finite boundary divisor tests. For a smooth quasi-projective U one can first take projective closure, resolve keeping U, and principalize the boundary ideal away from U by the fixed-dimensional effective resolution theorem; here we assume that actual boundary format is supplied.

## 1. The exact finite residue problem

Work initially over an algebraic closure of the explicit coefficient field (which contains μ_L). Kummer theory identifies a geometric μ_L-torsor on U with an element f in k(X)^*/k(X)^{*L} having divisor divisible by L on U. Necessity follows from valuations at codimension one; conversely such a divisor defines an L-th-root line bundle with trivialization on U, and gives a finite étale torsor there. This is the ordinary Kummer sequence and regularity of U, not a choice of branches of rational functions. In the smooth proper X formulation:
div(f)=R−L E,
R=∑r_i D_i, 0≤r_i<L.
Thus a candidate residue vector r occurs iff O_X(R) is an L-th power in Pic(X). The kernel of the residue map is H^1(X,μ_L) by the same description and normality (constants are L-th powers geometrically). Choose one class per feasible residue, and the full proper kernel from [the proper polarized graph cover](https://github.com/eliottcassidy2000/each-problem/commit/b8706dba0089c4b3e5cda48190b72ed4868e5956). This bank generates every geometric μ_L-class. In particular we do not need enumerate or bound individual rational points of a relative Picard scheme, nor choose every root of each line bundle.

## 2. Price one root by a bounded effective divisor

Write A=O_X(1). For a fixed residue divisor R, suppose M^L=O_X(R). Compute some k such that O_X(R)⊗A^k is globally generated, by effective sheaf regularity. This is a presented line bundle: compute ideal sheaves of the components and powers to form O_X(−R), then take its sheaf dual. Effective syzygy bounds compute a finite graded presentation and a global-generation cap for the dual. Likewise compute k' such that K_X^-1⊗A^{k'} is globally generated (adjunction and the explicit conormal bound suffice). All indices are bounded in the boundary format and L; no M-equations required yet.

Choose a≥k'+m+ceil((k+1)/L)+1, where m=dim X. For 1≤i≤m,
(M⊗A^{a−i}⊗K_X^-1)^L
=O_X(R) ⊗ (K_X^-1)^L ⊗ A^{L(a−i)}.
This is the tensor product of the two known globally generated twists (second to power L), with a positive extra power of A. It is ample. Ampleness is detected by a positive tensor power, so the untwisted bundle is ample as well. Kodaira and Mumford regularity show M⊗A^a is globally generated. In particular it has a nonzero section with effective divisor P (empty divisor possible), and
M≅O_X(P−aH_0),
deg_A P = (R·A^{m−1})/L + a deg_A X.
Here H_0 is a fixed hyperplane divisor. This is a bounded integer; using R coefficients ≤L−1 gives a direct bound from degrees of boundary components. Thus feasibility is equivalent to existence of bounded effective P and a rational function with
div(f)=R−L P+aL H_0.

The converse is immediate on taking M=O_X(P−aH_0). This treats **every** root by a bounded effective divisor, without assuming a rational choice over the number field.

## 3. Literal bounded ACF search

Parameterize reduced prime components of P and their multiplicities (each ≤deg P) in the bounded projective degree bank, using Hilbert/ideal equations or degree bounds and effective irreducible decomposition. Check effectiveness and all divisor operations on the smooth X; codimension-one multiplicities are computed in the local DVR, with finite powers up to the known degree bound. To bound the expression of f, choose a nonzero homogeneous polynomial Q vanishing on every component of the support of P, degree bounded by the sum of their degrees (or the effective equation-format bound). Then Q^(L deg P) clears all permitted poles of f, since each multiplicity of P is ≤deg P. If necessary multiply by an additional power of a fixed nonzero homogeneous section to get degree above the computable ideal regularity of X. The product with f is now a genuine global section of the same A-power, represented by a homogeneous polynomial of that degree. Thus f is represented by a bounded homogeneous numerator/denominator of equal degree. If P is empty, no pole-clearing is needed; f is constant on proper X if it has no poles.

Use elimination to check the exact displayed divisor identity. One implementation factors the hypersurface divisors of numerator and denominator on X into irreducible codimension-one components with multiplicities, and compares the matching components with those of R,P,H_0 (bounded because all these sections have bounded degree). These are finite algebraic coefficient conditions over the algebraic closure. Choose a sample algebraic coefficient tuple by successive one-variable constructible projections; as in the proper graph compiler, use a small integer for a cofinite projection or a root of a bounded polynomial for a finite one. No unrestricted enumeration over rational points is used.

Given f, construct the actual finite étale root torsor on U from a finite local trivialization of O(P−aH_0) and its L-power isomorphism, using the now explicit Cartier divisors. To find trivializations compute homogeneous ideal generators and on each affine projective chart pick opens where one locally generates the invertible ideal. On U the adjusted f is a unit, so adjoining its L-th root in each trivialization gives a finite étale algebra; the local transition ratios are literal. This avoids reconstructing a normalization at boundary singularities.

## 4. Generate the finite open cover and compare quotients

Take the fiber product over U of the finitely many μ_L torsors (one per feasible residue plus the proper kernel characters, obtainable as quotients of the proper maximal cover). Choose one connected component geometrically by bounded irreducible-component operations. Its defining finite algebra is the connected maximal exponent-L abelian cover of U, by duality of finite abelian groups: the selected characters generate H^1(U,μ_L), so their joint kernel is the intersection of the kernels of all such characters. Enumerate its finite subgroups and quotients via invariant finite algebras on actual open charts. Thus every candidate for the old cover E_1 lies in a bounded bank, and we can retain the actual chart rather than a dense-open function-field approximation.

The full old quotient need not trivialize on the old pointing parameter W (unlike the proper cover). Restrict each candidate to W and retain those with a component mapping isomorphically to W, carrying that actual lift as mark. If the geometric quotient is invariant under the base-field Galois action, unique pointed isomorphisms give the descent cocycle by the source's argument. Geometric class comparison is a bounded finite-algebra/field isomorphism test on the generic function fields, with extension on the smooth normal chart by uniqueness of finite étale normalization. In particular the geometric existence of the old pointed quotient cannot be confused with every quotient descending or satisfying (18).

## Scope

This establishes a finite Kummer bank for open exponent-L covers using fixed-dimensional projective/boundary format and proper torsion. It is not a full effective computation of the specialized final E_0 over the multi-parameter tail boundary, the comparison (18) must still be effected for that actual cover, and rational points/seeds are not supplied. The [BGMW compactification tariff](https://github.com/eliottcassidy2000/each-problem/commit/800bb0eec7f5693857e5352f4cfe0a050768ae01) and [Albanese multiplier](https://github.com/eliottcassidy2000/each-problem/commit/2c5358f9f57dd72ec45dea36e152317811ec6a62) fix the projective data and level once the source interpolation chart is given.

Three separate archive lenses:
- [Polygon outside versus simplex whole mesh](https://github.com/eliottcassidy2000/math/commit/eb67d0aafa5515849cd995de72555e4bef56e75e): a boundary read alone loses interior structure. The Kummer sequence says exactly what the missing proper torsion register is, not merely that one exists.
- [CRT coverer-height dichotomy](https://github.com/eliottcassidy2000/math/commit/86d483eb45cdc30356592146060203ff66392931): residue admissibility needs a height cap to become a finite search; the globally generated twist converts the Picard divisibility question to bounded divisors.
- [Spectral zero-multiplicity decomposition](https://github.com/eliottcassidy2000/math/commit/7915e6c1c5b0c8796283e5329cad6c2fa5df029b): keep components before taking a scalar quotient; we explicitly distinguish disconnected products from the single maximal connected component.

Atlas: [divisor symmetry and unit quotients](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/divisor-symmetry-unit-quotient/README.md) (divisor versus unit read) and [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) (keep the actual boundary residue vector).
