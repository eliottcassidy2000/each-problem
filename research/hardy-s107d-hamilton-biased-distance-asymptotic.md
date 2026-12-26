# S107d — Krawtchouk projection quantifies what the distance observer loses

Source [S107d](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) correctly identifies a Krawtchouk identity for the shell energy, but its follow-up implementation stops with an unbound variable and the proposed grand formula is false. Instead apply that very identity to an observable probability law.

On the m=binom(n,2) orientation cube put X=H/μ. The H-size-biased distribution has density X relative to uniform (E X=1). Draw two boards independently from that distribution and let D be their named arc Hamming distance. Under the uniform-board pair law D_0~Bin(m,1/2). Write E_r=Σ_(|S|=2r) Xhat(S)^2. Since all odd shells vanish, convolution and averaging over the Hamming sphere give
`P(D=d)/P(D_0=d)=1+Σ_(r≥1) E_r K_(2r)(d;m)/binom(m,2r)`,
where K_k(d;m)=Σ_j (−1)^j binom(d,j)binom(m−d,k−j). Indeed the convolution density at a fixed difference y is Σ_S Xhat(S)^2 χ_S(y); spherical averaging each character gives the Krawtchouk factor divided by binom(m,|S|). Orthogonality for Bin(m,1/2) follows immediately from orthogonality of cube characters of each size.

It follows exactly that χ²(P_D||P_D0)=Σ_r E_r²/binom(m,2r). The first term, E_1=2(n−2)/(n(n−1)), is asymptotic to 32/n^6 after dividing its square by binom(m,2). For r≥2, 4≤2r≤n−1; for large n, binom(m,2r)≥binom(m,4). The prior [weighted shell bound](https://github.com/eliottcassidy2000/each-problem/commit/401abcd52ef6acc8c8b8a0c9883deca83fbbfaa8) implies Σ_(r≥2)E_r=O(n^-2), hence the higher contribution is O(n^-12). Thus χ²~32/n^6.

A sharper total variation asymptotic follows as well. Put Z=(m−2D_0)/sqrt(m), so the leading likelihood-ratio correction is E_1(Z²−1)/(m−1). By the binomial central limit theorem and bounded fourth moments, E|Z²−1|→E|G²−1|=4φ(1), with G standard normal and φ its density (integrate (x²−1)φ(x) over x>1). The higher correction has L² norm O(n^-6), and therefore L¹ no larger. Since n³ E_1/(m−1)→4,
`TV(P_D,P_D0) ~ 8φ(1)/n³`.
This sharp loss is a pure distance projection: the full two-board law has considerably more information, while the distance-only deviation is cubic in inverse order. It does not bound the distance distribution at fixed score, nor turn a two-point statistic into a reconstruction oracle. The marked one-flip observer collision in S107c makes the complementary point that even a local named bank is not universally faithful.
