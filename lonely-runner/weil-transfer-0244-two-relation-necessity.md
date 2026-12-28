# Transfer 244/5415 — a single relation is not enough

Pinned chronological index 4889, kind-pasteur July24 S143 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2820-from-kind-pasteur-2026-07-24-kps-s143-redirect-my-make-it.md). The archive reports its one-small-relation theorem (THM-2051/2085, height 57 in the latter) and corrects its prior failed product majorant. We retain that sharper one-relation localization, not claim to beat its height. Here is a complementary effective **two independent relations** theorem (with a much larger coefficient height).

For any fixed d≥2 and 0<h<1/4, there is an explicit H(d) such that every positive integer speed row v with no strict h-safe time has two rationally independent integer relations m·v=0, with |m_i|≤H(d). In particular among ordered speed rows in [1,X]^d, the hard rows number O_d(X^(d−2)), and the same holds within the distinct-speed rows. No proof that all of them escape is claimed.

## Uniform rank-one Haar lower bound

Let f(x)=max(0,1−4||x−1/2||) on R/Z. It is supported on the closed central half-circle, vanishes at its endpoints, and is positive only where ||x||>h. Its Fourier coefficients are c_l=(1/4)(−1)^l sinc²(πl/4), so c_0=1/4, |c_l|≤4/(π²l²) for l≠0, and Σ|c_l|=1 (evaluate at 1/2).

For any primitive integer m perpendicular to a positive vector, Haar measure on H_m={x:m·x=0 mod1} has a uniform positive product-f integral. Choose j maximizing M=|m_j|. The other coordinates are independent uniform; conditionally, x_j is uniform on M equally spaced points.

If M≥8, put every other x_i in [3/8,5/8]. At least floor(M/4)≥M/8 of the possible x_j also lie there, regardless of the others. Thus the integral is at least 4^(−(d−1)) · (1/8) · 2^(−d).

If M≤7, choose x_i^0=1/2+sgn(m_i) δ, with δ chosen to make m·x^0 integral and |δ|≤1/(2 Σ|m_i|). When Σ|m_i|=2 the mixed-sign relation has zero sum and δ=0; otherwise |δ|≤1/6. Put all other coordinates in the intervals |x_i−x_i^0|<1/(48d). One of the M conditional branches moves x_j from x_j^0 by at most Σ_(i≠j)|m_i|/(48dM)<1/48, so all coordinates lie in [5/16,11/16] and f≥1/4. The integral is at least (24d)^(−(d−1)) · (1/7) · 4^(−d).

Let B_d be the smaller of these two explicit bounds and 4^(−d) (the full-torus integral). All rank-zero or rank-one subtori encountered above have integral at least B_d.

## Finite relation bank

Truncate each Fourier series to |l|≤H. The absolute coefficient mass omitted from the d-fold product is at most 8d/(π² H), by the telescoping product of absolute coefficient sums (each ≤1). Choose e.g. integer H>16d/B_d.

If the space spanned by all relations m·v=0 in the coefficient box [−H,H]^d has rank at most 1, its relation bank agrees exactly with the characters of a full torus or the primitive rank-one H_m in that box. Indeed the full exact kernel lattice is saturated, so every lattice point on that line is a relation. Integration of the truncated product along t↦tv and over that torus therefore agrees. The true integrals differ by at most 16d/(π²H)<B_d. The speed-line integral is strictly positive, which proves a strict h-safe time.

Finally the finite list of independent pair templates has at most (2H+1)^(2d) entries. For every pair, some 2×2 coefficient minor is nonzero, so specifying the remaining d−2 integer speeds determines at most one pair of speeds. Thus there are at most (2H+1)^(2d) X^(d−2) hard rows.

The bound is intentionally coarse and does not replace the archive's height-57 result. It shows a rank-two rather than rank-one localization for all fixed h<1/4, including the 13-speed threshold 3/41, without a claim that all relation templates are eliminated. It is global, not a local cover theorem for arbitrary intervals.
