# A regulator-free primitive-recursive bank for Mordell–Weil cosets

**Theorem.** Let E: y²=x³+Ax+B be a nonsingular elliptic curve with integral A,B. Suppose P₁,…,Pᵣ are rational points spanning E(Q)⊗R (or just take a finite spanning list; r may then be its length). For m≥1, an explicit finite height box surjects onto E(Q)/mE(Q). The bound uses the equation and the listed point heights only, not the lattice index, regulator, minimal generator or an independent lower bound for the positive canonical height.

Write H₀=max(1,H(x(P₁)),…,H(x(Pᵣ))) where H is reduced rational height and x(O)=∞ of height one. Set
```
B0 = 1 + 8 (1 + |A| + |B| + A²)
C = 8! B0^7
K = (H0 C)^(m²r²+1)
L = (1+|A|+|B|) K³ .
```
Then the rational points whose x-height is ≤K, together with O, meet every class modulo m. They can be enumerated by testing x,y of height ≤L. The procedure, including calculation of the bound, is primitive recursive in the integer input.

## 1. Elementary explicit height comparison

The x-coordinate doubling morphism on P¹ is given by homogeneous quartics
```
F(X,Z) = X⁴ − 2AX²Z² − 8BXZ³ + A²Z⁴,
G(X,Z) = 4Z(X³+AXZ²+BZ³).
```
They have no common projective zero: at Z=0 the numerator is nonzero, and in the finite chart a common zero would be a repeated root of x³+Ax+B (at a root of the latter, F=(3x²+A)²). Therefore their degree-four Sylvester determinant R is nonzero. Multiplying the degree-seven monomial coordinate vectors for X⁷ and Z⁷ by the adjugate matrix gives integral cubic polynomial coefficients U,V with
```
R X⁷ = U₁ F + V₁ G,
R Z⁷ = U₂ F + V₂ G.
```
Every adjugate entry is a 7×7 determinant of entries bounded by B0; hence the sum of absolute coefficients of either pair (U_i,V_i) is at most 8·7! B0^7=C.

At a primitive input [a:b] of height H, the common divisor g of F(a,b),G(a,b) divides R, because it divides both Ra⁷ and Rb⁷ and gcd(a,b)=1. Choose the Bézout identity for the coordinate of size H; then
```
|R| H^7 ≤ C H³ max(|F(a,b)|,|G(a,b)|).
```
Dividing by g gives H(x(2P))≥H(x(P))^4/C. The triangle inequality on the original quartics gives the other inequality H(x(2P))≤C H(x(P))^4. This includes points doubling to O and O itself since the morphism is everywhere defined.

Put h_x=log H(x(P)) and use the canonical height normalization h_*(P)=lim_{n→∞}4^(-n)h_x(2^nP) (twice the normalization that places a factor 1/2 before the x-height). The classical Néron–Tate theorem says h_* is a positive definite quadratic form modulo torsion; see [Silverman, Arithmetic of Elliptic Curves, VIII.9](https://www.math.ens.psl.eu/~obenoist/refs/Silverman.pdf). The doubling inequalities telescope to
```
|h_*(P) − h_x(P)| ≤ (log C)/3.
```
Thus we need no lower bound on h_* of a non-torsion generator.

## 2. A bounded parallelotope hits all m-cosets

Represent the image of an arbitrary P in the real Mordell–Weil vector space by a linear combination Σα_i P_i. Subtract Σ m n_i P_i, taking nearest integers n_i to α_i/m. The resulting Q is congruent to P modulo mE(Q), and its real image is a combination with |α_i−mn_i|≤m/2. Any torsion component has height zero. By the triangle inequality for sqrt(h_*), then Cauchy–Schwarz,
```
h_*(Q) ≤ (m²/4) (Σ sqrt(h_*(P_i)))²
        ≤ (m²r²/4) (log H0 + log C/3).
```
It follows that h_x(Q)≤ log K. This is true even if the supplied spanning subgroup has enormous finite index; no basis or saturation is required. For r=0 it gives the torsion case directly.

For a reduced x=a/b with H(x)≤K, the numerator and denominator of y² are bounded by (1+|A|+|B|)K³; so a reduced rational y has height ≤L. Enumerate that finite box and test the elliptic equation exactly. Even if one has no criterion to choose a single representative from each class, the whole finite bank suffices.

## 3. Application to plane cubic rational solubility

For a smooth plane cubic C/Q with degree-three hyperplane line bundle H and Jacobian E, the canonical map C→E, P↦[3P-H], is defined over Q and over an algebraic closure has degree nine (translate a flex to the origin, then it becomes multiplication by 3). Given a coset-bank that surjects onto E(Q)/3E(Q), solve the finite algebraic fibers over each bank member. Such a finite fiber has at most nine points and exact rationality can be decided by polynomial elimination or by the explicit ternary-cubic 3-cover covariants. If a rational point P exists, the image class agrees with one bank member r, so [3P-H]-r=3Q for some Q∈E(Q). Translating P by -Q on the torsor gives a rational point above r. Conversely a rational point in a fiber is a rational point on C. Smooth plane cubics possess a plane model of the canonical 3-cover; see [Bhargava–Shankar, ternary cubic forms and the 3-Selmer group](https://annals.math.princeton.edu/wp-content/uploads/annals-v181-n2-p04-p.pdf).

For the affine chart, if rank is positive translate any found point up to three times by a supplied non-torsion rational point; four distinct points cannot all lie on the line at infinity. If rank is zero and an affine point exists, one must enumerate all rational torsor points, which is possible by the independent rank-zero flex/torsion or jet determinant compiler (the finite bank hits every class and one additionally translates by all rational torsion points).

All subsequent operation degrees are bounded for the plane cubic 3-cover. This reduces the positive-rank PR challenge to supplying a *spanning list* of rational Jacobian points at controlled height; there is no need to compute a Mordell–Weil basis, regulator, index, or complete saturation. It is conditional on knowing that the given points span, and does not compute that rank/spanning list for an arbitrary input. In particular it does not turn a local Selmer bank into a rational one or prove the user's uniform inverse-Laver height conjecture.

This extends Hadamard's finite 3-cover/jet compiler and is consistent with the four actual Hasse failures in the [mass-six no-infinity proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/dbe0e8abeab525018a3bcbd80d6b564657745807): local coverage is not the same as finding the rational Mordell–Weil image.
