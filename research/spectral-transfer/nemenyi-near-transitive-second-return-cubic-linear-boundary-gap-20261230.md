# One versus two near-transitive returns: cubic and linear spectral boundary gaps

2026-12-30. Extend the exact single-return polynomial and radial budget in [Hardy's proof](https://github.com/eliottcassidy2000/each-problem/commit/c2a381985717b890fbab323ddfb67d51b18c9d82). All eigenvalues refer to literal 0/1 tournament adjacency, not skew adjacency or a formal transfer matrix.

## 1. Single return: six residue classes and an n^-3 first positive gap

Let T_n be the increasing tournament with n→1 reversed, m=n−2, and z=1+1/λ. The equation is z^m=F(z)=1+(z−1)^−2. All |z|≥1 by A+A^t=J−I; λ=0 never occurs. Put z0=exp(iπ/3), ζ=z0−1, so ζ³=1 and F(z0)=z0. For the other contact use conjugation.

Let w=log(z/z0) in a fixed local disk. Direct differentiation gives, with D=z d/dz,
    D log F(z0)=−2,
    D² log F(z0)=−3−3i√3.
For each integer j and bounded mismatch Δ=2πj−(m−1)π/3, the root equation on this branch is
    n w = iΔ + (−3−3i√3)w²/2 + O(w³).
For every fixed bound on |Δ| and all large n it has a unique solution near iΔ/n: the analytic fixed-point map has derivative O(n^-2) in a disk of radius O(n^-3) around iΔ/n, and maps that disk into itself with a sufficiently large constant. Consequently
    w = iΔ/n + (3+3i√3)Δ²/(2n³) + O(n^-4).
The actual physical gap is
    Re λ+1/2 = (|z|²−1)/(2|z−1|²)
             = 3Δ²/(2n³)+O(n^-4).
When Δ=0 the root is exactly z0. The nearest strictly positive gap over the entire physical spectrum is
    min_{Re λ>−1/2}(Re λ+1/2) = (π²/6) h_n² n^-3 + O(n^-4),
where h_n = min{|6j−(n−3)| : j integer, 6j≠n−3}. Thus h_n for n mod 6 = 0,1,2,3,4,5 is 3,2,1,6,1,2 respectively. The gap when n≡3 mod6 jumps to 6π²/n³ because we exclude the two exactly-boundary modes.

Global minimality: Hardy's product bound gives |z|≤2. Any competitor with gap O(n^-3) must satisfy r=log|z|=O(n^-3) by the displayed gap identity and |z−1|≤3. Hence |F(z)|=exp(mr)=1+O(n^-2). Compactness forces z to one of the two sixth-root contacts, since the pole at 1 is excluded and the unit-circle equality |F|=1 occurs only there. Locally write z=z0 exp(r+iδ). On the unit circle λ=−1/2+iy, y=−cot(θ/2)/2, and |F|²=1+(y²−3/4)². Therefore log|F(z0 exp(iδ))|=3δ²/2+O(δ³). The derivative in the radial direction is bounded locally, so mr=3δ²/2+O(δ³+r), forcing δ=O(1/n). The branch mismatch Δ is then bounded. All such roots are covered by the local expansion and uniqueness; the smallest nonzero |Δ| gives precisely the six-class formula. No approximate numerical root census is used.

## 2. The same radial budget survives a second return, but no sixth-root boundary survives

For n≥4 reverse both n→1 and n→2, all other arcs increasing. Write U for the strictly upper triangular (n−1)-square block, b=(0,0,1,...,1)^t, c=e1+e2. Schur complement gives det(λI−A)=λ^(n−1)(λ−c^t(λI−U)^−1 b). The upper triangular inverse has diagonal λ^-1, and entry λ^-2 z^(j−i−1) for i<j. Summation of the geometric series gives
    p(λ)=λ^(n−2)[λ²+1+z−(z+1)z^(n−3)].
The constant is −1, so all physical eigenvalues are nonzero. The exact monic z-polynomial is
    z^(n−3)(z+1)(z−1)^2 − (z+1)(z−1)^2 − 1.
Its constant is −2, and positivity of Re λ+1/2 still holds. Hence the very same radial budget Π|z_i|=2 holds at every order.

But now z^(n−3)=F2(z)=[1+(z+1)(z−1)^2]/[(z+1)(z−1)^2]. The values z=±1 cannot be roots. On the unit circle, λ=−1/2+iy; F2=(λ³+2λ+1)/(2λ+1). For t=y², exact subtraction gives
    |λ³+2λ+1|²−|2λ+1|²
      = t³−13t²/4+51t/16+1/64
      = t(t−13/8)² + 35t/64 + 1/64 > 0.
Thus all eigenvalues are strictly to the right of Re λ=−1/2, for every n≥4. The two poles and their neighborhoods do not repair the equality.

More precisely define
    c2 = min_{|z|=1,z≠±1} log|F2(z)| / |z−1|².
It is positive and attained in the interior of the punctured circle (the expression tends to +∞ at both poles). Then
    min_λ(Re λ+1/2) = (c2+o(1))/n.
Proof of upper bound: at any minimizer z*=exp(iθ*), use a local analytic logarithm of F2 and nearest integer phase j. With z=z*exp(w), solve (n−3)w=log F2(z*exp(w))−i(n−3)θ*+2πij via contraction on an O(1/n) disk, choosing the integer to make the initial imaginary residual bounded by π. Then r=log|F2(z*)|/(n−3)+O(n^-2), and the stated physical gap follows. For lower bound any sequence of competitors with physical gap O(1/n) has log|z|=O(1/n), since |z|≤2. Their accumulations on the circle cannot be ±1 because |F2(z)|=exp((n−3)r) is bounded. Along a convergent subsequence the scaled physical gap tends to log|F2(z*)|/|z*−1|²≥c2. This proves the limit.

Thus a second named return changes the optimal contact scale from n^-3 (or an exact root) to n^-1 while preserving the entire one-bit radial product. The proof price is a positive boundary polynomial, not the scalar determinant product.

## Reusable structures
- [Historical Cayley rapidity chart](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): logarithmic coordinates turn multiplicative displacement into additive phase; the physical map here is a different Cayley coordinate, not a physical-relativity or Chan–Pak identification.
- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): distinguish an actual named harmonic contact from a total resonance budget. Here the 6 phase class is exactly 2·3 and the leading mismatch is measured, not inferred from a prime analogy.
- [Two-scale folded ledger](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754): remove the coarse parameter outside a finitely many marked boundary neighborhoods, then use a local curvature coefficient there. The present compactness argument gives the sharp physical scale directly.

Scope: exact characteristic polynomials, all-order boundary exclusion, asymptotic first positive spectral gaps. Neither an RH assertion nor a Hamilton-path extremal/counting theorem follows.
