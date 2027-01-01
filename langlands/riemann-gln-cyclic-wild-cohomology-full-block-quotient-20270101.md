# A cyclic wild cohomology detector: exact full-block quotient and all-degree alias

## Pinned source pass (read, not Lean replay)

Read [Challenge.lean L30151–30750](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L30151-L30750), continuing the prior L29551–30150 pass [427abfa5](https://github.com/eliottcassidy2000/each-problem/commit/427abfa5df4be77da340f3755fd949080b959597).
- L30157–30194: homogeneous cochains, cocycles, coboundaries, cohomology characteristic polynomial, Artin Euler factors. The transport is literally `f(conjNormal e ∘ x) ᵥ* η e`; the three Euler polynomials are combined as Q₁/(Q₀Q₂). The actual source coefficient fields are finite-dimensional extensions of Q_l (characteristic zero).
- L30200–30414: surface presentation, fill, configuration group, cusp inertia, admissible outer classes, tripod maps, Drinfeld pair relations and Ihara markings. The definition of admissibility uses all finite added cusp counts, not a single finite quotient.
- L30425–30490: GroupTheory, GaloisTheory, LGroupTheorem, IharaIsomorphism. These are Prop interfaces (including section splitting, Belyi kernel, and an actual continuous isomorphism); reading the declarations does not discharge them.
- L30511–30738: pro-p surface universal property, arc differential and frame, marked curves and families, finite level regularity, norm and height, outer actions, Decomposition and SpectralDecomposition. In particular finiteHeight_iff and bounded_iff are *fields* of Decomposition, not consequences of spelling out the norm. No Lean kernel check or independent validation of the geometric propositions was performed. Next comparator line 30751.

## Elementary finite cyclic model

Let C_m=<g>, m=p^r, r≥1, and let V be finite dimensional over a field k of characteristic p. Use row-vector right actions A=η(g), B=η(e), with B A B^{-1}=A^a for a unit a modulo m represented by 1≤a<m. Write U=A-I, so U^m=0, and N=I+A+⋯+A^{m-1}=U^{m-1}. (For m invertible in k the homogeneous averaging contraction on the finite cyclic group makes all positive cohomology vanish instead.)

The ordinary periodic free resolution of the trivial module over k[C_m] alternates multiplication by g-1 and the norm N. It is exact because k[C_m]=k[t]/t^m, t=g-1; the kernels of multiplication by t and t^{m-1} are the images of the other maps. Applying Hom gives
    H⁰=ker U, H^{2j+1}=ker N / VU, H^{2j+2}=ker U / VN   (j≥0).

The map on the periodic resolution induced by g↦g^a has semilinear coefficients r_{2j}=a^j and r_{2j+1}=a^j (1+g+⋯+g^{a-1}). Indeed (g−1)S_a=g^a−1, φ(N)=N and N S_a=aN, so the differentials commute; degree zero lifts identity on the augmentation. By the comparison of free resolutions this computes the automorphism pullback on the homogeneous cohomology. Compose with B on values, precisely the row transport convention of the source. As A acts trivially on the displayed quotients, the action on every even degree 2j is a^j B and on odd degree 2j+1 is a^{j+1}B (also H⁰ at j=0).

This is a finite characteristic-p analogue, **not** an identification of the source's p-adic representation with its reduction or its hyperbolic curve Δ with a cyclic group.

## Mark the literal Jordan lengths

Let F_l=(ker U^l+VU)/VU, with F_0=0. Put W_l=F_l/F_{l-1}, P_l(T)=det(1−T B|W_l). The normalizing relation preserves all these spaces. W_l is the multiplicity space of Jordan blocks of exact length l, with the actual marked B action, not merely the number of blocks.

On the socle use G_l=ker U ∩ VU^{l−1}, G_{m+1}=0. The map
    W_l → G_l/G_{l+1}, [v] ↦ [v U^{l−1}]
is well defined and bijective: on a Jordan basis it is the head-to-socle map exactly on blocks of length l; shorter blocks vanish and longer blocks are ignored. With b=a^{-1} mod m,
    (v U^{l−1})B = (v B)(A^b−I)^{l−1},
and (A^b−I)=bU+O(U²). Hence the induced socle B is b^{l−1} times its head action. Products of determinants over invariant filtrations are valid even for nonsplit B.

Write Q_i=det(1−T e|H^i). With scalars interpreted in k, the exact formula is
    Q_0(T)=∏_{l=1}^m P_l(a^{1−l}T),
    Q_{2j+1}(T)=∏_{l<m} P_l(a^{j+1}T)     (j≥0),
    Q_{2j}(T)=∏_{l<m} P_l(a^{j+1−l}T)     (j≥1).
The norm kills precisely the heads and socles of full length m in positive degrees. In particular
    P_m(T) = Q_0(T) / Q_2(T/a).
This is a literal polynomial division, with no eigenvalue separation or numerical trace division. Indeed Q₂(T/a) contains every nonfull factor of Q₀, and a^{1−m}=1 since m=p^r. The degree of this quotient gives the number of free k[C_m] summands; its full polynomial gives their B-head characteristic polynomial. This complements Heraclitus's marked Weil–Deligne graded determinant quotient in the Slack discussion: here two cohomological reads isolate the maximal wild blocks, not all lengths.

## Sharp loss: even every cohomological degree can alias

Take m=p² and two modules of dimension 2p:
    V = k[t]/t ⊕ k[t]/t^(2p−1),
    V' = k[t]/t^p ⊕ k[t]/t^p.
Use g=1+t and for each unit a modulo m use B_a f(t)=f((1+t)^{a^{-1}}−1), compatible across the unit group and satisfying B_a A B_a^{-1}=A^a in the row convention. On every head B_a=1. All four lengths are <m and are congruent to 1 mod (p−1) (for p=2 this is automatic). Consequently Q₀=(1−T)², Q_{2j+1}=(1−a^{j+1}T)², and Q_{2j}=(1−a^j T)² for *every* degree and every a. Even the whole action on H^i is the same direct sum of the two specified scalar characters. Yet the original modules are nonisomorphic: maximal U-nilpotence indices 2p−1 vs p (including p=2: lengths 1,3 vs 2,2). Thus all the cohomology polynomials and even the collection of automorphism actions alone cannot identify the cyclic coefficient module. The marked rank ladder rank U^i resolves the length multiplicities by second differences; no number of additional unmarked cohomological degrees can replace it.

## Exact replay

Checked 68,672 finite modular identities, 2,800 individual (p,m,a,l) cases and 1,120 pair-degree collision comparisons. For p∈{2,3,5,7,11}, m∈{p,p²} at most 49, precompute X_i=(1+t)^i modulo t^m. For all units a choose b with ab≡1 mod m, set u=X_b−1 and compute u^i, truncate to every length l≤m. Verify on each monomial t^i that B(t^i(1+t))=u^i(1+t)^b, Σ X_i=t^(m−1), B(t^(l−1))=b^(l−1)t^(l−1), and H¹ head of B(S_a)=a for l<m. Independently sum the literal cyclic carry Σ_{i=0}^{m−1} floor(((ai mod m)+a)/m)=a, consistent with the H² pullback. Compare the degree 0–15 eigenvalue multisets for the two length pairs across every unit when m=p². All arithmetic integer modulo p, no floating rank check. This replay tests individual blocks and the collision, while the filtration proof handles mixed multiplicity spaces.

Three archive lenses (actual commit diffs read):
1. [Jordan length quantiles](https://github.com/eliottcassidy2000/math/commit/8fc03a2c2c362224728106e0f91a68acb6705b23): rank differences retain all block lengths, unlike the periodic cohomology read.
2. [Two-axis Bockstein obstruction](https://github.com/eliottcassidy2000/math/commit/e76f8690150043cf70812fd12956c71a69a2c35a): cyclic periodicity is not a multiway cohomology model; for C_p² even the trivial-module dimensions grow.
3. [Actual free-rotation tournament norm defect](https://github.com/eliottcassidy2000/math/commit/f68c309fa20c9e918b957c80336adc6b568d0ea4): norm image needs a marked integral class, not just homology dimensions. In the cyclic modular model the norm is exactly the top nilpotent power.

Open next question: for a noncyclic p-group, can a bank of cyclic restriction quotients detect all projective summands, or must one keep whole coherent multiway restriction maps? No inference about the global Ihara isomorphism, BSD, or Collatz follows from this finite model.
