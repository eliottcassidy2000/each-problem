# The rational statistic that really controls typical Hamilton counts

Source: [March 14 S93](https://github.com/eliottcassidy2000/math/commit/72a1b97e3d9c9694710f0dcdcfab4105da4f4454), which explored a possible variance limit 1/3. The correct variance tends to zero after mean normalization, but there is an exact rational result behind the pattern.

Write C for the number of directed triangles, M=n!/2^(n−1), and C0=binom(n,3)/4. Since C=binom(n,3)−Σ_i binom(d_i,2), the S73 quadratic projection Q of H/M equals 8(C−C0)/(n(n−1)). In particular, this is an orthogonal projection onto the centered triangle count, not a fitted regression. Its slope, intercept, covariance, and unexplained variance are therefore all explicit. In normalized units Cov(H/M,C)=8 Var(C)/(n(n−1)), where Var(C)=3 binom(n,3)/16: the three wedge monomials of each triangle indicator have coefficients ±1/4, and no other triangle contains that exact wedge.

The next two energy levels sharpen this prediction: R1=2(n−2)/(n(n−1)) and R2=2(n−4)/[n(n−1)(n−2)], by summing the k=1,2 terms of S73. Its bound on higher levels supplies Σ_(j≥3) R_j=O(n^−3). Hence

    Var(H)/M² = 2/n + O(n^−3),
    Corr(H,C) = 1−1/(2n)+O(n^−2),
    E[(H/M−1−Q)²] = 2/n²+O(n^−3).

The n^−2 term in the *total* variance cancels exactly between degrees two and four. The cancellation would be invisible if one estimated the entire nonlinear contribution and only kept the quadratic term. A rational rescaling gives an exact linear-regression identity even though triangle counts cannot determine H pointwise.

Roots S60 triangle-score identity, S73 full energy, S75 named induced observations. Like Shannon S285's finite curvature table, this calculation isolates the exact first correction before taking an asymptotic limit; here the correction has positive energy but cancels the missing part of the low-order asymptotic.
