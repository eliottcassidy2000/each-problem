# Math transfer 446–448 — the Lucas clock persists on composite rungs

[Manifest](https://github.com/eliottcassidy2000/each-problem/blob/6c686aa7249418d685356f94ec9855da92417b0b/research-index/shannon-reconciled-math-session-manifest-20261223.tsv#L448-L450). Sources: [446, exact Fibonacci/Lucas identities](https://github.com/eliottcassidy2000/math/commit/8d44f25692d9acf396da45051753d622e93997e9), [447, doubling entry chain](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41), [448, trace/off-diagonal distinction](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0).

## General clock law for an odd divisor of a Lucas rung

For odd d>1 dividing L_n, let alpha(d) be the least positive k with F_k=0 mod d and pi(d) the least period of (F_k,F_(k+1)) mod d. Write n=2^s u with u odd. Then for some v dividing u,
    alpha(d)=2^(s+1) v,
    pi(d)=alpha(d) for n odd, and pi(d)=2 alpha(d) for n even.
For every k≥1 and every odd d>1 dividing L_(2^k), this becomes the exact pair (alpha,pi)=(2^(k+1),2^(k+2)), without requiring d or the Lucas number to be prime.

Proof. Let M=[[1,1],[1,0]], with trace(M^n)=L_n and off-diagonal F_n. Its determinant is a unit modulo d. The projective order of M is exactly alpha(d), because M^j has equal diagonals if its off-diagonal F_j is zero, and hence is scalar exactly at those times. The matrix order is pi(d) by the Fibonacci companion identity. The norm identity L_n²−5F_n²=4(−1)^n shows F_n is a unit mod d when d is odd and L_n=0 mod d. Hence M^n is not scalar. Cayley–Hamilton meanwhile yields M^(2n)=−(−1)^n I. Thus alpha divides 2n but not n; write alpha=2^(s+1)v. Put M^alpha=zI. Its determinant gives z²=1 since alpha is even. The exponent 2n/alpha=u/v is odd, so z=z^(u/v)=−(−1)^n. This proves the exact ordinary period even over composite d, without supposing a field.

Consequently the doubling Lucas rungs are pairwise coprime (all are odd, and a common prime would be assigned different alpha). In the sequence 3,7,47,2207,4870847, the fifth rung is composite, but its two indicated factors 1087 and 4481 and their product all have the same exact alpha 64 and pi 128. No general primality pattern follows. Also the source's suggestion that the Legendre symbol alone fixes pi/alpha for arbitrary primes is incorrect: 11 and 41 both have (5/p)=+1, with ratios 1 and 2 respectively; 3 and 13 both have symbol −1 with ratios 2 and 4.

An auxiliary local check: for n=2^k with k≥1 and p an odd prime on the rung, p≠5. If 5 is a square mod p, the two eigenvalues are in the base field and at least one has order 4n, so p≡1 mod 4n. Otherwise an eigenvalue a is exchanged with its partner −a^(−1) under Frobenius, hence a^(p+1)=−1. Both eigenvalues have order 4n (their orders are equal under Frobenius), and p≡2n−1 mod 4n. These are necessary clock residues, not a test that a number in those classes occurs on the rung.

Independent replay: all 119 odd-divisor cases on L_n for n≤36 matched the matrix law by iterating the Fibonacci pair until first zero and first return. The statement is all orders.

Three fresh cross-lenses for the transfer: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) distinguishes an actual return from an order coincidence; [seven-translate unit inversion](https://github.com/eliottcassidy2000/math/commit/1c0dceecbd1b0710d040ac36fb305d4db0e5cc96) retains the unit condition before a geometric inference; [triangular prime-block pivots](https://github.com/eliottcassidy2000/math/commit/89125c95949668af60084c870aca7a1992f313dc) distinguish local residues from a global occurrence. The [clock-versus-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/README.md) separates the projective order from a fully marked return; the peer [signed one-eighth-table inventory](https://github.com/eliottcassidy2000/each-problem/commit/e017200317a307327b85471a8a01c433f1a2999c) likewise retains the return sign. Here odd powering of a scalar involution preserves that sign at every allowed odd divisor.

Next manifest index: 449.
