# S6387: Exact split-torsion conditional Frobenius trace moment

Source: [chronological archive record](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/cullen_woodall_keller_torsion_rank_20261130/README.md), pinned 2026-11-30.

Status: proved in the stated model.

The source identifies the full split 2-torsion fiber with the cubic-root factor type; twisting preserves that fiber. Over F_q, char>3, uniformly choose a nonsingular short Weierstrass coefficient pair conditional on full split 2-torsion. The signed trace has mean zero by the fixed nonsquare twist involution, which permutes the class and negates every trace. Its second moment is exactly
E[a_q² | split]=q−3/(q−2).
Proof: for λ≠0,1 let a_λ=−∑_x χ(x(x−1)(x−λ)), with χ(0)=0. Every ordered distinct root triple is a unique affine transform of 0,1,λ; translating to depressed form is unique away from char3. Each split depressed cubic has six such orders, and each λ has q−1 scaling choices after imposing zero sum. Scaling by a nonzero d changes the trace by χ(d) and leaves the square intact. Thus the conditional second moment is the average over λ≠0,1. To compute it, use ∑_λ χ((x−λ)(y−λ))=q−1 if x=y and −1 otherwise, and ∑_xχ(x(x−1))=−1, ∑ squares=q−2. These elementary sums follow by the fractional-linear substitution for distinct roots. The sum over all λ of a_λ² is q(q−2)−1. The two singular values λ=0,1 each have squared trace 1 by direct character sum. Removing them gives q²−2q−3; divide by q−2. This proves a nontrivial local packet moment rather than assuming the fiber itself determines the signed trace or the global rank.
