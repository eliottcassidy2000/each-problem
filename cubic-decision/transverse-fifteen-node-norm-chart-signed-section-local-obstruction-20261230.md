# A smooth transverse fifteen-node norm chart whose signed plane section fails locally

2026-12-30. Extends the [native quadratic cofactor norm filter](https://github.com/eliottcassidy2000/each-problem/commit/befdf75ae557d887f9059ddb4341b983bed832ae), the [automatic contact chart](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544), and [Cauchy's signed determinant plane](https://github.com/eliottcassidy2000/each-problem/commit/3d78e3ccbc90ad65969f82eec303c64f97349733). The arithmetic obstruction here is a cubic norm condition, logically separate from the quadratic Hilbert-symbol six-cycle filter.

## The necessary norm condition

Use Cauchy's normalization M=Uᵀ O(q)U with O opposite entries a_i q_i and κ²N(a) (det U)²=4. The signed plane graph obeys
    2κ N(z)−κ³ N(a) N(b(z))=0.
When the cubic coordinate algebra K is a field, any nonzero graph point requires
    N(b(z)/z)=(det U)²/2.
In the quotient E*/N(K*) every class has exponent dividing 3, because the norm of any scalar is its cube. Consequently the target is a norm iff 2 det U is a norm (their product is (det U)³). Equivalently 2κ is a norm using the normalization and N(a). At an unramified inert local prime this gives a concrete valuation obstruction. It is necessary only; norm solubility by itself does not supply a z with the required linear-map ratio b(z)/z.

## Fully explicit example

Take E=Q and the cyclic cubic K=Q(θ) with θ=ζ7+ζ7⁻¹, minimal polynomial θ³+θ²−2θ−1. Its discriminant is 49 and reduction mod 2 is irreducible, so K⊗Q₂ is unramified cubic. Use conjugate x,z coordinates, a_i=1 and
    U=[[4,3,3],[3,4,3],[3,3,4]], det U=10, κ=1/5.
This matrix is equivariant (commutes with all simultaneous permutations), totally nonsingular, and satisfies κ²(det U)²=4. Set X_i=z_i² and
    q_i = (−7 X_i +4 X_j+4 X_k)/33,
    B_i = (−7 X_i +37 X_j+37 X_k)/33,
    g_i=B_i+2 z_j z_k,
    c=(Σ_i z_i B_i+2z1z2z3)/5.
All equations descend to Q by conjugate permutations; F=N(x)+Tr(xq)+c is the norm-trace cubic. Multiplying Uᵀ Off(q)U given q produces diagonal 2X_i and opposite entries B_i. Thus the determinant identity gives D=c²+4N(q)=κ² g1 g2 g3.

Each q_i is smooth; g_i is smooth since its own coefficient −7/33 and opposite block determinant (37/33)²−1 are nonzero. The three pair intersections are transverse and disjoint, geometrically:
- For g1=g2 the two intersection carrier lines are z1=z2 and z3=−2(z1+z2)/3. On the first, multiplying g1 by 33 gives 30u²+66uv+37v² with discriminant −84; on the second it gives (85u²−100uv+85v²)/9 with discriminant numerator −18900. Their shared line-line point does not lie on g1 (value 70u²/9 in the first form), so four reduced distinct intersections. Permutations give this for each pair.
- A triple crossing with all distinct coordinates would require the three independent linear side relations and hence equal coordinates. All equal coordinates give nonzero common g. Exactly two equal coordinates lead to the third equal to −5/2 times their value, which gives nonzero g (385u²/4 in the first form). Thus no triple crossing.

By the [automatic rank-one contact identity](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544), any crossing on q_i=0 would have squared coordinate ratios those of the ith row u_i of U. But q_i(u_i)=−40/33 ≠0. Hence all twelve conic crossings are invertible. The norm-trace local singularity equations now give one ordinary outside node per transverse crossing, and the three marked norm-plane axes are ordinary because q_i smooth. There are no other singularities: outside nodes project to singular D and every crossing is invertible. Thus this is an actual geometric ordinary fifteen-node cubic with the full nine-contact and transverse-conic geometry (not merely a random plane section).

Nevertheless its signed plane has **no Q₂-point**: its required norm is 50, whose valuation 1 cannot be a norm from the unramified cubic K⊗Q₂. This does not obstruct the parent locally. Indeed set z=1∈K₂ under its three embeddings. Then q_i=1/33, c=89/55; modulo 2 the equation on x is N(x)+Tr(x)+1=0 in F₈. Any nonzero trace-zero x solves it (norm to F₂ is 1), and x≠1 since Tr(1)=1. Its derivative is the nonzero functional h↦Tr((x⁻¹+1)h) by the nondegenerate finite-field trace pairing. Hensel along a coordinate gives a Q₂-point of the original norm-trace chart.

The extra graph condition has thus failed at a place where the parent has an actual smooth local point. The example has a Q-invariant marked triple and does NOT realize the genuinely transitive original fifteen-node Singer/Petersen action over Q; no counterexample to the scoped physical field-selection theorem is claimed. Any positive argument using that action must enforce the native cubic norm condition or abandon the signed graph, not infer automatic local solubility from the nine contacts, twelve invertible crossings, or full-spark frame alone.
