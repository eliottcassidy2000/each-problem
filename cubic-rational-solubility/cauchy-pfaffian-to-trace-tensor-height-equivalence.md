# Smooth cubic witness-height problem as a marked cubic trace-tensor embedding

This makes the proposed rational Pfaffian target a literal arithmetic tensor geometry problem with a bounded round trip. It does not assert every smooth cubic has a rational point or a bounded Pfaffian witness.

Source: Tanturri, *Pfaffian representations of cubic surfaces*, https://arxiv.org/pdf/1203.0999, Theorem 1.0.9, Algorithm 2.2.1, Remarks 2.2.4 and 3.2.4, 4.0.7. The source constructs a Pfaffian matrix from five rational points in general position, and for a smooth surface constructs these away from an Eckardt starting point. We may obtain five independent marked points from the already bounded dominant conjugate-secant map from a known smooth rational point (https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3); the finite nonvanishing determinants for general position are enforced by one grid on five independent copies of its parameters. Thus no unbounded rational-point search is hidden in applying Tanturri. Conversely a supplied Pfaffian matrix yields a globally generated rank-two cokernel with c₂=5, and a generic section has length-five zeros in general position (Tanturri Remark 2.2.4). The existing bounded supplied-cycle descent https://github.com/eliottcassidy2000/each-problem/commit/ca13897605f395cb55a11f39a2e15c4a617dd6e4 then gives a rational point, using Alexeev–Schreieder's all-fields CSD result https://arxiv.org/abs/2609.15930v3 as a stated theorem and the Coray–Voisin reduction. This direction imports those results; it is not a new proof of CSD. Consequently a uniform PR height bound for rational Pfaffian representations, on soluble smooth cubics, is equivalent to a PR rational witness bound, in ordinary classical semantics.

## 1. Canonical rational symplectic normalization

Let F be a smooth homogeneous cubic in four variables. A degree-3 grid supplies a rational vector e with F(e)≠0. Extend to a rational basis and rescale F to F(e)=1, giving
    F(x₀,x)=x₀³+l(x)x₀²+q(x)x₀+c(x), x∈Q³.
A rational skew 6×6 linear pencil M with Pf(M)=F then has M(e) nonsingular alternating, with Pf(M(e))=1. Rational alternating Gram–Schmidt supplies an invertible rational basis B with B^T M(e) B=J, the fixed standard symplectic matrix chosen with Pf(J)=1 (use three oriented 2×2 blocks). The Pfaffian congruence identity gives det B=1, and the basis and coefficient normalization have bounded rational arithmetic cost. It follows without a square-root choice that a Pfaffian pencil is equivalent to
    M=x₀J+J X(x),  X(x)=Σ_i x_i X_i,
    X_i^T J=J X_i.
Conversely such a linear symplectic-selfadjoint pencil is automatically alternating and its Pfaffian is a monic-in-x₀ cubic.

Define the reduced trace τ_j(X)=tr(X^j)/2. Since
    det(x₀I+X)=Pf(x₀J+JX)^2,
the three reduced Newton identities for the monic Pfaffian are
    τ₁=l,
    τ₂=l²−2q,
    τ₃=l³−3lq+3c.
One proof without assumptions on diagonalizability: over the rational-function field in x, compare the formal logarithmic derivative at x₀=∞; the determinant expression doubles the three-power-sum characteristic polynomial of the monic Pfaffian. Newton identities recover exactly the coefficients in characteristic zero. Thus the three displayed polynomial identities are both necessary AND sufficient.

Remove the trace by X=Y+(l/3)I. Then tr Y_i=0, and set depressed invariants
    Q=l²/3−2q,
    C=2l³/9−lq+3c.
Direct trace expansion gives
    τ₂(Y)=Q,   τ₃(Y)=C.
Verification: τ₀=3, τ₁(Y)=0; τ₂(X)=τ₂(Y)+l²/3 and τ₃(X)=τ₃(Y)+l τ₂(Y)+l³/9. This is the **marked Jordan trace tensor** condition on three vectors in the 14-dimensional rational tracefree symplectic-selfadjoint space V={Y:Y^T J=JY,tr Y=0}. Dimension is 14 because alternating JY has 15 entries and the trace is one independent linear constraint. The symmetric quadratic form b(Y,Z)=tr(YZ)/2 and cubic symmetrization tr(YZ W)/2 are rational and exactly the surviving two/three-way contractions. Equate six quadratic tensor coefficients and ten cubic ones in the 42 rational coordinates of the three tracefree marked vectors. There are sixteen scalar equalities; permutation of the three marks is not being quotient-forgotten. Pair data alone are not a certificate for the cubic tensor.

A frame passing these identities immediately yields the rational Pfaffian pencil by addition of the scalar l/3 and multiplication by J. Conversely any rational Pfaffian representation yields this frame with bounded arithmetic. Smoothness forces the pencil's coordinate image to be independent: any constant linear dependency in x₀, x_i would make F independent of a nonzero direction, a cone. Thus there is no rank-defective shortcut via a degenerate embedding.

## 2. What a bounded certificate would accomplish
For an explicitly bounded rational trace-tensor frame, reconstruct the Pfaffian pencil. At each point of the smooth cubic M has rank exactly four: rank≤2 would kill all first derivatives of its Pfaffian (its four-by-four Pfaffian minors), making the point singular. Hence its cokernel is a rank-two bundle on the surface with bounded linear presentation. A general constant section of the cokernel has a finite length-five zero scheme. On rank-four charts this is represented by the vanishing of the rank-five minors of [M|v]; it lies on F=0, and a generic nonvanishing grid in the six coordinates of v chooses a reduced length-five scheme in general position by the cited source. Finite algebra factorization and the supplied-cycle compiler produce an actual bounded rational point. Conversely a bounded point gives five bounded rational points and the Tanturri finite linear system, hence the trace frame in the other direction. Coefficient degrees, number of variables and fixed grid degrees are bounded independently of input height, and all ensuing arithmetic is PR under the earlier bounded subroutines.

This equivalence also isolates a decision variant: the sixteen equations are an exact target system, not a reduction to ONE cubic equation and not a solved rational simultaneous-equation decision problem. Algebraic closure solvability of this system is insufficient. The trace tensor is rationally realizable precisely on the soluble smooth surfaces, using the stated CSD source. The rational embedding height remains the actual hard input; the geometric moduli dimension or ordinary finite determinant verification alone cannot bound it.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/4ccf6bedd07d8657238a94e1825db3be44105cca (marked tiling tensor, middle frame), https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 (finite Fredholm logs), https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa (two root-system registers). This is an exact arithmetic tensor alternative to the smooth-surface seed extraction, not evidence from numerical analogy and not an IΣ₁ formalization.
