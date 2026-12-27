# Decimated tribonacci trace index

Source: [kind-pasteur S107h](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). Let f=x³−x²−x−1, roots λ₁,λ₂,λ₃, and S_k=sum λ_i^k. The exact trace sequence includes 7,21,131; these numerical identifications do not explain forbidden Hamilton counts. A stronger algebraic read is the full rank-three trace bank.

Let D(r,k)=det(S_{k+r(i+j)})_{i,j=0..2}, r≥1. By Vandermonde factorization and λ₁λ₂λ₃=1,
D(r,k)=prod_{i<j}(λ_j^r−λ_i^r)²=−44 I_r²,
where I_r is the signed determinant of the coordinate columns 1,τ^r,τ^{2r} in the integral order basis 1,τ,τ², τ the real root. This is independent of k. The unsigned index is [Z[τ]:Z[τ^r]]. The roots' powers are distinct: a collision of the two complex roots would imply their ratio is a root of unity, and transitivity of Galois on the irreducible cubic would send this to a ratio involving the real root with unequal absolute value. Thus I_r≠0. If r|s then Z[τ^s]⊆Z[τ^r], hence I_r divides I_s.

But this is NOT a strong divisibility sequence. At prime 757 the cubic splits into roots 417,494,604; their three ratio orders are 9,28,252 respectively. Thus 757 divides I_9 and I_28 but not I_1=1. This is a physical named-pair collision; the two decimation clocks collide different pairs. The rank defect can arise without any common clock divisor.

More generally for any odd p∤44, the roots lift to an unramified splitting extension. Write h_ij for the order of the reduced ratio λ_i/λ_j. The three pair contributions to v_p(I_r) are exactly zero unless h_ij|r, and otherwise v_p((λ_i/λ_j)^h_ij−1)+v_p(r/h_ij), by the usual binomial lifting in the unramified valuation ring. This retains the three different pair clocks before summing. For p=2,11 the discriminant itself is ramified and this particular argument is not asserted.

Exact test: multiply coordinate polynomials mod f to compute power vectors and their 2×2 minor; check D(r,k)=−44I_r² for 1≤r≤30,0≤k≤5 (180 exact checks). Signed I values for the first 18:
1:1, 2:-2, 3:1, 4:8, 5:-29, 6:34, 7:83, 8:-448, 9:757, 10:638, 11:-6523, 12:14552, 13:-729, 14:-88478, 15:255751, 16:-175616, 17:-1092727, 18:4195294.
The 757 residues and ratio orders were verified by modular powering. This extends the archive's trace/closed-walk observation to an integral Hankel rank certificate, analogous to the prior [tribonacci inverse equal-coordinate clock](https://github.com/eliottcassidy2000/each-problem/commit/44f5642249958c663563ef51245b403800892e0c). It does not show 7 and 21 are the only forbidden H values.