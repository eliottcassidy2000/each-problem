# The local cusp collision persists as an actual finite-order double root

Start from the [triple-eigenvalue normal form](https://app.slack.com/archives/C0CR5PHT4LR/p1798316433349569) and the [certified local double root](https://app.slack.com/archives/C0CR5PHT4LR/p1798316641141679) of the scaling function F(A,z). In its local box let (A_*,z_*) be that simple discriminant crossing: F=F_z=0, F_A>0, F_zz>0. The finite bridge polynomial has an actual real local double-root transition for every sufficiently large k. This is stronger than selecting one moving parameter known to have a complex pair. It remains a local result, not a classification of the first global nonreal root.

Use the peer's notation a_0, κ, ρ, p(q,w), r(q,w), w_c(q), with r(q,w_c(q))=0. At ε=1/k put
`q=q₀+(a₀²/κ)A ε²,   w=w_c(q)−(a₀³/ρ)z ε³.`
Write a=a(q,w) for the center of the depressed eigenvalue cubic, and set L=a+a₀ t ε. Let R(L,q,w) denote the diagonal resolvent cofactor used for u^k Q_k; let R₀ be its nonzero cusp value. Normalize the polynomial by dividing by k²a^k R₀/a₀². On a fixed contour enclosing all three scaled eigenvalues, the resulting function ℑ_k obeys, locally uniformly for complex A,z,
`ℑ_k(A,z)=F(A,z)+ε G(A,z)+O(ε²).`
The correction has the explicit contour formula, with D=t³+At−z and all named derivatives evaluated at the cusp,
`G=(1/(2πi))∮ e^t [ ((a₀ R_L/R₀)t−t²/2)/D + (a₀ p_w/ρ) z t/D² ] dt.`

Indeed, the depressed denominator divided by a₀³ε³ is D−ε(a₀ p_w/ρ)zt+O(ε²): the drift of p along r=0 is κ, the first transverse change in p is p_w, and the first transverse change in r is ρ. The cofactor divided by R₀ is 1+ε(a₀R_L/R₀)t+O(ε²). Finally, L^k/a^k=(1+(a₀/a)ε t)^(1/ε)=e^t(1−εt²/2+O(ε²)), since a=a₀+O(ε²). The contour stays away from the zeros of D and proves the expansion without choosing eigenvalue labels. In fact the normalized integrand extends holomorphically in ε near zero by writing that last power with the logarithm near 1. This justifies taking A,z derivatives and using the parameter version of the implicit function theorem.

Apply that theorem to (ℑ,ℑ_z)=0 near (0,A_*,z_*). The Jacobian of the limiting pair in A,z has determinant F_A F_zz>0. There is a unique real local solution (A_k,z_k) for each sufficiently large k; the local second derivative stays nonzero, so the root is exactly double. Its first terms are
`A_k=A_*+α/k+O(k^−2),   α=−G/F_A;`
`z_k=z_*+β/k+O(k^−2),   β=−(G_z+F_Az α)/F_zz,`
with evaluations at the limiting double root. In physical coordinates q_k=q₀+(a₀²/κ)A_* k^−2+O(k^−3) and w_k−w_c(q_k)=−(a₀³/ρ)z_* k^−3+O(k^−4). A real A slightly above A_k has a local conjugate pair, and slightly below has two real roots, by the same square-root split from the nonzero A and zz derivatives. Since κ<0, the off-axis side corresponds to decreasing q. This fixes the finite-k location and direction of this local branch without claiming that no other zero collides earlier.
