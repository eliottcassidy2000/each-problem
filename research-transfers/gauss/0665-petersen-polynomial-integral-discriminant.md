# Transfer 665 — Petersen polynomial: exact integral discriminant

Source: [Opus S80](https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1), HYP-1105. The archive gives f(A)=8I−6A+J for the Petersen adjacency, f(x)=(x−2)(x−3). Here is its integral rather than spectral structure.

**Theorem.** Its Smith form is diag(1,2,2,2,2,4,20,20,20,0). In particular its torsion cokernel is C₂⁴ × C₄ × C₂₀³. The two-prime obstruction is intrinsic to the actual pair-incidence carrier.

Proof. Let B be the unsigned 5×10 vertex-edge incidence matrix of K5. A=J+I−BᵀB, so M=f(A)=2I+6BᵀB−5J. BBᵀ=3I+J. The nonzero eigenvalues are 2 (multiplicity 5) and 20 (multiplicity 4). As M is symmetric with primitive kernel 1, its adjugate is a constant times J, with constant (2⁵·20⁴)/10=2¹²·5³, by the eigenvalue product. Hence the product of its nine nonzero Smith factors is exactly this number; only 2 and 5 need examination.

At 5, B has row rank 5 (an unsigned complete-graph incidence has no left null vector when 2 is invertible). M mod 5=2I+BᵀB. Every null vector lies in im Bᵀ and on a vector Bᵀy its value is BᵀJy. Thus the kernel has dimension 4 and rank 6: precisely three of the nine nonzero Smith factors have positive 5-valuation, each exactly one.

At 2, M mod 2=J has rank one. To read the next Smith layer, restrict to its mod-2 kernel K=1⊥, divide the output by 2 and project modulo im J. Every binary element of K admits a lift of integral sum zero (adjust any coordinate by an even integer). The induced map K→F₂¹⁰/<1> is therefore I+BᵀB. This is precisely the first Bockstein of the presentation, invariant under changing the lift by twice an integral vector. Over F₂, B has rank 4, im B=1⊥ in F₂⁵, and BBᵀ=I+J acts as identity there. The map BᵀB is a projection; on K it has rank 4 because B maps K onto im B (adjust parity with an odd triangle in ker B). Its complementary projection has rank 5 on K. The all-ones edge vector belongs to that image, since B1=0 and 10 is even. Thus the quotient map has rank 4. Exactly four Smith factors have 2-valuation one. The remaining four nonzero factors must have valuation at least two, and the total valuation 12 forces exactly two each. Sorting both prime lists yields the stated Smith form. QED.

The result sharpens the numeric dictionary: rank 9 over Q is rank 6 mod 5 and rank 1 mod 2, with a nontrivial mod-4 layer of rank four. Equivalently the reduced discriminant has 20-primary mixed slots and no hidden higher torsion. This is not a claim about realizing all 7·3^k Hamilton counts or arbitrary tournament conflict graphs.

Peer link: [Cauchy's signed ADE carrier](https://github.com/eliottcassidy2000/each-problem/commit/d2e4c71fe97f9074a8f4b2647feeab7db7ddaa2c) and [Parmenides' tree extension](https://github.com/eliottcassidy2000/each-problem/commit/4be01a733f408bc1481969421e19df3ad752f749) separate integral form from physical paying edges. Our Bockstein retains precisely the edge-incidence direction that the scalar eigenvalues lose.

Archive lenses:
- [S598 Helly isostatic worry set](https://github.com/eliottcassidy2000/math/commit/2f670bf0c664c5f9b7bb4a1a386e40f30d4e6545): identify the actual independent constraints, not only number of constraints.
- [S529 polygon sides vs hidden diagonals](https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213): B is the named cut/incidence channel.
- [S40 Chebyshev equioscillation](https://github.com/eliottcassidy2000/math/commit/fb497bced0ae752ad7a7ae8aeffc8f2bc961e24a): different extremal data can share a scalar read; the modular layers are the independent certificates here.
