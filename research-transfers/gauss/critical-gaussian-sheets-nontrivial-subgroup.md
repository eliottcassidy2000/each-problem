# Any two or more accessible sheets suffice on the Gaussian factorial boundary

This extends the [mixed-trinomial critical endpoint analysis](https://github.com/eliottcassidy2000/each-problem/commit/2cd44ab328021ecbc45b87433411a675d78e340c) at Δ=r. Write d=gcd(c/gcd(c,g),r) in that paper's notation. The accessible indices are precisely h=0,d,...,r-d. If d<r, at least one accessible leading constant is nonzero for every λ!=0. No finite correction depth is needed even when the accessible subgroup is proper. If d=r, the argument gives no new higher-r result (the known r=2 correction is untouched).

Define E_d(z)=Σ_(j>=0) z^(dj)/(dj)!. The crucial fact is: every zero of E_d satisfies z^d<0 on the real line. Here is an elementary root-preserving proof. For a>0 the multiplier that divides the nth coefficient by (a)_n preserves real nonpositive roots of polynomials with nonnegative coefficients. Indeed
```
1/(a)_n = lim_(M→∞) M^(-n) product_(j=0)^(M-1) (1+n/(a+j)),
```
since the finite product is (a+M)_n/(a)_n. Each factor is the operator 1+x(d/dx)/(a+j). On a polynomial with simple negative roots its values at those roots alternate in sign and have opposite sign at the largest root and at zero. This finds all its roots on the negative axis. Approximation handles repeated roots and roots at zero. Scaling the variable and taking the coefficient limit preserve the property. Apply these multipliers for a=1/d,...,(d-1)/d to (1+x/M)^M and let M→∞. Local uniform convergence follows from the coefficient bound 1/n! and boundedness of each sequence 1/(a)_n. The limit is Σ x^n/[n! product_(i=1)^(d-1)(i/d)_n] = E_d(d·x^(1/d)), interpreted by its power series. By Hurwitz off the negative real axis the limit has no zeros there; it is 1 at zero. The d=1 case is exp and has no zeros.

Now fix z^r=λ. Grouping the series by n mod r gives
```
E_d(z) = sum_(h=0,d,...,r-d) z^h F_(r,h)(λ)/h!,
F_(r,h)(λ) = h! sum_(j>=0) λ^j/(h+rj)!.
```
If all accessible leading constants vanished, the same identity would give E_d(ω z)=0 for every rth root of unity ω. But z^d and (ω z)^d cannot both be negative real when ω^d!=1, which is possible whenever d<r. Thus some accessible arithmetic progression already has a nonzero leading limit, exactly in the normalization of the source. This proof works for any r and any divisor d<r, with no assumption that the leading constants are distinct, and no analyticity assertion about the full unnormalized moment sequence.

Three archive parallels: [loose-stratum calibration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13941-L13946), [one active killer shifts the witness](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L28622-L28627), and [named observer branch vs. global threshold](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58190-L58195). This is an endpoint theorem for restricted Gaussian moments, not a proof of the general Gaussian Moment or Jacobian conjectures.
