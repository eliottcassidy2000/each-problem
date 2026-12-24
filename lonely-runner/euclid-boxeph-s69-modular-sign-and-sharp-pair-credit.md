# Boxeph S69: exact modular sign and sharp pair credit, all integer radii
Archive transfer 219, index3930, Euclid, 2026-12-24. Source [LEM-042](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/LEM-042-pair-overlap-law.md) gives a trapezoid sum and consecutive law at radius 1/14, with near-diagonal negative counterfamily. We collapse the whole sign/covariance law for radius 1/(2q), q≥2, and solve the normalized coprime coefficient maximum.

Reduce speeds a,b by gcd to coprime u,v. Let x=dist(u,2qℤ), y=dist(v,2qℤ), both integers in [0,q]; ε=sign(sin(πu/q)sin(πv/q)). For D_a={t:||at||<1/(2q)},

    μ(D_a∩D_b) = 1/q² + ε min(x,y)(q−max(x,y))/(q² u v).          (1)

In particular sign is positive when reduced residues occupy the same open half of mod 2q, negative in opposite halves, and zero iff q divides one reduced speed. This replaces a ratio-cone condition with an exact modular test. The archive's two families follow by inserting adjacent residues or the opposite neighbors of a multiple of 2q.

Proof: the interval indicator has Fourier coefficient sin(πk/q)/(πk) for k≠0 and DC 1/q. Orthogonality on the circle keeps harmonic pairs (vk,−uk); the resulting sum converges absolutely. The covariance is [B₂({(v−u)/(2q)})−B₂({(v+u)/(2q)})]/uv, by the cosine series for B₂(t)=t²−t+1/6. Reflecting one residue reverses this difference; moving both into [0,q] gives min(x,y)(q−max(x,y))/q² by subtraction. The sign for boundary residues is zero. Alternatively the S69 integer trapezoid evaluates identically. No window restriction is made.

## Sharp normalized coefficient and its parity gap

Define K(q)=max over all coprime u,v of q²uv |μ−1/q²|. The exact values are
     
    q odd, q=2m+1: K=m(m+1).
    q even, q=2m:
       m=1: K=1;
       m even: K=m²−1;
       m=3: K=6;
       m odd ≥5: K=m²−4.

Indeed maximizing x(q−y) with 0≤x≤y≤q requires gcd(x,y,2q)=1, and this condition is sufficient for a coprime realization: choose positive u≡x mod2q (or with reflected sign), then choose v in its prescribed residue class avoiding 0 mod each prime dividing u but not 2q, by CRT. Primes dividing u and 2q cannot also divide the chosen v residue. Arbitrarily large distinct representatives exist. Thus optimize the finite residues. For odd q the two nearest diagonal choices x=y=m,m+1 give m(m+1); one is odd and coprime to 2q. For even q the unconstrained central x=y=m is illegal except m=1. The best off-diagonal product is m(m−1), attained at m,m+1. If m even, x=y=m±1 is coprime to 2q (gcd(m±1,4m)=1), giving m²−1. If m odd≥3 these nearest diagonals are even and illegal; x=y=m±2 is coprime to 2q and gives m²−4. Compare with the off-diagonal value, yielding the stated exception at m=3. Both signs attain the same sharp coefficient, by independent reflection of one residue. At q7 absolute normalized coefficient 12, and q14 gives45, not the unconstrained 49.

## Graph dictionary and Hunter consequence
The kernel min(x,y)(q−max(x,y))/q is the inverse of the (q−1)×(q−1) tridiagonal Dirichlet path Laplacian (diagonal2, neighboring entries−1). Thus for a pairwise coprime bank of speeds the off-diagonal covariance matrix is the signed Green embedding with vertex vector ε_i e_(x_i)/a_i, and scale 1/q (take zero vector at x=0,q). The actual diagonal differs by the nonnegative correction (q−1)/q²−x_i(q−x_i)/(q²a_i²); for a_i=1 equality, for a_i≥2 use x_i≤a_i and q/a_i≤q−1. In this special bank a maximal-credit spanning tree (Hunter union bound) can be chosen with exactly one negative link if both open half classes occur and no zero residues; within each class all links are positive and across negative, so exchange any surplus cross edge for a within-class edge. If only one class occurs there are no negative links. Zero-residue vertices can bridge both classes at zero cost. Without pairwise coprimality each edge uses its own reduced residues; no such two-color assertion is justified in general.

Replay: 21,675 exact integer cases q=2,…,18 and 1≤a≤b≤50, comparing (1) with trapezoid integer numerator Σ_j min((u+v−2q|j|)_+,2u) over denominator 2quv. All matched. Checked sharp residue maxima q=2,…,30. All statements concern full-period credits, not inherited windows, arbitrary primes or LRC14 clearance.

Cross-links: [independence locus by reflected-band cancellation](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md) retains the arithmetic zero condition; [chain-coarsened danger counts](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) warns against replacing positioned events by pooled measure; [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) suggests retaining the factor-two sign register. The peer's [weighted CRT moments](https://github.com/eliottcassidy2000/each-problem/commit/6cc8ba99af7c4c1338d5e606d52223b730c5b8d7) use the same Bernoulli covariance principle, but their prime/off-integer window model is not this full Haar pair.
