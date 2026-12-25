# Transfer 551 — the plastic constant is a literal last-chord norm, and finite edits cost exponential norm

Source [KPS S105c](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b) connects small tournament constants to cyclotomic norms. We replace the numerical Phi_3 echoes with a concrete integer norm sequence from changing one physical chord type of the carousel. More generally every nonempty fixed bank of boundary chord-type reversals has an exponentially growing adjacency norm. These are circulant whole-orbit edits, not single physical arc reversals.

For odd n=2m+1 let T_n have step set {1,…,m−1,−m}, the interval with its last chord reversed. Write N_n=det A(T_n)/m, the nontrivial Fourier norm. Let α>1 be the plastic constant, the real root of X³−X−1. Then
\[
N_n=\operatorname{Res}(X^n-1,X^3+X^2-1)
=\sum_i \alpha_i^n-\sum_i \alpha_i^{-n},
\]
where α_i range over the three roots of X³−X−1. In particular N_n is a positive integer and
\[
N_n=\alpha^n(1+O(\alpha^{-n/2})).
\]
For d|n the corresponding integer resultant at d divides the one at n (in particular for odd divisors). The prime-order norm congruence N_p≡1 mod p is the special case already established by [535](https://github.com/eliottcassidy2000/each-problem/commit/c1e81a362791733f093100eac23ff0850aab570e). We do not claim that this chord flip minimizes all noncarousel norms; even the finite p=37 census has a lower different board.

Proof: use u=ζ_n^m at each nontrivial frequency. The interval sum θ=−1/(1+u). Flipping m changes it by u^(-1)−u, so relative Fourier factor f=1−(1+u)(u^(-1)−u)=u^(-1)(u³+u²−1). Multiplying over all nontrivial nth roots gives precisely the resultant, because the stock interval norm is one by [543](https://github.com/eliottcassidy2000/each-problem/commit/e77835b800e1062e105b3c8944039a7fd43b9e02), and both the added root value and monomial product at u=1 are one. The roots r_i of g=X³+X²−1 are α_i^(-1), with product 1. The product of g at the nth roots equals ∏(1−r_i^n)=Σ r_i^(-n)−Σ r_i^n. The plastic polynomial has one real root α>1 and a complex-conjugate pair of modulus α^(-1/2), proving the asymptotic. If d|n, each (1−r_i^d) divides (1−r_i^n) in the algebraic integers and the product quotient is a rational algebraic integer. The displayed sequence never vanishes since g has no roots of unity.

Exact replay by the two cubic Newton recurrences: a0=3,a1=0,a2=2, a_n=a_(n−2)+a_(n−3); r0=3,r1=−1,r2=1, r_n=−r_(n−1)+r_(n−3); N_n=a_n−r_n. Values through 41: [[3,"1"],[5,"1"],[7,"8"],[9,"19"],[11,"23"],[13,"27"],[15,"61"],[17,"137"],[19,"229"],[21,"344"],[23,"599"],[25,"1151"],[27,"2071"],[29,"3481"],[31,"5953"],[33,"10649"],[35,"19048"],[37,"33227"],[39,"57591"],[41,"101107"]]. These are exact integer Newton sums, not fitted exponential growth. Plastic appears as the Mahler measure of the perturbed physical group algebra polynomial, distinct from the unperturbed Fibonacci φ.

## General fixed boundary edits

Fix once and for all a nonempty finite set of chord-type flips at bounded distances from either end of {1,…,m}. For all sufficiently large odd n these are distinct steps. In the u-coordinate, their sum is a fixed antisymmetric Laurent polynomial q(u) with integer coefficients, q(u^(-1))=−q(u), because a step a fixed near the start has ζ^a=u^(-2a), while a=m−j near the end has ζ^a=u^(2j+1). Flipping replaces each exponent by its negative, so the added sum is of the form Σ(u^l−u^(-l)) with a fixed signed set of nonzero l. The start exponents have even magnitude and end exponents odd, so q≠0.

The relative factor is f(u)=1−(1+u)q(u), f(1)=1. On the unit circle away from −1, the ratio θ'=−1/(1+u)+q(u) has real part −1/2 (q purely imaginary). Hence f has no zeros on the unit circle, including −1 since f(−1)=1. Its Laurent resultant over the nth-root grid gives N_n exactly, as above. Writing f=u^k g(u) with g an integer polynomial with nonzero constant term, its root formula consequently gives
\[
N_n=\mathcal M(f)^n(1+O(\eta^n)),\quad 0<\eta<1,qquad
\mathcal M(f)=|\operatorname{lc}g|\prod_{g(r)=0}\max(1,|r|).
\]
All constants depend only on the fixed flip pattern. With no unit-circle roots, M(f)=1 for an integer polynomial with nonzero constant term would force g constant: otherwise all roots strictly inside the disk with leading coefficient ±1 would make its nonzero integer constant term have modulus <1. Thus only f=±u^k can have M=1 (since f(1)=1). But the antisymmetry imposes f(u)+u f(u^(-1))=1+u. For such a monomial this gives k=0 or1. The former forces q=0, the latter would give q=(1−u)/(1+u), which has a pole at −1 and is not Laurent polynomial. Hence every nonempty bounded boundary flip bank has M(f)>1. The norm penalty is genuinely exponential, with no need for a small-angle bound at selected frequencies. Any fixed finite collection of such patterns even has a uniform exponential gap, by taking the minimum of finitely many measures. This is not a uniform estimate for banks whose edit positions grow with n.

Three archive lenses: [Gabor tie-degree uncertainty](https://github.com/eliottcassidy2000/math/commit/bcf8bb6eff4e1281934291b740bbe0e819f02442) distinguishes named observations from a numerical entropy; [continuum 1/21 band](https://github.com/eliottcassidy2000/math/commit/53bf9e4b1e90b7ce4d180ffeed8a4497af3834de) motivates identifying an exact local constant instead of a fit; [variance-to-tail equivalence](https://github.com/eliottcassidy2000/math/commit/8fec435725ecb91416859766a467a1b8c31bd568) suggests charging the complete spectrum. Hardy's [two-arc saddle](https://github.com/eliottcassidy2000/each-problem/commit/058cc663f3675291e4139463823342f1b3fe8b8d) concerns individual arcs and H, while here the edit changes a whole cyclic connection type and N. The next target is moving chord banks: does any noninterval prime circulant have norm growing exponentially, or can growing-distance edits defeat every fixed Mahler measure? No H extremality or Fermat implication.
