# Transfer 850 — critical Gamma face and the residue-filtered repair

Source: [klein 2026-07-20 S351](https://github.com/eliottcassidy2000/math/commit/cb2321786b2321804bd1d3e1974eaed43c9ea5a3). The archived small-root/logarithm identity is valid formally, but its factorial-domination step is not: the coefficients vary with m, and growing degree does not bound their ratios. For example r^(m-1)(r-m) has top coefficient 1 and Gamma mean zero. Here is a quantitative replacement on a two-vertex upper Newton face, including the critical deficit one.

## Theorem

Let Z be standard circular complex Gaussian, r=|Z|² exponential of mean one, u=Z/|Z|. Expand a finite polynomial in Z and its conjugate as
```
P = a r^(d+s p) u^p + b r^(d-s q) u^(-q)
    + sum_i c_i r^(d+s k_i-delta_i) u^(k_i),
p,q>0, a b != 0, d>0, delta_i >= 1.
```
All displayed monomials must be genuine polynomial monomials (the radial exponent j/2 and charge k obey j>=|k| and j=k mod 2). The real affine line is the supporting upper Newton face; only the two displayed endpoints lie on it. Put L=p+q, g=gcd(p,q), alpha=q/L, beta=p/L, theta_i=(q+k_i)/L. Fix logarithms of a,b for fractional powers. Define
```
B_m = Gamma(m+1)*Gamma(dm+1)*a^(alpha m)*b^(beta m)
      / (Gamma(alpha m+1)*Gamma(beta m+1)),
w_i = c_i (alpha/a)^theta_i (beta/b)^(1-theta_i) / d
      for delta_i=1,
F_h = sum_{n_i>=0, sum_i (q+k_i)n_i = h (mod L)}
      prod_i w_i^n_i/n_i!,
```
where the sum only uses critical terms delta_i=1. Then along each fixed residue q m=h modulo L,
```
E[P^m]/B_m -> F_h
F_h = (1/L) sum_{j=0}^{L-1} exp(-2pi i j h/L)
      * exp(sum_i w_i exp(2pi i j(q+k_i)/L)).
```
In particular:
* If all deficits exceed one, the ratio tends to 1 on multiples of L/g, with error O(m^(1-min delta_i)).
* If every critical charge is divisible by g (in particular if p,q are coprime), some accessible residue h has F_h != 0: the accessible residues are exactly gZ/L, and their sum equals exp(sum_i w_i) != 0. Thus infinitely many moments are nonzero. This is a two-sided nullcone exclusion even with complex coefficients.
* If unaligned critical terms are present, the same finite filter is a sufficient test if at least one accessible F_h is nonzero. No assertion is made when all those values vanish.

## Proof

For an off-face multiplicity vector n, j=sum n_i, the two endpoint multiplicities forced by length and charge zero are A=alpha m-sum theta_i n_i and B=beta m-sum(1-theta_i)n_i. They must be nonnegative integers; equivalently the integrality condition is sum(q+k_i)n_i=q m modulo L, plus nonnegativity. The radial exponent D=dm-sum delta_i n_i is an integer >=0 because charge zero. Angular integration kills every other monomial, and radial integration supplies Gamma(D+1). Dividing the multinomial contribution by B_m gives exactly
```
Gamma(alpha m+1)/Gamma(A+1) * Gamma(beta m+1)/Gamma(B+1)
* Gamma(D+1)/Gamma(dm+1)
* prod_i [ c_i a^(-theta_i) b^(-(1-theta_i)) ]^n_i/n_i!.
```
For fixed n the two endpoint ratios are asymptotic to (alpha m)^(sum theta_i n_i) and (beta m)^(sum(1-theta_i)n_i) by Stirling; the radial ratio is asymptotic to (dm)^(-sum delta_i n_i). Hence the term is asymptotic to m^(j-sum delta_i n_i) times the stated product. Terms with any strict deficit vanish.

For domination uniform in n: for x=alpha m or beta m and y>=0, convexity gives log Gamma(x+1)-log Gamma(y+1) <= (x-y) psi(x+1). Since psi(x+1)=log m+O(1), and |x-y|<=Cj, the product of both endpoint ratios is bounded by m^j C_1^j. For the radial term convexity of f(t)=log Gamma(t+1), f(0)=0 yields f(D)-f(dm) <= -(dm-D) f(dm)/(dm). Stirling bounds the ratio by (C_2/m)^(sum delta_i n_i). Coefficients and allowed deficits belong to a fixed finite bank, so the absolute contribution is <= C_3^j m^(j-sum delta_i n_i)/prod n_i!. It is dominated by a summable exponential series uniformly in m. For strict gaps the sum of all nonempty off-face terms is O(m^(1-min delta_i)), by the exponential series. Dominated convergence proves the limit on each residue, including all fractional alpha m offsets. The roots-of-unity expression is just the character filter for the congruence. For aligned critical charges all surviving congruences belong to the accessible subgroup; summing them removes the filter. This proves all claims.

## Sharp warning: the critical limit can cancel

Take P=Z³ Zbar + Z Zbar³ + 2 pi i Z Zbar, i.e. p=q=2,d=2,s=0,a=b=1. The third term has deficit 1 and w=i pi/2. Even m select even multiplicity j, giving F_0=cosh(i pi/2)=0; odd m select odd multiplicity, F_2=sinh(i pi/2)=i. The top contribution does NOT dominate on even m despite growing degree; the alternate residue channel proves non-nullcone. In particular the claimed archive bridge cannot be justified by consecutive factorial ratios alone. The exact finite ratios for even m=10,20,50,100,200 are approximately -0.0860960,-0.0410592,-0.0159857,-0.00792273,-0.00394409. Odd m=11,51,201 give i times 1.0575896,1.0121676,1.0030736. With strict deficit two and c=3 the even ratios converge to 1 as predicted.

Replay: expand a dictionary (charge, twice radial exponent)->integer coefficient by ordinary convolution m times; sum charge-zero coefficients times factorial(half radial exponent). For 100 exact controls m=2,4,...,20, c in {-5,-2,1,3,7}, deficit delta=1,2, this agrees with the explicit binomial formula, after normalization:
```
sum_{0<=j<=m, j even} ((m/2)!/((m-j)/2)!)^2
 * c^j/j! * (2m-delta*j)!/(2m)!.
```
The transcendental-c example was evaluated at 60-digit precision as an illustration, not as the proof.

## Three independent archive lenses

* [Reserved-label Newton cone](https://github.com/eliottcassidy2000/abstract-structures/commit/d020c85ce208d9aa4f49a6da2a1396adb449667e): count literal compulsory labels before gluing. Here the marked off-face multiplicities carry the multinomial cost; retaining only radial degree loses it.
* [63 sixth-carrier harmonic tolerance](https://github.com/eliottcassidy2000/numerology/commit/c41b1a43e06f93576e89583eb3293d3672ebc47f): a precise perturbative margin is stronger than assuming monotonicity. Here the actual margin is delta>1; at equality a Fourier filter replaces domination.
* [Klein S22 norm/gap separation](https://github.com/eliottcassidy2000/translations/commit/6057ac59f3b26ba5bc73dbf4bfa7be76a73b7930): equal algebraic norms can have very different minimum named modes. Likewise the total exponential is nonzero but one projected residue can vanish.
* Peer [multinacci finite-state classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798491435425909): choosing the intrinsically positive root need not choose the dominant conjugate. Here choosing the natural even moment subsequence need not choose a surviving residue. This is a structural parallel, not an implication between problems.

Scope: an explicit partial two-sided Gaussian nullcone theorem and an obstruction to the generic S351 argument. Faces with three or more leading supports, deficits below one, and unaligned critical filters with simultaneous zeros are not covered. No unrestricted Gaussian moment conjecture or other open problem is claimed proved here.
