# Transfer 1488: the q-Burnside 3×7=21 product is an isolated exact coincidence

The [Oracle May 7 source](https://github.com/eliottcassidy2000/math/commit/67e84ac90f77106154d1b9a8bce48b17d6b4b94c) asks why G_3(2)G_4(2)=G_5(2), whether there is a deeper multiplicative pattern, and a Fibonacci semiring. The all-order integer-valued result and rank-two repair already exist in [the peer proof](https://github.com/eliottcassidy2000/each-problem/commit/84e58fc7a438a77b5864935459939b5616dd1419); the exact scalar associator/one-carry refinement and density likewise exist [here](https://github.com/eliottcassidy2000/each-problem/commit/5d56aaf7425c15752da5116e1a6656a375bb74bf). The new result answers the proposed multiplicative pattern, rather than repeating those proofs.

Write G_n(q)=Σ_(λ⊢n) q^{B(λ)}/z_λ with the nonreversing pair-orbit exponent B and usual centralizer z. For real q>=2,
[
 G_n(q)G_{n+1}(q)=G_{n+2}(q)
 \quad\Longleftrightarrow\quad (n,q)=(3,2),
]
for positive integer n. For n>=4 there is a **coefficientwise** stronger result: every coefficient of G_n(2+t)G_{n+1}(2+t)-G_{n+2}(2+t) is strictly positive through its full degree n². For n=1,2 all coefficients are negative; for n=3 constant zero and all others negative.

Proof for n>=20: let L=M_n+M_{n+1}=n², M=M_{n+2}=(n+2)(n+1)/2. Identity permutations give a summand q^L/(n!(n+1)!) in the first product. Since B<=M for every permutation, G_{n+2}(2+t) is coefficientwise at most (2+t)^M: its coefficients are weighted averages of (2+t)^B and binom(B,j)2^(B-j) is nondecreasing in B. Whenever
[
 2^{L-M}>n!(n+1)!,
]
the identity term alone strictly exceeds every coefficient of (2+t)^M for degrees j<=M (since L>M), and its higher coefficients are positive as well. The inequality holds at n=20 by integer comparison 2^169 >20!21!; increasing n multiplies its left side by 2^(n-1), while the right side multiplies by (n+1)(n+2), strictly smaller for every n>=20 by induction. This proves the high-order regime without truncating Burnside.

For n=1,...,19 a finite partition calculation establishes the exact shifted coefficient signs. Multiply G_n by n! to obtain integer polynomial P_n. Expand P_n(2+t) via binomials, convolve P_n P_(n+1), multiply by (n+2)! and subtract n!(n+1)!P_(n+2). Among n=4,...,19 all n²+1 coefficients are strictly positive (2,472 comparisons); among n=1,2 all 4 and 7 coefficients negative; at n=3 constant zero and the remaining ten coefficients negative. A compact reproducible exact procedure:

```
for n in range(1, 22):
    P[n] = zero coefficients through binom(n,2)
    for partition lam of n:
        B = sum((l-1)//2 for l in lam) + sum(gcd(l,l2) for index_pairs)
        z = product(l for l in lam) * product(factorial(m_l) for l)
        P[n][B] += factorial(n)//z
    Q[n][j] = sum(P[n][B]*binom(B,j)*2**(B-j) for B>=j)
for n in range(1,20):
    R = factorial(n+2)*convolve(Q[n],Q[n+1]) - factorial(n)*factorial(n+1)*Q[n+2]
    compare sign of each coefficient (pad shorter polynomial by zeros)
```

At n=3 one can explicitly check the coefficient vector of 720*(G_3(2+t)G_4(2+t)-G_5(2+t)) is
(0,-8196,-31444,-53845,-54760,-36509,-16480,-5015,-990,-115,-6).
Thus equality occurs at t=0 only. In particular G_3(2)=3, G_4(2)=7, G_5(2)=21 is isolated among every n and every real fugacity q>=2. It is not a recurrent product law, nor a bijection between tournament Hamilton spectra. The q=2 integral values are not literal two-color Burnside orbit counts (a two-color involution cannot have exactly one fixed color). The earlier integrality proof remains separate.

The atlas [rooted size-change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) distinguishes arithmetic growth from a physical object map. Three archived lenses: [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [Fibonacci product vs Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a), [prime resonance](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47). The peer's [scalar carry density](https://github.com/eliottcassidy2000/each-problem/commit/5d56aaf7425c15752da5116e1a6656a375bb74bf) exposes a different obstruction to promoting the shared Fibonacci numeral to multiplication. The coincidence is real, but both proposed algebraic extrapolations fail without further registers.
