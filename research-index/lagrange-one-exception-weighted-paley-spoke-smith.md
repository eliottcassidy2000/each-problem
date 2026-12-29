# One exceptional spoke moves only the marked Smith stage

For q=p^f=1 mod 4, complementary Paley rails and h=(q-1)/4, start with uniform positive weight w divisible by p. Use the [full uniform nonunit theorem](https://github.com/eliottcassidy2000/each-problem/commit/08b64b5954526219e3505413f41a082e700ac4c0), whose largest p-primary stage has exponent s+f, s=v_p(w). Change the weights to positive v_j with **all but at most one** v_j congruent to w modulo q; the marked exception may be arbitrary. Then every Smith stage stays as before except that formerly largest stage, which is replaced by the exponent

    v_p( sum_j v_j product_(l != j) (h+v_l) ).

For only one changed weight v, the scalar to value is simply (q-1)hw+qwv+hv (a factor (h+w)^(q-2) is a unit). The changed stage can become a unit or become smaller than some unaffected stages. This covers genuinely nonuniform low valuations, including q=81 and v_p(w)=1, without assuming the final exceptional weight is nonunit. If all v_j are p-nonunits the same valuation is v_p(sum_j v_j/(h+v_j)).

## A marked congruence block

Ground the full graph at any vertex and write L_0 for its nonsingular reduced symmetric Laplacian. Its p-local cokernel is the full p-primary critical group (each grounded vector is identified with its degree-zero extension). Let b_j be the truncated signed incidence of spoke j, and u_j=L_0^(-1)b_j. The uniform load equation on vertex coordinates gives the Green matrix

    b_i^T u_j = (delta_ij+c)/d,      c=h/(qw), d=h+w.

Indeed the opposite load yields potential difference (e_j+c1)/d. The centered second-layer potential is -A(e_j+c1)/(dq), and grounding only subtracts a common additive constant from the two shores. All coordinates of u_j have valuation at least -(f+s).

Mark i as the exceptional site, or any site if there is none. Put delta=(1+c)/d and e=u_i/delta. Then e is integral and b_i^T e=1. This splits the grounded R-module as Re ⊕ N with N=ker b_i^T. It is an orthogonal splitting for L_0, since L_0 e=b_i/delta. In this basis L_0=diag(delta^(-1),G). The stage on Re is exactly the uniform largest stage.

For each j let alpha_j=b_j^T e and beta_j denote the restriction of b_j to N. Then alpha_i=1, beta_i=0; for j!=i, alpha_j=c/(1+c) is integral. In the N-coordinates the vector G^(-1) beta_j is u_j-alpha_j u_i. Before grounding, its layer difference is

    (e_j-alpha_j e_i+alpha_j 1)/d      (j != i),

which is integral. Its centered second-layer potential is minus A times that difference divided by q. Thus G^(-1) beta_j has denominator at most q in the grounded lattice, and beta_l^T G^(-1) beta_j is integral (it is one coordinate of the integral layer difference). These two denominator statements are why the residue hypothesis uses q, not a generic determinant budget.

## Move the weights and eliminate

Write Delta_j=v_j-w. The new N-block is G'=G+sum_(j != i) Delta_j beta_j beta_j^T. We have G'=G M, where M=I+sum_(j != i) Delta_j (G^(-1)beta_j)beta_j^T is integral by q|Delta_j. The small determinant identity gives det M=det(I+diag(Delta_j) (beta_j^TG^(-1)beta_l)_(j,l != i)), a p-unit because that Gram matrix is integral and all Delta_j there are p-divisible. Thus G' is integrally equivalent to G. The new cross vector is b=sum_(j != i) Delta_j alpha_j beta_j, and G'^(-1)b is integral by the same denominator check. Clear the cross by an integral congruence. The exceptional change Delta_i affects only the remaining scalar, regardless of its valuation. The full determinant divided by det G' now determines that scalar's valuation. The multivariate [tree formula](https://github.com/eliottcassidy2000/each-problem/commit/75c77fb503a0fd447460ace6bdf80807de90cdf3) is q^(q-3) times the weighted sum in the theorem. For the uniform reference the same sum has exponent f+s, so det G has valuation f(q-3). Subtracting gives the stage claimed.

For one exception the new scalar is directly delta^(-1)+v-w; its denominator qw+h is a unit, giving the short polynomial formula without the tree identity. At q=81, w=3, changing just one spoke to 6 drops the former exponent 5 to 1, leaving the distinct exponent-3 and exponent-4 families intact. Direct p-adic elimination verified 15 profiles at q=9,25,81, with both one-spoke exceptions (including units) and several nontrivial changes divisible by q. The independent large-valuation heterogeneous theorem of Ramanujan and Heraclitus agrees here when all valuations are at least f. No arbitrary multiple lower-seam exceptions are claimed.

Archive lenses: [marked DRT Smith boundary lines](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) also split a load using an integral pairing; the [middle Hodge transporter](https://github.com/eliottcassidy2000/each-problem/commit/b1f6168) measures the centered lattice rather than treating it as an integral orthogonal summand; [complementary spoke transfer-current](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/lagrange-complementary-spoke-exchangeability-20261228.md) supplies the scalar-plus-all-ones response, while the proof here also needs the denominator bound for the actual vertex potentials.