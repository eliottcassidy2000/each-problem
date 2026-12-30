# Transfer 633 — the Lucas doubling chain never needs a prime-value successor

Source [kind-pasteur S116l5, 2026-03-16](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41), golden architecture script sections VI, IX. The archived chain 3→7→47→2207 stops at a composite Lucas value, and its Legendre classification of the scalar period ratio is incorrect. The exact entry-doubling structure survives indefinitely when a named prime divisor is kept.

## 1. The actual scalar compressions

Let p be an odd prime, alpha the first positive F_alpha divisible by p, and pi the Fibonacci matrix period modulo p. The Fibonacci matrix A=[[1,1],[1,0]] satisfies A^alpha=cI, with c²=(−1)^alpha. The full period is alpha times the multiplicative order of c.

If alpha is odd, c²=−1 so pi/alpha=4. If alpha is even, write alpha=2k. The order of u=phi/psi=−phi² is alpha in the split quadratic algebra or quadratic field, for p≠5 (phi≠psi). Thus u^k=−1, and phi^alpha=(−1)^k u^k=(−1)^(k+1). This identifies c. Consequently, for odd p,

pi/alpha = 4 if alpha odd; 1 if alpha≡2 mod4; 2 if alpha≡0 mod4.

At p=5 alpha=5, pi=20 directly, consistent with the odd rule. The Legendre symbol alone is insufficient. More precisely if 5 is inert mod p, phi^p=−1/phi, so u^((p+1)/2)=(−1)^((p+1)/2+1). For p≡1 mod4 this is +1 at an odd exponent, giving alpha odd and ratio4. For p≡3 mod4 it is −1, giving v2(alpha)=v2(p+1)≥2 and ratio2. If 5 splits and p≡3 mod4, u^((p−1)/2)=−1 at an odd exponent, while u^(p−1)=1, so v2(alpha)=1 and ratio1. For split p≡1 mod4 the alpha criterion remains the correct read. The source's NQR→2 fails at p=13,17; its QR→1 or4 fails at p=41 (alpha20, pi40).

## 2. Every dyadic Lucas layer supplies a new exact entry clock

Take m=2^k, k≥1. L_m=phi^m+phi^(−m) is odd (3∤m) and >1. Every p|L_m is odd and satisfies alpha(p)|2m but alpha(p)∤m: doubling F_{2m}=F_m L_m and gcd(F_m,L_m)|2. Since m is a power of two, **alpha(p)=2m**. In particular p≠5 and distinct dyadic layers have no common primes. The order of phi is exactly 4m because phi^(2m)=−1.

There are exactly two local residue types:
* split (5/p)=+1: phi∈F_p, hence p≡1 mod4m;
* inert (5/p)=−1: phi^(p+1)=−1, hence p+1≡2m mod4m, or p≡2m−1 mod4m.

Both types have pi=4m. These are constraints on every prime divisor, not a converse asserting that every prime in those residue classes divides L_m.

A new simple parity certificate: L_m≡2m−1 mod4m for every such m. Start L_2=3, and use L_{2m}=L_m²−2. If L_m=2m b−1 with b odd, then L_{2m}=4m²b²−4mb−1≡4m−1 mod8m since m is even. Now 2m−1 has order two modulo 4m. The split prime factors contribute 1 in this residue ring; every inert prime factor contributes 2m−1. Thus the **sum of the exponents of the inert primes in L_m is odd**. In particular each dyadic Lucas layer supplies at least one inert prime with odd valuation in that layer. It has the exact v2(p+1)=k+1.

This constructs, for every k≥1, a different inert prime p_k with alpha(p_k)=2^(k+1), pi(p_k)=2^(k+2) and p_k≡2^(k+1)−1 mod2^(k+2). To make the choice deterministic take the least inert prime of odd valuation in L_(2^k). The successor rule is a *prime divisor* of L_alpha(p_k), not the whole Lucas number. This gives an infinite exact clock chain by explicit finite factorization at every rung. It does not bound the cost polynomially, show infinitely many prime Lucas values, rule out additional Fermat primes or prove a Hamilton-spectrum conjecture.

The first four chosen primes are exactly 3,7,47,2207. L_32=4,870,847=1087·4481; both factors are prime by trial division, with 1087≡63 mod128 inert, 4481≡1 mod128 split. The next named inert successor is 1087, not a failed chain.

A useful analogy: the odd prime-support blocks of successive Lucas layers are disjoint, as in [transfer 631's marked layer lattice](https://github.com/eliottcassidy2000/each-problem/commit/a9a81c347b43547dc48bab5ef9e5e4109166d602). Their signed residue read is an exact parity syndrome on the factor valuations, not a predictor of primality. The original octonion/prime-value analogy therefore has a replacement statement that survives every index.

## Exact finite controls

All 668 odd primes ≤5000 were tested by exact modular recurrence for the scalar criterion. Counts by (5/p) and ratio are: inert ratio2 168, inert ratio4 173; split ratio1 222, split ratio2 55, split ratio4 49; exceptional 5 ratio4 one. The two types and the dyadic residue identity were checked at m=2,4,...,256, with primality and residue certification for the two factors of L_32. The proof gives all-index statements.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872). Shannon's [full carousel Smith law](https://github.com/eliottcassidy2000/each-problem/commit/b0c7023fe1f6903453b17eb6ad1dd5ad484f276d) distinguishes integral marked lines from determinant order: our new odd-sign rail likewise keeps the actual prime marks, instead of looking only at a Lucas composite. No general carousel Smith extension is inferred from the rail.
