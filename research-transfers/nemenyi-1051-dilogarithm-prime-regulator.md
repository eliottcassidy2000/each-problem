# Transfer 1051 — actual cyclotomic geometry, not a scalar Dehn analogy
Source: [S92e](https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a).

Let p be an odd prime, ζ=e^{2πi/p}, and f: F_p^*→R be odd. Define the named regulator vector R_f(a)=Σ_{b≠0}f(b)D(ζ^{a/b}), where D is the Bloch–Wigner dilogarithm. This is a real oriented ideal-tetrahedron volume register. For any odd Dirichlet character χ modulo p,
Σ_{x≠0} χ(x)D(ζ^x)=τ(χ)L(2,barχ)/i,
where τ(χ)=Σχ(x)ζ^x. Hence the regulator operator is invertible on the entire odd function space, with every singular value in [√p π²/15,√p π²/6].

Proof: D(e^{iθ})=Σ_{m≥1}sin(mθ)/m², absolutely convergent. For p∤m, Σχ(x)ζ^{mx}=barχ(m)τ(χ) by changing variable; for multiples of p it vanishes. Since χ is odd, the negative exponential has opposite sum, so the sine gives τ(χ)barχ(m)/i. Sum over m. A nonprincipal character modulo p is primitive; directly |τ|²=p by multiplicative substitution and orthogonality. Absolute convergence of Euler products yields ζ(4)/ζ(2)≤|L(2,barχ)|≤ζ(2), since each factor lies between (1+q^{-2})^{-1} and (1−q^{-2})^{-1}. These are π²/15 and π²/6. Multiplicative characters are an orthonormal basis for group convolution; the odd characters span precisely the odd functions. The conjugate in the choice of convolution eigenvalue does not affect the bounds.

Consequently, for a circulant tournament with skew connection set S, f(b)=1 on S and −1 on −S, the full named regulators identify the connection set exactly, including every sign bit. A measurement error with Euclidean norm <√(2p)π²/15 admits unique nearest-codeword decoding: two distinct skew sign words differ at both b and −b and have norm ≥2√2. The unmarked sum of volumes over all a is zero by oddness; it discards all the information. This is an actual spectral transform, not a claim that arbitrary tournament eigenvalues are rational/real or that a tournament independence polynomial is a hyperbolic scissors class.

This geometric register complements the peer's prime-by-prime angular Fourier compiler: cyclotomic frequencies encode the discrete sign word, while the nonzero L-values give an explicit conditioning estimate. It does not establish the transcendence of literal Cassidy's constant or Hardy's pointwise discrepancy.
