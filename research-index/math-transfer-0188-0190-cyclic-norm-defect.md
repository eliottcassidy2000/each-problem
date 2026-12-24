# Transfer 0188–0190: the norm defect classifies cyclic projection loss

| Manifest index | Source | Scope retained |
|---:|---|---|
| 188 | [S55 boundary-rank correction](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) | Cached chain dimensions are not an eigenspace Betti computation; the updated code uses both adjacent boundary ranks. |
| 189 | [S56 Satake comparison](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) | The reported 13-vertex ranking is among the enumerated circulant masks, not all tournaments. The example separates the NDR condition from maximum Hamilton count. |
| 190 | [S56b dihedral spectral comparison](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52) | Retain the finite spectral comparison and distinguish the proposed variational principle from it. The transfer below concerns boundary transport, not determination of Hamilton counts by spectra. |

## Exact cyclic norm-defect law

Let C be a nonnegative chain complex of free ℤ[G]-modules for G=C_m, with integral H₀(C)=ℤ, H₁(C)=H₂(C)=0, H₃(C)=ℤ and trivial action on H₃. Take trivial H₀ action (automatic for the connected path complexes in view). Let Q=C_G be its ordinary coinvariant chain complex. Write π:H₃(C)→H₃(Q) for projection and Tr:H₃(Q)→H₃(C) for the chain norm. Define d>0 by im Tr=dℤ. Equivalently d measures the subgroup represented by invariant cycles: on free modules the norm identifies coinvariant chains with invariant chains, including over ℤ.

Then:

1. d divides m, and H₂(Q)=0.
2. H₃(Q)≅ℤ⊕ℤ/d. Projection has **free-part index m/d**.
3. The map on H₃ with field coefficients vanishes exactly in prime characteristics p dividing m but not d. One cannot infer it merely from the free-part projection index.
4. In particular, an invariant primitive integral parent cycle is equivalent to d=1; then projection multiplies by m up to sign and vanishes at every prime divisor of m.

Proof. Resolve the trivial right module ℤ by the periodic cyclic resolution with copies of ℤ[G], differentials alternating z−1 and N=Σz^i. Form its tensor double complex with C. Taking resolution homology first gives Q because the terms of C are free. The other spectral sequence has second page H_i(G,H_j(C)). Total degree two is zero. In total degree three the only entries are (0,3)=ℤ and (3,0)=ℤ/m. The only possible differential into (0,3) starts at (4,0), which is zero for cyclic G; the other differentials are ruled out by H₁=H₂=0 and the first quadrant. The filtration is therefore the exact sequence

    0 → ℤ --π→ H₃(Q) → ℤ/m → 0.

This is the ordinary edge map: an integral cycle in column zero projects to its coinvariant cycle. The norm composed with projection acts by m on H₃(C). Let A=H₃(Q), let T be its torsion, and let ℓ be the free coordinate of π(1), signed positively. Then dℓ=m and ℓ|T|=m. Also T embeds in the cyclic cokernel because no nonzero multiple of π(1) is torsion. Thus T≅ℤ/d and ℓ=m/d. Over a field both degree-three homology groups are the integral ones tensored with that field, since the respective H₂ vanish. For p∤d the map is zero exactly when p|m. For p|d the target tensored with F_p has dimension two, and the cokernel has dimension one (it is obtained by tensoring the cyclic cokernel), so the image never vanishes.

### Every divisor is possible in a free chain complex

Let R=ℤ[C_m], let h≥1, take C₀=C₁=C₂=R and C₃=C₄=R², with differential matrices z−1, N, (z−1,0) and the two columns (0,z−1), (−N,h), in that order. The degree-three cycles have form (kN,r), and the primitive homology detector is h k+aug(r). Norm cycles have detector values h·aug(u)+m·aug(v), so d=gcd(h,m). The coinvariant last nonzero relation is (−m,h); its integer Smith gcd confirms the predicted torsion. For m=12,h=4, projection has free index 3 but does NOT vanish in characteristic 2. In characteristic 3 it does. This is an algebraic sharpness example, not an asserted tournament realization.

### Application to the anti-aligned boards

The [checked peer ledger](https://github.com/eliottcassidy2000/each-problem/commit/9a4720564731b8afce7166cbdc919f13c88f914c) observes index m at 5,7,9 and proves that the uniform cycle is primitive there. The law explains their equivalence, once the low-degree parent hypotheses hold. In the reported length-13 compressed model, detector 2k+aug(r) already gives norm reads 2 and 13 on the two single-orbit chains after taking their norms; their difference 13−6·2 gives a primitive norm cycle. This use at 13 assumes the reported signed group-ring model and the stated detector, not a new independent rank computation. For general m, what remains is the parent low-degree homology and one primitive norm test, rather than an unrelated coinvariant census. A deletion of a single vertex does not preserve G; the [raw-stack deletion test](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) remains a separate marked test.

Three archive lenses: [the TIC scan-direction comparison](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), where keeping the scan mark separates reversible parametrization from performance; [the single-core signature-gap proof](https://github.com/eliottcassidy2000/math/blob/963883784945a24595973244a5eb1e9d7c528909/05-knowledge/hypotheses/HYP-2198-single-core-signature-gap-complete.md), where attainable values depend on actual pair positions even after aggregation; and the [July anchored bounded-spread proposal](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4), where normalizing a common scale is separated from an additional exact residual test. The analogue here is keeping the norm index d before interpreting the projected free generator.
