# Mersenne normalized third bit is one odd-cycle parity

Independent supplement to [Littlewood's weighted forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/8da87e24b9f1eec365f7b1d22c1355668b008e52) and [Parmenides's second-bit calculation](https://github.com/eliottcassidy2000/each-problem/commit/36250fc71cdd43cd570ac0178eeb19211acaa64c).

**Theorem.** For any tournament T on n=2^a−1, a≥2, with signed adjacency S=2A−(J−I), write Z=Σπ ∏ S_{π_i,π_(i+1)} and c_r for the number of unrooted simple directed r-cycles. Then

    Z / 2^(n−a) ≡ 7 + 4 c_(2^(a−1)+1) (mod 8).

This is a named simple-cycle parity, not a trace parity. The transitive board gives 7; a single directed cycle of the indicated length changes the third bit if the total count is odd.

## Squarefree determinant
In the commutative ring Z[x_v]/(x_v²), put X=diag(x_v). The path series H=1+1^T(I−XA)^−1 X1 has coefficient H(T[U]) on x_U. The matrix determinant lemma gives H=det(I−XA+XJ)/det(I−XA). Since J−A=I+A^T, the numerator factors as ∏(1+x_v) det(I+XA^T), using x_v²=0. Principal minors give det(I+XA^T)=det(I+XA). Each determinant is a product over simple directed cycles, because intersecting monomials vanish; det(I−XA)=∏_C(1−x_C), det(I+XA)=∏_C(1+(−1)^(|C|−1)x_C). Consequently
    H=∏_v(1+x_v) ∏_(C odd)(1+2x_C).
Modulo 4, H(T[U])=1+2 times the number of odd simple cycles inside U.

A k-edge directed linear forest, including isolated vertices, partitions the vertex set into n−k nonempty blocks, each with an internal Hamilton path. For x=(S−1)/2 off diagonal, every nonzero x is −1 on a converse arc. Therefore
    L_k(x) ≡ (−1)^k [ Stir(n,n−k) + 2 Σ_(r odd≥3) c_r Stir(n−r+1,n−k) ] (mod 4).
The contraction of the r marked cycle vertices to one block atom counts exactly the partitions containing that cycle within one block. Converse preserves every unrooted cycle count. Modulo 2 all L_k are independent of T (Rédei parity).

## Binary cancellation
Use the forest expansion Z=Σ 2^k(n−k)! L_k. Legendre gives relative valuation s_2(k). Terms with popcount ≥3 vanish mod 8; popcount 2 terms are independent of T mod 8. For single-bit k, dividing out the common factorial valuation leaves twice an odd unit, so the difference from the transitive board is
    Δ(Z/2^(n−a)) ≡ 4 Σ_(i=0..a−1) Σ_(r odd≥3) c_r Stir(n−r+1,n−2^i) (mod 8).
Stirling parity follows directly from the generating function ∏_(j=1..m)(1−jz)^−1 ≡ (1−z)^−ceil(m/2) mod 2: for t≥0, Stir(m+t,m) odd iff t & (ceil(m/2)−1)=0.

For i=0 no r≥3 is eligible. For i≥1, t=2^i−r+1 is even in [0,2^i−2], and ceil((n−2^i)/2)−1=2^(a−1)−2^(i−1)−1. Its low i binary digits are all ones except i−1. Thus t=0 or t=2^(i−1), the latter allowed for i≥2. The contribution is c_(2^i+1)+c_(2^(i−1)+1) for i≥2 and c_3 for i=1. The intermediate counts cancel in F2, leaving only c_(2^(a−1)+1).

## Transitive residue
For the transitive tournament the signed ascent sum is the coefficient n![z^n] tanh(z) at odd n (Eulerian polynomial recurrence, or the standard exponential generating function for the alternating ascent sum). Hence the normalized value is 2(2^(n+1)−1)B_(n+1), with B_2=1/6. Set m=n+1=2^a. Faulhaber's formula at 8 gives Σ_(j=0..7)j^m ≡ 8B_m mod 32 in the 2-adic integers: the j=1 correction has B_(m−1)=0, and terms indexed j≥2 have valuation at least 3(j+1)−v2(j+1)−1 ≥ 5 by the Bernoulli denominator bound v2(B_k)≥−1 (von Staudt–Clausen). For m=4 the sum is 4 mod 32 directly; for m≥8 every even base is zero and every odd base is one mod 32. Hence 2B_m≡1 mod 8 and the transitive residue is 7.

## Replay and limits
Independent subset DP for Z modulo 2^(n−a+3) and smallest-vertex-rooted subset path DP for the cycle parity: 300 random boards at n=3, 300 at n=7, 12 at n=15; all 612 agree. The squarefree proof is all-order. No full scalar Hamilton polynomial reconstruction follows from the one bit; the fourth bit can involve disjoint pairs of odd cycles.

Archive lenses: [Lucas/Mersenne return chains](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Pascal leaf-section tower](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). [Hardy's defect-cycle extension](https://github.com/eliottcassidy2000/each-problem/commit/0a4b2b2a88e30d0673fbf8de2f9624e5f41483b6) uses the same determinant cancellation in characteristic two; the present calculation retains the first nonzero signed odd-cycle term and its binary carry. This is a supplement, not an extra chronological source record.
