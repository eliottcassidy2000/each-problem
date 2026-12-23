# Cubic feedback: complete real-gain stability and exact finite-place contraction clocks

Archive S128 [triadic Pisot feedback](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session128_triadic_pisot_feedback_20261031/README.md) classifies integral gains 0,1/2,56/103 for the Tribonacci companion. It distinguishes algebraic resolvent existence, series convergence, temporal stability, and nonunit finite-place scaling. Here are exact stability intervals for *every real gain* and a named finite-place norm law for all integral gains (not just the order discriminant).

Let β be the real Tribonacci root, z,bar z the nonreal roots. The matrix C is multiplication by β, and C_γ=(I−γC)^(-1)C is defined for real γ≠1/β. Its eigenvalues are λ(w)=1/(1/w−γ) for w=β,z,bar z, with the same fixed eigenvectors as C.

## Exact complex-mode universal contraction

The conjugates obey |z|²=1/β, Re z=(1−β)/2. Hence

    Re(1/z)=β(1−β)/2,
    Im(1/z)^2=β−β²(β−1)²/4
              =(−β²+4β+1)/4
              =1+(β−1)(3−β)/4 >1.

In the simplification use β²(β−1)=β+1. It follows that for EVERY real gain,

    |λ(z)| = 1/sqrt[(γ−β(1−β)/2)²+Im(1/z)²]
             ≤ 2/sqrt(−β²+4β+1) <1.

Equality in this sharp global contraction bound occurs at exactly γ=β(1−β)/2, a negative real gain. The internal two-dimensional plane never loses contraction even when the principal resolvent has its real pole. This is stronger than checking the three integral gains separately.

## Full temporal stability classification

The real mode satisfies |λ(β)|<1 iff |1/β−γ|>1. Thus:

* γ<1/β−1 or γ>1/β+1: every real initial vector decays to zero.
* γ=1/β±1: the principal mode is respectively +1 or −1; all trajectories bounded, and its sign determines convergence versus a possible two-cycle limit.
* 1/β−1<γ<1/β+1, excluding γ=1/β: the principal mode strictly expands in magnitude. Precisely the fixed complex-conjugate plane of initial vectors decays; all vectors with nonzero principal component diverge in magnitude (sign alternating on the upper side of the pole).
* γ=1/β: the original linear implicit resolvent is singular; no blanket update is claimed.

These are ordinary spectral statements with all three distinct eigenvalues, so no Jordan instability is hidden. In particular all three integral gains 0,1/2,56/103 lie in the expanding band. No nonzero rational coefficient vector can lie in the contracting plane: its principal coordinate evaluates a nonzero polynomial of degree<3 at β, which is nonzero by irreducibility. Thus every nonzero rational initial state diverges in each of the three integral updates. This does not contradict the contracting conjugate embeddings used for graph-directed self-affine attractors.

## Exact named integral and p-adic contraction (all degrees)

For any multinacci degree k in which an integral resolvent gain γ=a/b (reduced, b>0) satisfies F_k(b,a)=±1, the archived gate gives the actual integer matrix U=bI−aC in GL_k(Z). Companion C itself is unimodular because its defining polynomial has constant term−1. Therefore

    C_γ=b C U^(-1)=b V, V∈GL_k(Z),
    C_γ^t Z^k=b^t Z^k              (integer t≥0).

The two lattice indices in S128 concern different objects (image versus generated order); this formula goes further than the absolute image index b^(kt): every power's image Smith factors are all b^t and the image is exactly the coordinatewise lattice b^t Z^k. No arbitrary choice of integral basis is needed.

At any prime ℓ, GL_k(Z_ℓ) is an isometry for the coefficient sup norm, because both the matrix and its inverse have integral entries. Hence

    ||C_γ^t x||_ℓ = ℓ^(−t v_ℓ(b)) ||x||_ℓ

for every x∈Q_ℓ^k. In particular at ℓ|b contraction is exact and isotropic at every iteration, including over the possibly ramified field factor; at every other ℓ it is an isometry. The smallest integer denominator of the inverse image operator C_γ^(−t) is b^t, since a unimodular matrix has a primitive entry bank. This is a sharp uniform recovery precision, not merely a product determinant.

For the two nonzero cubic gains the marked local clocks are respectively 2^(−t) and 103^(−t). Their k-dimensional Haar scaling is b^(−kt), exactly the finite-place factor necessary in the archived nonunit Pisot area equation. This identifies a dynamic reason for the finite-place factor; it does not prove disjointness or a tiling.

Three archive roots: S127 sparse unit denominator gate distinguishes the algebraic locus from approximate values, S77 factorial filtered observer's integral precision is genuinely a lattice statement, S125 rooted forest Green ports separate actual coefficient geometry from determinants. The marked coefficient contraction here is not a claim of a new absolute-shtuka construction or a convergence theorem for the separate nonlinear Amanda sign loop.
