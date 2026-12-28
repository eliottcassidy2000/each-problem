# Weighted primitive character frame: a sharp normalized energy bound 85/189

Follow [transfer 300's exact Jacobi frame](https://github.com/eliottcassidy2000/each-problem/commit/b042357544c5c3eba79e82778bc503af988c1079), from Opus S23. Although max |Gχ|→1, the frame input has a literal support constraint; it cannot concentrate arbitrarily at a single output character. This gives a sharp uniform contraction for the *normalized* primitive ℓ² energy.

For n≥3 put Q=3^n, L=φ(Q)=2·3^(n−1). Let v be any vector on primitive ψ mod3^(n−1). Form F on the cyclic group of unit exponents k mod L by

 F(k)=Σ_{ψ primitive} vψ conjψ(y) if 2^k≡1+3y mod Q with y a unit mod3^(n−1), and 0 otherwise.

The condition y unit says 2^k≡4 or7 mod9, i.e. k≡2 or4 mod6. The primitive χ Fourier transform of F is C v up to the fixed normalization, and no imprimitive χ coefficient survives: χ with smaller conductor yields a function χ(1+3y) depending only on y mod3^(n−2), orthogonal to primitive ψ.

The multiplication by Gχ=(2χ(2)−1)^−1 in character coordinates is a geometric convolution on the cyclic exponent group (either direction gives the same squared norm). Its squared-norm kernel is the periodization of K(d)=(1/3)2^(−|d|), since Σ_{a≥1}2^(−a)2^(−a−|d|)=(1/3)2^(−|d|). Restrict to the two support classes mod6. At either class the row sum of this nonnegative symmetric kernel is exactly

 R=(1/3)[(1+2^−6)+(2^−2+2^−4)]/(1−2^−6)=85/189.

By the elementary Schur/row-sum bound, the restricted kernel's operator norm is at most R. Thus, with primitive means rather than bare sums,

 (1/#prim χ) Σχ |Gχ (C v)χ|² ≤ (85/189) (1/#prim ψ) Σψ |vψ|².

The factor three between counts is the same factor C* C=3I. In unnormalized energy the upper bound is 85/63, not a contraction. This distinction is essential.

The normalized factor is asymptotically sharp over arbitrary primitive inputs: take F(k)=1[k mod6 in {2,4}]e(k/L). The three translates k,k+L/3,k+2L/3 sum to zero; these correspond for y to the three lifts modulo 3^(n−2), since multiplication of x=1+3y by the order-three unit 1+Q/3 adds Q/3 modulo Q. Hence this F is in the primitive input subspace. By dominated convergence using the absolutely summable infinite kernel, its Rayleigh quotient tends to R as L→∞: on every fixed displacement the phase ratio tends to one. The exact finite group bound cannot therefore be replaced by 1/3 uniformly on all input vectors, even though the actual Syracuse multiplicative moment energy may exhibit that sharper decay. The obstruction is a named slowly varying carrier, not a random phase model.

Numerically √R≈0.6706, strictly below 1, but above the 0.585 negative additive-family threshold in S22. This is a multiplicative primitive-spectrum bound, not a bound on the weighted negative additive coefficients; it closes only the one-step normalized frame contraction. No Collatz proof follows.
