# Collatz comparison triple: uniform weighted Fourier decay and a growing modulus of independent count bits

Combine the [weighted two-branch recursion](https://github.com/eliottcassidy2000/math/commit/184f86e03a5820437e6e3b7ee74a87e1b36c1200) with the [primitive parity Fourier fourth-energy dissipation](https://github.com/eliottcassidy2000/each-problem/commit/6ad481676ba03e5ab34f994cb996af77748de3fe). The latter closes only the parity statistic; its proof is homogeneous and extends uniformly to all complex unit count weights. This yields new multi-bit independence for the actual count residues, without proving TV on the entire count vector.

Let X,Y be uniform independent modulo 2^l, Z=X+Y, and write J_l for shortcut odd counts. For every common integer modulus M with M=o(l^(1/6)), the joint distribution of (J_l(X),J_l(Y),J_l(Z)) mod M tends in total variation to the uniform law on (Z/M)^3. In particular, the first k low binary count bits become jointly independent and uniform whenever k≤(1/6−ε)log₂ l for fixed ε>0. The full parity paths are nevertheless maximally far from independent at length l (TV=1−2^−l). This is an actual finite comparison experiment, not independent positive integer orbits.

## Uniform weighted primitive bound

Set f_l^u(x)=u^{J_l(x)} for |u|=1, with Fourier F_l^u(k) normalized by 2^l. For d=2^l and r=3^(-1) mod d, the known recursion is
    F_l^u(k) = [F_(l−1)^u(k)+u e_d(rk) F_(l−1)^u(rk)]/2.
The two siblings k,k+d/2 are sum/difference; |u|=1 makes the exact fourth-energy calculation independent of the new phase. Primitive k correspond to odd k at both levels. Their Parseval mass is conserved under the sibling recurrence and equals A(u)^2, A(u)=|1−u|/2, by the length-one primitive coefficient. If A=0 all primitive coefficients vanish. Otherwise divide *only the primitive array* by A. It has total squared mass one and exactly the normalized dissipation and exponentially long permutation cycles of the [parity proof](https://github.com/eliottcassidy2000/each-problem/commit/6ad481676ba03e5ab34f994cb996af77748de3fe), with u and the frequency phase absorbed into b. All constants there depend only on mass, cycle length and unit magnitude, not on its phase. Consequently, uniformly in u,
    max_(k odd) |F_l^u(k)| ≤ C l^(−1/4) A(u),
    Σ_(k odd) |F_l^u(k)|² = A(u)^2.
This is the important weighted extension: it requires no assumption that the complete f_l^u has primitive support when u≠−1.

## Exact characteristic recurrence and uniform cancellation

For |u|=|v|=|w|=1 define G_l=E u^{J_l(X)} v^{J_l(Y)} w^{J_l(Z)}. Fourier expansion of the additive relation gives Σ_k F_l^u(k) F_l^v(k) F_l^w(−k). The even frequencies are precisely the previous count law multiplied by R=(1+u)(1+v)(1+w)/8, as one sees by averaging the most significant bit in each single row (a toggle of 2^(l−1) exchanges that row's last parity). Hence 
    G_l=R G_(l−1)+D_l, 
    D_l=Σ_(k odd) F_l^u(k)F_l^v(k)F_l^w(−k).
The independent-binomial characteristic function is R^l. By the primitive max and Cauchy–Schwarz,
    |D_l|≤ C l^(−1/4) A(u)A(v)A(w).

Let ρ=|R| and a=A(u), b=A(v), c=A(w). We have ρ=sqrt((1−a²)(1−b²)(1−c²)), so each a²,b²,c²≤2(1−ρ), and abc≤[2(1−ρ)]^(3/2). For ρ=1 there is no error. Otherwise iterate the exact recursion from G_0=1 and split at j=l/2:
    |G_l−R^l|≤ C abc Σ_(j=1)^l ρ^(l−j) j^(−1/4).
For j≥l/2 this is ≤C l^(−1/4) abc/(1−ρ)≤C' l^(−1/4). For j<l/2 it is ≤C abc ρ^(l/2−1)/(1−ρ), bounded by C' l^(−1/2) for large l using √(1−ρ) ρ^floor(l/2)≤C/√l (the one integer boundary may be put into the late part). We conclude the **uniform all-unit-torus characteristic error** O(l^−1/4). The constants do not grow with a root-of-unity order.

## Growing modulus TV

Apply the previous bound at the M³ unit-root triples, Fourier dual to the mod-M count vector. At every nonconstant triple, the independent-binomial Fourier factor |R|^l is at most exp(−c₀l/M²): at least one factor is |cos(π j/M)| with j nonzero, bounded by exp(−c₀/M²). Thus each nonzero Fourier coefficient differs from the uniform law by at most C l^−1/4 + exp(−c₀l/M²). Parseval and Cauchy–Schwarz on (Z/M)^3 show
    TV ≤ (1/2) M^(3/2) [C l^(−1/4)+exp(−c₀l/M²)].
For M=o(l^(1/6)) this tends to zero, and choosing M=2^floor((1/6−ε)log₂ l) gives the stated number of independent count bits. This fully resolves fixed moduli and gives a growing binary register. It does not prove a sharp exponent 1/6 or TV for the whole (unreduced) count vector, which has scale sqrt(l) in each coordinate. A sharper phase-dissipation bound or a local limit theorem is still needed there.

The source's Brownian rectangle CLT addresses complementary large-scale tests; the new residue result controls a discrete part it could not resolve. The exact rank-deficient carry law in [our two-step audit](https://github.com/eliottcassidy2000/each-problem/commit/5a748d420d727511c9ce428fb6913e6bf44f6566) explains why generic conditional moment replacement is inadequate. Here the actual frequency permutation supplies the missing dissipation.
