# Elementary seed-damped positive-tilt trichotomy and global cycle rate (no inverse-mass estimates)

2026-12-25 Hadamard. Combines the [positive dynamic tilt](https://github.com/eliottcassidy2000/each-problem/commit/d77321960bd6a835a919069d3d9ed8b872af2cfe), [global fastest-cycle rate](https://github.com/eliottcassidy2000/each-problem/commit/6df7ac18108679186e9c36cbca7df794bf6fd3d3), and [Lagrange's seed damping](https://github.com/eliottcassidy2000/each-problem/commit/e76eb3a3a14b960f4ebc48848c9223eda8ae692f). Unlike the undamped reciprocal-difference formulas this is elementary and uses no analytic estimates from Plasma. It does not decide the conjecture.

On positive odd sites x>1 killed upon reaching 1, define h_s(x)=x^(-1-s), s>0, and A_eta with input factor alpha(x)^(-eta), eta>=0. Let m_n=A_eta^n h_s. Seed damping makes h_s summable before transport.

## 1. Finite-mass trichotomy using two exact observers

For eta=0, each retained input transports all its mass once. Hence

    ||m_n||_1 = sum_{x: no visit to 1 by odd date n} x^(-1-s).

By monotone convergence the limit equals the mass of all starts that never hit one. It is zero exactly if ordinary Collatz is true, since all even starts halve to an odd site. Moreover the contribution of x>R is bounded at all dates by R^(-s)/s, without any unproved mixing assumption. This is a direct bounded observer: it is not a proof that the limit is zero.

For eta>0 the following uniform polynomial bound holds along every nonrepeating segment of r odd departures. Sort its distinct values as x_(1)<...<x_(r). They are odd positive integers >1, so x_(j)>=2j+1. Therefore

    prod alpha(x_j)^(-eta)
      <= exp((eta/3) sum_{j=1}^r 1/(2j+1))
      <= C_eta (r+1)^(eta/6).                         (1)

This elementary bound substitutes for Plasma's uniform reciprocal correction bound, at the cost of a polynomial factor. If no extra cycle exists, all surviving paths are nonrepeating; thus ||A_eta^n h_s||_1 grows at most polynomially. If escape exists, a single escaping seed x contributes >=h_s(x)>0 at every date (the multiplier is >=1). If an extra cycle exists, its strictly positive amplification per lap yields exponential growth. The pair of observers
    a = lim ||A_0^n h_s||_1,
    b = limsup n^(-1) log ||A_eta^n h_s||_1
therefore separates the cases: a=0 iff Collatz true; a>0,b=0 iff escape without extra cycle; b>0 iff an extra cycle exists. When Collatz is true we make no specific assertion about b beyond b<=0; no hidden uniform hitting-time assumption is used.

## 2. Exact fastest-cycle spectral projection for the damped bank

If extra cycles exist define lambda_C=exp(eta*delta_C), delta_C=ell_C ln2/b_C-ln3, and lambda=maximum lambda_C. The finite attainment and rate gap follow from delta_C<=1/(3 min C), as in the undamped proof. Let lambda_2 be an upper bound <lambda for every other cycle rate and for 1; possible by that gap.

Set B=A_eta/lambda, and R the restriction of B to the finitely many maximizing cycles (block-diagonally similar to finite cyclic permutations). For a basis vector e_x whose orbit first enters a maximizing cycle at tau, define Qe_x=R^(-tau) B^tau e_x. If x never enters one, set Qe_x=0. Inverse powers of R are uniformly bounded (finite periodic matrix). By (1), the projection coefficients satisfy ||Qe_x||_1<=C(tau+1)^(eta/6)lambda^(-tau), uniformly bounded; hence Q is a bounded linear operator from l1 to the finite maximum-cycle subspace.

For n>=tau, B^n e_x=R^n Qe_x exactly. For n<tau, the difference is bounded by C[(n+1)^(eta/6)lambda^(-n)+(tau+1)^(eta/6)lambda^(-tau)], using (1). The supremum of this expression for tau>n is O((n+1)^(eta/6)lambda^(-n)), with constant depending only on lambda,eta. For origins entering a slower cycle, split a surviving path into nonrepeating prefix, complete laps, and a proper remaining lap. The two distinct segments cost at most a polynomial in n by (1), so ||B^n e_x||_1<=C(n+1)^(eta/3)(lambda_2/lambda)^n. The same bound covers paths never entering a cycle or eventually removed. Taking the supremum of l1 column sums gives the operator estimate

    ||B^n - R^n Q||_(1->1)
        <= C(n+1)^(eta/3) (lambda_2/lambda)^n.          (2)

This is a genuine geometric remainder with polynomial slack, independent of entry-time tails and with no inverse-mass source correction. In particular for the damped positive seed, lambda^(-n)m_n approaches R^n Q h_s, a finite nonnegative periodic profile. It is nonzero because seed weight is positive on the maximizing cycles themselves. Therefore b exists in the extra-cycle case and equals log lambda=eta max_C delta_C. The same periodic profile and rate persist for the difference A_eta^(n+1)h_s-A_eta^n h_s, whose normalized profile is R^n(lambda R-I)Qh_s; the matrix lambda R-I is invertible since R has all eigenvalues on the unit circle and lambda>1.

This proves the global maximum-cycle rate independently of both Tao's ternary estimate and the density existence theorem. The trade is explicit: seed damping changes the observer. In the escape-only case this method detects nonzero survivor mass but does not give the sharper finite nonzero *difference* limit of the undamped source decomposition.

## Archive connections

- [First-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) isolates the finite preperiod.
- [Separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguishes an exact lap ratio from a residue.
- [Tile diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8d483) motivates retaining entry phase rather than only a rate.

The remaining zero-mass statement still requires a bound on actual survivor sets. This is an elementary alternative diagnostic, not a Collatz proof.