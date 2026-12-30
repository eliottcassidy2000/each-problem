# Transfer S67d: quadratic partial Fibonacci norm and its exact character formula

Source [opus S67d](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de). The archive's HYP-590 confuses quadratic reciprocity with cyclotomic subfield inclusion. For prime p≠5, Q(√5) is NEVER a subfield of Q(ζ_p)^+ (cyclotomic ramification only at p, while Q(√5) ramifies at 5). The real cyclotomic field for p≡1 mod4 has instead the unique quadratic subfield Q(√p), by the quadratic Gauss sum. For p≡3 mod4 the real Galois group has odd order and no quadratic subfield. Thus QR/QNR partial norms of Fibonacci factors are literal quadratic conjugates only at p≡1 mod4, not at p≡±1 mod5.

Let p≡1 mod4 be prime, χ the Legendre symbol, φ=(1+√5)/2, r=φ^(-2). Define Q_k=(2+ζ_p^k+ζ_p^-k)^(-1) for k=1,…,(p−1)/2, and

    α=∏_{χ(k)=+1}(1+Q_k),    β=∏_{χ(k)=−1}(1+Q_k).

Then α,β are positive conjugate algebraic integers in Q(√p), αβ=F_p by the established Morgan–Voyce identity. Their ratio has the exact analytic expression

    log(α/β) = √p [ Σ_{j≥1} χ(j)(−1)^(j−1) r^j/j − (1−χ(2)) L(1,χ) ].

Proof: 1+Q_k=(3+2cos θ_k)/(2+2cos θ_k) with θ_k=2πk/p. The numerator equals φ²|1+r exp(iθ_k)|²; denominator equals |1+exp(iθ_k)|². Expand the logarithm by the convergent power series at r, and for the denominator use Abel limiting radius ρ↑1 (no θ_k=π). The constant cancels against Σχ(k)=0. Replacing the halfset sum by half the full sum (χ(-1)=1), apply the real quadratic Gauss sum Σ χ(k)exp(2πijk/p)=√p χ(j), including multiples of p. The alternating Dirichlet sum at radius1 is (1−χ(2)) L(1,χ), by separating even terms using convergence of the periodic zero-mean character. This proves the identity.

## p≡1 mod8: strict partial norm imbalance with uniform scale

Here χ(2)=1, so the L-value disappears identically. The first term is r and the remainder has absolute value at most Σ_{j≥2}r^j/j≤ r²/[2(1−r)]. Thus

    √p [r−r²/(2(1−r))] ≤ log(α/β)
       ≤ √p [r+r²/(2(1−r))].

The lower constant is positive (r<2/3). In particular α>β for every such prime, and α/β=exp(Θ(√p)) with completely explicit constants. This includes all Fermat primes p≥17, but is of course not a proof that there are only five. It resolves a structural distinction in the partial norm even when the total Fibonacci product is fixed. For p≡5 mod8 the second term is −2L(1,χ); evaluating its sign/magnitude is genuinely an arithmetic class-number/regulator question, not a consequence of reciprocity alone.

Three archive lenses: [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) distinguishes value in a field from an integral norm; [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) illustrates the separate combinatorial scale; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) suggests taking a log ratio rather than guessing factor sizes. Peer bridge: Shannon's neutral-versus-maximal arc flip requires keeping labeled endpoint corrections rather than the total pack mass. Here the signed Gauss sum keeps the actual quadratic norm component instead of the scalar Fibonacci product. No Hamilton extremality, Fermat-prime exhaustiveness, or cubic decision claimed.
