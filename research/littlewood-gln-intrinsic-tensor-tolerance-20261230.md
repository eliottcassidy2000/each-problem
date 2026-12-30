# GLn source transfer: intrinsic tensor tolerance from the exact-span lattice

Pinned source [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This is a local finite theorem and source reading, not an independent kernel replay or a proof of RH/other headline conjectures.

## Literal source coverage

Read the complete short [Defs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Defs.lean) (Near, nearSpan, Rounds, crossing, IsSquare, IsThin, CrossingBuilt), and all of [ApproximateSpans.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/ApproximateSpans.lean). Relevant exact lemmas: nearSpan_eq_small uses floor coefficients and |F|m; nearSpan_tensor concludes tolerance ε|G|m'+ε'|F|m+3εε'; nearSpan_map uses integer row L1 operator bound. Source reverse rounding uses dyadic factor 3; [Lagrange's audited geometric treatment](https://github.com/eliottcassidy2000/each-problem/commit/b1ee707ffb0fa4d6bc110a228d07c82de3851492) already improves it to 2, and forward rounding to quotient dimension/2. We do not duplicate that result.

Read actual [Compression/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Main.lean), [Compression/Diagonal.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Diagonal.lean), [Trees/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Main.lean), [Cut/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Cut/Main.lean), and [Drawing/Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Drawing/Main.lean), including theorem bodies. The tree compiler's exists_digits_few telescopes integer approximants with cost 3s; cut uses a bijection of named lifts and their product count; drawing uses private fresh edge names per tag and exact contraction sums; compression iterates size reduction with explicit per-round agreement. The diagonal assembly uses pack/sort/machine claims and two rounds of agreement within 1/5, then forces an integer strictly between −1 and 0. None of those imported machinery claims is independently discharged by the tensor theorem below.

## Intrinsic tensor theorem

For finite coordinates, let W=span_R F for a finite family of integer arrays. Endow W with the induced sup norm. Its exact lattice L=W∩Z^M is full in W because W is rational. Define ρ(W) as the covering radius of L in W, and λ(W) as the least radius such that lattice vectors of norm at most λ(W) generate L integrally. Both are finite, with ρ=λ=0 for W=0.

Let W_i be t such subspaces, errors ε_i≥0, and H the family of all tensor products of one specified integer generator from each F_i. For every field K and every T_i in the source's nearSpan_K(ε_i,F_i),
T_1⊗...⊗T_t lies in nearSpan_K(E,H), where
`E = max over nonempty S⊂[t] of [prod_(i∉S) λ(W_i)] [prod_(i∈S)(ρ(W_i)+ε_i) − prod_(i∈S) ρ(W_i)]`.
When t=2 this is the concrete bound
`E=max(λ(W_1) ε_2, λ(W_2) ε_1, ρ(W_1) ε_2+ρ(W_2) ε_1+ε_1ε_2)`.

## Proof

The source nearSpan is generated over K by integer Z within distance ε of W in real sup norm. Choose a closest real representative u∈W (finite-dimensional norm minimum), and choose a lattice point l∈L closest to u. Decompose Z=l+Y, with integer Y and approximation u−l of norm ≤ρ(W), error still ≤ε. Express l as an integer combination of lattice generators of norm ≤λ(W). Thus nearSpan is generated over every field by two classes of actual integer vectors: exact lattice generators of norm ≤λ(W), and residuals Y with a designated approximation in W of norm ≤ρ(W). No denominators are introduced in the target field.

Expand the tensor by multilinearity on these generators. For a tensor of exact generators and residuals, approximate each residual by its real marked representative in W_i and retain every exact factor. The resulting real tensor lies in the span of H. The original tensor is integral and its entrywise error is bounded by the product of exact bounds times the sum over nonempty subsets of residual error factors and representative bounds. Expanding that sum gives precisely the displayed product difference. Thus the integer tensor is a near generator at tolerance E, and multilinearity over arbitrary K proves the result. The all-exact case has error zero.

For a completely explicit source-level estimate, choose an independent subset B_i⊂F_i spanning W_i. Let M_i=max_{b∈B_i}||b||∞ and
R_i=(1/2) max_j Σ_{b∈B_i}|b_j|.
Nearest-integer coefficient rounding shows ρ(W_i)≤R_i. Every lattice point of W_i can be reduced modulo integer combinations of B_i to a lattice residual of norm ≤R_i. Thus λ(W_i)≤max(M_i,R_i) (the basis vectors plus these residuals generate L integrally). Substituting these bounds gives a rank-sensitive estimate using only the actual independent generators and their coordinate sums. In particular the two-factor cross term is εε', not 3εε', and the old full-family cardinal factor is replaced by at most half an independent coordinate sum plus exact mixed terms.

## Why mixed terms cannot be dropped

If W_1=0, ε_1=1, and W_2=R on one coordinate generated by 1 with ε_2=0, the tensor of the integer units is nonzero. H is empty (the first generator family is empty), so tolerance below 1 cannot contain it. Yet ρ(W_2)=1/2. An incorrect centered-radius-only formula would return 1/2; our exact mixed term λ(W_2)ε_1=1 is necessary. Likewise W_1=W_2=0, ε_1=ε_2=1 shows the product-error coefficient one is sharp. These simple controls expose precisely the information lost when exact lattice components and rounded residuals are merged.

The theorem is source-local and can be used as an alternative quantitative lemma if independently formalized. It does not replace the whole diagonal proof, prove the crossing lower bound, verify Lean, or retroactively certify the external comparator. It relates the signed Ferrers register, the integer tensor rank obstruction and the 24→20 compression discussion: exact saturated lattice directions and rounded residue directions require separate budgets. Links: [integral Smith lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [first residual binomial lock](https://github.com/eliottcassidy2000/each-problem/commit/3d8a8f56794829ed0ea2dbeec06872b31475da85), [rank-one arithmetic source intake](https://github.com/eliottcassidy2000/each-problem/commit/5055b7fe104c9b7f9bebdd58a1b37cf78ab58ab0).
