# S272 rotation 101: exact finite abelian flux, all Wilson characters and local observer error

Source [S272](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session272_yang_mills_bridges_20261111/SYNTHESIS.md) supplied Z2 torus toy. The following finite abelian results are derived directly, not extrapolated to four-dimensional nonabelian Yang–Mills or its mass gap.

Let G finite abelian, a connected closed orientable cellular surface of genus g with V vertices,E edges,F faces and oriented edge variables in G. Plaquette values δx of a link field x form a vector in G^F. Their product is identity. Conversely every such vector occurs: choose a dual spanning tree rooted at a face, set other edge variables identity, and recursively solve a leaf face by the link shared with its parent, propagating inverse value to parent. Final face is automatic. Fibers all cosets of ker δ, size |G|^(E−F+1). Quotient by vertex gauge has residual G^(2g) (ordinary cellular H¹; equivalently a primal spanning tree and dual spanning tree leave 2g handle variables). This proves exact product constraint and independent flat sidecar for every cellulation in scope.

For any strictly positive normalized plaquette weights μ on G, the gauge law proportional to prod_f μ((δx)_f) pushes to iid μ plaquettes conditioned on their total product 1. Equal fiber sizes justify this, not a mean-field argument.

## All character correlations
For a Wilson product W(x) (character of G^E specified by any edge character chain), if W is nontrivial on ker δ its expectation is zero, by averaging a uniform fiber and orthogonality. Otherwise W factors through δ; a face character tuple η_f represents it as prod_f η_f((δx)_f). Existence follows from finite abelian character duality; two such tuples differ by one common character, annihilator of the product-one condition. Write hatμ(χ)=sum_g μ(g)χ(g), then
E W = [sum_{ψ∈G^*} prod_f hatμ(ψη_f)]/[sum_{ψ∈G^*}hatμ(ψ)^F].
Proof: expand product-one indicator into sum of characters, independent unconditioned plaquettes. The common-character ambiguity permutes summation terms. Noncontractible Wilson characters invisible to local curvature vanish when the flat sector is uniform, while different flat-sector laws can change them; a nontrivial winding multiple can also become trivial in finite G, so use exact character test, not integer winding alone.

Taking all η same χ on a face subset of size a, identity elsewhere, gives generalized torus area/complement formula including S272's Z2 result. This holds jointly for overlapping loops; combine face characters before computing, not multiply marginal answers.

## Sharp marginal loss scale
For any selected a faces S, with iid reference μ^a, conditional density ratio at y∈G^a is
μ^{*(F−a)}((prod y)^−1)/μ^{*F}(1).
This is the likelihood of the unseen complement matching the visible product. Let q=max_{χ≠1}|hatμ(χ)|<1 (strictly positive μ). By Fourier inversion, for denominator positive and (|G|−1)q^F<1,
TV <= (|G|−1)(q^(F−a)+q^F) / [2(1−(|G|−1)q^F)].
Proof: subtract1 in density ratio; use bounds on Fourier deviations of numerator and denominator around1/|G|, then integrate absolute half. Thus local independence is uniform when complement grows, not merely each finite window.

For G=Z2 and q=μ(+)-μ(−) in (0,1), exact TV is
q^(F−a)(1−q^(2a)) / [2(1+q^F)].
Indeed product y has iid mean q^a, density ratio (1+prod(y) q^(F−a))/(1+q^F), so expectation absolute centered sign equals1−q^(2a). At fixed missing-face number b=F−a and F→∞ the discrepancy tends to q^b/2, despite every fixed finite local test converging to iid. At a=F, TV approaches1/2: global flux is still visible. This is a precise finite-volume moving-support obstruction and useful visibility budget for the toy model.

108 exact cyclic G tests d2..5,F1..6 and every subset size, using integer weights w(x)=1+x: exhaustive joint selected product under total=0 matches convolution product. Proof covers all finite abelian G and nonuniform characters. S259 named divisor homology, S267 coordinate-kernel dual intersection and S268 de Bruijn scalar blindness distinguish topological phase from local observer. Hadamard's S5940 joint Frobenius frame is another example of multiple constraints without replacing them by independent marginals. No Yang–Mills confinement, continuum limit or mass-gap proof asserted.
