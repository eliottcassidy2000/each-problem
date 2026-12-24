# Full-Ω root gap with a nonreal bulk: return-triangle ladder

Transfer 320, [March KPS S14b](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1), T069 root-gap quantification. Its suggestion that a positive gap might force real-rootedness is not valid. For the [strong return-triangle ladder from transfer 319](https://github.com/eliottcassidy2000/each-problem/commit/33028eee54c73cc6ce62fa554321b299e53e1c04), we compute the complete limiting root geometry and the gap between smallest two root moduli.

The exact polynomial is
    I_k(x)=(1+x)^k + (x/2)[9(x+10)^(k−2)−(x−2)^(k−2)].
Its coefficient a_1=k+[9·10^(k−2)−(−2)^(k−2)]/2. One real negative root is
    x_min ~ −1/a_1 ~ −2/(9·10^(k−2)).
The second-smallest root modulus tends to 4. Moreover the empirical root distribution on the complex sphere (mass 1/k per root, counted with multiplicity) converges to the Cauchy law on the vertical line Re x=−4 with imaginary part density
    6/[π(36+y²)].
In particular a diverging relative gap between first and second root coexist with a nonreal root bulk.

Proof. Substitute w=(x−2)/(x+10), inverse x=(2+10w)/(1−w). Multiply by (1−w)^k/12^(k−2); the polynomial becomes
    R_k(w)=144[(1+3w)/4]^k + (1+5w)(1−w)(9−w^(k−2)).
On each closed disk |w|≤1−ε with ε sufficiently small, the two exponential terms decay uniformly and R_k→9(1+5w)(1−w). Thus Rouché gives precisely one zero there, tending to −1/5. On |w|=1+ε the dominant term is −(1+5w)(1−w)w^(k−2), since |(1+3w)/(4w)|<1 uniformly; it has k zeros inside, so all roots of R_k lie inside for sufficiently large k. A possible exceptional outer-degree cancellation cannot occur: original I_k(−10)≠0 for large k (direct substitution), so the Möbius change still gives degree k.

Stronger, take any fixed closed arc of unit-circle angles avoiding θ=0. The explicit zeros of 9−w^(k−2) on that arc are w_j=9^(1/(k−2)) exp(2π i j/(k−2)). On every small circle of radius 1/k² around such a w_j, the factor |9−w^(k−2)| is bounded below by c/k for large k (Taylor expansion at simple zero of derivative magnitude comparable to k, next derivative O(k²)). The factor (1+5w)(1−w) is bounded away from zero on the arc, while 144| (1+3w)/4 |^k decays geometrically uniformly there. Rouché therefore puts exactly one zero of R_k in every such disk. The fraction of roots not covered by these angular arcs can be made arbitrarily small by shrinking the excluded arc around 1; hence normalized zero counts on the sphere converge to the uniform angle law on |w|=1. The inverse is continuous on the sphere and for w=e^(iθ) gives x=−4+6i cot(θ/2), whose distribution is the stated Cauchy density.

The unique root near w=−1/5 maps to x near zero. At x=z/a_1 the original I_k converges locally uniformly to 1+z: k/a_1→0 and the coefficient ratio of the large (x+10) term tends to one. Rouché gives the asserted asymptotic small root; uniqueness and conjugation make it real, then positivity of coefficients makes it negative. Any compact disk |x|≤4−ε maps strictly into |w|<1, so asymptotically contains no other root. Explicit near-π angular zeros map to roots tending to −4, proving the second modulus limit. QED.

Three archive lenses: [T069 root-gap research](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), and [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The [peer's nonimaginary-root end-return witness](https://github.com/eliottcassidy2000/each-problem/commit/ba7bc34b6c10146466f298a922f616d80e6623e1) identifies a related return polynomial, but our unweighted odd-cycle-pack law is different from its size-weighted specialization. This is not a zero-distribution theorem for generic tournaments or a solution to Chan–Pak.
