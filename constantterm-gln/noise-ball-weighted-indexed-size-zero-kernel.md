# Actual GLn noise ball kernels: inhomogeneous radii and indexed size-zero integer coefficients

**Scope:** a source-derived deduction conditional on `ElementFunctorNoiseTheory`, not a Lean kernel check, not establishment of the class itself, not general RH/Ramanujan. Extends [Euclid's fixed-radius constant-integer kernel tariff](https://github.com/eliottcassidy2000/each-problem/commit/d2901b47b4d72a340f0d5f0d1a16243cdb1f71c1) and [Hardy's simultaneous cover defect](https://github.com/eliottcassidy2000/each-problem/commit/b51c4255391bd319cd730e5b5a93bc6171fccb9e).

Pinned source commit 9924a353b78b2920c20fdf585ae0e302d6206451. Read literal [Noise/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Defs.lean), [Noise/Construction](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Noise/Construction.lean), [Fibre/Defs](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Fibre/Defs.lean), [Fibre/Index](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Fibre/Index.lean), [Basic/Size](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Basic/Size.lean). The decisive additional axioms are `Balls.divide`, `Balls.nonpos`, `IsLattice.smul`, `bdd_iff`, and `eq_zero`. The constructed Noises in Noise/Construction come from StateTheory only; the extra ball axioms remain a separate premise.

## 1. A variable integer of exact size zero is a genuine ball automorphism

For one split rank-one chart let B_τ be its ball, τ≥0. Fix an **indexed** integer m:I→Z with I.IntSize m 0. Then the action m· is a bijection B_τ→B_τ.

- Its size bound I.SizeLE m 0 gives Bdd via `IsLattice.smul`; `bdd_iff` gives preservation of every ball.
- Injectivity is exactly `eq_zero`.
- Apply `Balls.divide` with a=0 to x∈B_(τ+0): x=y+m·z, y∈B_0 and z∈B_τ. `nonpos` forces y=0.

Nothing here requires m constant, bounded as an integer, a unit modulo the raw lattice, or an inverse integer coefficient. Indeed a nonzero eventually integer determinant of relative growth size≤0 has IntSize 0: eventual |m|≥1 supplies every negative lower exponent, and `HasSize.of_bounds` supplies exact size 0. The new operation is invertibility **on the hat ball**, not on every individual residue group.

## 2. Weighted column-matroid formula for an indexed bank

Assume the literal split product of rank-one lattices, as in Euclid. On coordinate j fix an arbitrary real radius τ_j≥0. Let F=(f_aj) be a finite bank of indexed INTEGER coefficients, each I.SizeLE f_aj 0; impose its actual hat equations F·x=0 on the product ∏_j B_(τ_j). Let K=Q^I/U be the ultrapower of Q (equality of indexed rationals modulo eventual equality) and r(S)=rank_K of the columns of F indexed by a set S. Then the kernel is Inside, and its exact hdim is

    ∫_0^∞ (|S_t|−r(S_t)) dt,
    S_t={j:τ_j≥t}.

Equivalently

    hdim kernel = Σ_j τ_j − max_{J column basis} Σ_{j∈J} τ_j.

This is an exact matroid layer-cake, with *varying coefficients* and inhomogeneous fixed real radii, not a uniform discrete tariff on the full ball class. If all τ_j=τ it recovers (d−rank_K F)τ, now for every size-zero indexed integer bank.

### Proof

Sort columns by nonincreasing radii, tie-break by name. Greedily keep a column iff it raises rank over K. Since finitely many rank and minor tests are involved, `Index.exists_eq_const` or the finite ultrafilter intersection supplies one eventual chart for these decisions. Let J be the resulting basis of r columns. Choose r named rows giving an invertible r×r minor D over K; D is an indexed integer. Every minor has size≤0 by finite `SizeLE.mul`, `add`, and `neg`. Nonzero D has IntSize 0 by §1.

For any free column j, Cramer's rule writes it as Σ_(p∈J) (M_pj/D) times the corresponding basis columns; M_pj are size≤0 indexed integers. Crucially only earlier pivots participate, so M_pj=0 eventually when τ_p<τ_j. The matrix equalities over K therefore hold at almost all indices and descend to actual hat actions by `Noises.hom_congr` at every modulus, along with `hom_add`, `hom_hom`. This is why using a single common minor rather than separate inverse maps is valid.

Define an indexed integer linear map on free-coordinate balls by

    Φ(z)_j = D·z_j       (j∉J),
    Φ(z)_p = −Σ_(j∉J) M_pj·z_j   (p∈J).

The free sides remain in their own balls. Each pivot term lies in B_(τ_j)⊆B_(τ_p) whenever it is nonzero, using the literal size-zero boundedness and monotonicity. Thus Φ maps into the inhomogeneous product and FΦ=0.

Conversely given a kernel element x, on each free coordinate divide x_j by D using §1, obtaining unique z_j∈B_(τ_j). The pivot equations give D·x_p=−Σ M_pj·x_j, so `eq_zero` implies x_p=Φ(z)_p. Hence Φ is an actual additive isomorphism from the free product onto the kernel. The case r=0 uses D=1 and empty pivots.

For the dimensional statement, use Euclid's fixed-level injectivity proof with T=max τ_j. Each B_(τ_j) has Def projections via Inside; products of these projections are Def under the product-noise chart (`hom_id/add/hom`, `mem_oplus`, `def_map`, `def_sup`) and their dimensions add by coordinate projection and `dim_map`. At every sufficiently large common named projection, Φ yields a definable image, and is injective on the projected domain: any lift of a kernel vector must vanish by injectivity of projection on B_T and injectivity of Φ. Consequently `dim_map` gives the sum of the free radii at that projection. At smaller levels the image is Def by compatibility and `def_map`; therefore the image subgroup is Inside and the bounded finite-projection theorem gives the same sum for hdim.

For each t>0 the chosen pivots in S_t span the active columns by greediness, so |J∩S_t|=r(S_t). Integrating the counts over t proves both formulas and the maximum-weight characterization, as every basis intersects S_t in at most r(S_t) columns.

## 3. Infinite bank, finite selector, and limits of the tariff

For any possibly infinite family of named size≤0 integer rows, take at most d rows that span their row-space over K. For each other row express it over K in terms of that finite bank, clearing the denominators with a nonzero minor of those rows. This determinant has IntSize 0 and all equalities are eventual, so `hom_congr` and `eq_zero` prove that the selected finite row kernel is the full bank kernel. No single eventual set for **all** rows is needed: the implication holds separately for each. The exact layer-cake formula then applies to the finite bank.

For example row x_1+x_2=0, radii a<b, has kernel hdim a (not b): the large-radius coordinate is pivot, the small-radius coordinate is the only free variable. With indexed f_1(i), f_2(i) nonzero subexponential integer coefficients, same law. Nonzero subexponential sequences can grow without bound, so this includes much more than constant integer matrices.

If radii are all a fixed τ, each independent row costs exactly τ. If radii vary, each added single row costs a weight from the finite radius bank (the maximum basis weight increment can be determined by the first active rank increase). There is no universal positive tariff across varying real radii or exponentially sized coefficients. For a determinant of positive size a the split in `Balls.divide` has residual B_a, no longer zero, so the same Cramer proof does not establish an exact weighted tariff. That is a literal new remaining source problem, not a justification for replacing variable positive-height coefficients by constants.

## Archive bridges

[Weighted transportation forests](https://github.com/eliottcassidy2000/math/commit/92d19808f6b332289c33127412b6c530745a7a26) keep a literal weighted basis instead of an unmarked count; [Erdős 151 private-pivot tariff](https://github.com/eliottcassidy2000/math/commit/6d6581481bad18c48d0c3048f0656f8e262c2dc3) isolates named independent pivots; [subexponential Type II denominator window](https://github.com/eliottcassidy2000/math/commit/9f91555ec5dac8bc0adc82bb631cf936ea6fa66a) separates size-zero from positive-height cost. These are structural analogies only. The [marked integral lattice atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) motivates preserving the common minor. Our prior [weighted GLn forest](https://github.com/eliottcassidy2000/each-problem/commit/5fc82911963c28f69710263dbd635bf88bfe45c6) similarly reads a layer-cake rank but in a different source module (Division), not a claim that Division and noise balls are equivalent.
