# S165: growing-rank Plancherel convergence and sharp chi-square threshold

Source [S165 uniform Plancherel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) proves fixed-r uniform O_r(n^-2) convergence of the slot-cover representation to S_r Plancherel. We remove the fixed-r restriction, give uniform total variation convergence for r=o(n^(2/3)), and prove this exponent is sharp for the stronger chi-square divergence. The strengthening uses the exact distribution of all character reads, not a union bound on empty slots.

For any n-vertex tournament T let F(r) be its ordered r-slot path-cover count, and V(r) the representation by permuting slots. Write D=F(r), m_lambda for multiplicities, d_lambda for irreducible dimensions. Let p_lambda=d_lambda m_lambda/D, pi_lambda=d_lambda²/r! (Plancherel).

Character is chi(sigma)=F(fix(sigma)), by the original slot argument. Exact orthogonality gives

    chi²(p||pi) = sum_lambda (p_lambda-pi_lambda)^2/pi_lambda
               = r! sum_lambda m_lambda²/D² - 1
               = sum_(sigma != identity) [F(fix(sigma))/F(r)]².

This also proves nonnegativity without summing individual worst-case character errors. Source S165's normalized slot inequality yields for a permutation moving j sites (j>=2)

    F(r-j)/F(r) <= product_{i=1}^j (r-i)/(n+r-i)
                 <= ((r-1)/(n+r-1))^j.

For j=r the ratio is zero (nonempty T). At most binom(r,j) j! <= r^j permutations move exactly j sites. Put

    eta = r ((r-1)/(n+r-1))².

If eta<1, the geometric sum starting at j=2 gives

    chi²(p||pi) <= eta²/(1-eta),
    TV(p,pi) <= eta / (2 sqrt(1-eta)).

The latter is Cauchy-Schwarz. This is O(r³/n²) for r=o(n^(2/3)), uniformly over all n-vertex tournaments. At fixed r it retains the original quadratic order, while for growing r it improves the elementary empty-slot union bound O(r⁴/n²). It applies also to any nonempty digraph whose slot counts are defined and satisfy the source cut inequality with positive denominator.

## Sharp chi-square scale

Let E denote the uniform labeled random tournament. Set A_r=E F(r)/E H. S165's averaged cover formula gives

    A_r = sum_(k>=1) binom(r,k) binom(n-1,k-1) 2^(k-1)
        = [z^(r-1)] (1+z)^r (1+2z)^(n-1).

For r>=2, put P=(1+z)^(r-1)(1+2z)^(n-1), so A_(r-1)=[z^(r-2)]P and A_r=[z^(r-1)]P+[z^(r-2)]P. If e_j are coefficients of a product of (1+w_i z), then (j+1)e_(j+1)<=e_j sum_i w_i by counting how each chosen set extends. Here sum weights=2n+r-3. Thus

    A_r/A_(r-1) <= (2n+2r-4)/(r-1),

and for r>=3

    E F(r-2)/E F(r) >= (r-1)(r-2)/[(2n+2r-4)(2n+2r-6)].

The ratio of expectations is an F(r)-weighted average of actual ratios F_T(r-2)/F_T(r), so some actual labeled tournament attains at least this bound. Its transposition contribution alone in the exact chi-square sum yields

    max_T chi²(p_T||pi) >= binom(r,2) *
          [(r-1)(r-2)/((2n+2r-4)(2n+2r-6))]^2.

For r->infty and r=o(n), this is asymptotic to r^6/(32 n^4). Hence for r~c n^(2/3), uniform chi-square convergence fails, and for n^(2/3)<<r<<n the extremal chi-square diverges. This proves the exponent 2/3 is sharp for uniform chi-square convergence in the growing-r, sublinear regime. It does NOT establish a matching lower TV bound: chi-square can be dominated by rare isotypic sectors.

A fixed-r check: at r=3 the only characters contributing are the three transpositions, giving chi²=3(H/F(3))² exactly; the source TV formula H/(2F(3)) is consistent with the upper Cauchy-Schwarz bound.

Cross-index: S152 orthogonal rank variance, S158 exact physical address distribution, S160 atomic length intervals separate scalar summaries from full decompositions. Peer S89 paired-path moments similarly use orthogonality in a different random-presentation ensemble, while S5930 robust pair-bank reads concern endpoint supports rather than these slot representations. No consequence for exact Hamilton-count coverage is asserted.
