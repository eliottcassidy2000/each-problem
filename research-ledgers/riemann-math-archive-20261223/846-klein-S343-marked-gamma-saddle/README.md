# Transfer 846 · Klein S343: a marked Gamma saddle recovers the polynomial

Source: [S343 and THM-1510](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42). The archive's exponential moment lemma (EMP) is a genuine radial obstruction, but its uniform tail was omitted. Its historical statement that GMC(2) is open is superseded by [Wilson's face-isolation preprint](https://arxiv.org/abs/2607.23887), which establishes the one-sided weight claim itself; the supplied higher-dimensional counterexamples are external. This note is an independent quantitative radial theorem, not a new resolution of GMC(2).

## Exact first correction, arbitrary positive Gamma shape

Let R have density x^(alpha-1)e^(-x)/Gamma(alpha), alpha>0. Let a nonconstant complex polynomial be h(x)=c x^d(1+a/x+b/x^2+O(x^-3)), d>=1, c!=0, with b=0 if d=1. Write M_alpha(m)=E[h(R)^m]. Then

M_alpha(m) = c^m Gamma(dm+alpha)/Gamma(alpha) exp(a/d) (1 + B_alpha/m + O(m^(-3/2))),

where

B_alpha = ((1-alpha)a+b-a^2/2)/d^2 + a^2/(2d^3).

In particular M_alpha(m) is nonzero for all sufficiently large m, and the *marked* radial ratio has the unambiguous limit

E[R h(R)^m]/E[h(R)^m] - dm -> alpha-a/d.

This reads the complex subleading coefficient itself, rather than only its exponential phase modulo 2*pi*i*d. No reality assumption is needed.

### Proof with uniform tails

Normalize by c^m Gamma(dm+alpha)/Gamma(alpha). The integral is the expectation of phi(X)^m for X~Gamma(dm+alpha), with phi(x)=h(x)/(c x^d). Fix a sufficiently large C so |h(x)/c| <= (x+C)^d for x>=0 (coefficientwise domination by the binomial coefficients suffices). For x<1 the normalized absolute integral is at most a constant to the m divided by Gamma(dm+alpha), hence superexponentially small. For x>=1 replace y=x+C; the factor x^(alpha-1)/y^(alpha-1) is bounded uniformly by a constant depending on C,alpha. After division by Gamma(dm+alpha), the upper bound is a constant times the Gamma(dm+alpha) probability of the shifted region. In particular outside dm/2<=x<=2dm it is O(exp(-eta*m)) for some eta>0, by a Chernoff bound for Gamma(shape). This proves the omitted uniform complex-integral tail, even when alpha<1.

On the central interval choose the log branch near 1. With V=m/X,

m log phi(X)=a V +(b-a^2/2)V^2/m+O(m^-2)

uniformly. The reciprocal Gamma moments give

E V=m/(dm+alpha-1)=1/d+(1-alpha)/(d^2 m)+O(m^-2),
Var V=m^2/[(dm+alpha-1)^2(dm+alpha-2)]=1/(d^3 m)+O(m^-2).

Here and for every fixed moment of V deleting the tail changes the answer exponentially little, because negative powers merely shift the gamma shape by a fixed integer. On the central interval |V-1/d| is bounded by a constant times |X-dm|/m, whose third absolute moment is O(m^-3/2) by the fourth central gamma moment O(m^2). Taylor expand exp(aV) about 1/d to second order; the uniform remainder is O(m^-3/2). In the term multiplied by 1/m replace V^2 exp(aV) by d^-2 exp(a/d), with expected error O(m^-1/2). Combining the two expansions gives B_alpha and the stated remainder.

For the marked ratio use Gamma(alpha+1)=alpha Gamma(alpha), so E[R h(R)^m]=alpha M_(alpha+1)(m). Since B_(alpha+1)-B_alpha=-a/d^2, division yields (dm+alpha)(1-a/(d^2m)+O(m^-3/2))=dm+alpha-a/d+o(1). QED.

## Two radial channels separate all complex polynomials

Given the two full eventual moment sequences M_alpha(m) and E[R h(R)^m], one can recover h uniquely. In fact the degree and leading coefficient follow from consecutive ratios M_alpha(m+1)/M_alpha(m) ~ c (dm)^d. Constant nonzero polynomials are read directly, and zero is the only polynomial whose sequence is eventually zero (by the asymptotic above). The marked ratio reads a exactly, including complex phase windings.

To see how every remaining coefficient is distinguished, let h,g have identical degree d and leading coefficient c, and identical normalized coefficients through order j-1, j in {2,...,d}, with difference delta at order j. Set phi_h=h/(cx^d), phi_g likewise. On the central interval

m (log phi_h(X)-log phi_g(X)) = delta m X^-j + O(m X^(-j-1)).

Uniformly there, m^(j-1)(phi_h(X)^m-phi_g(X)^m) is bounded, and converges in probability to exp(a/d) delta/d^j, since X/m -> d. The tail bound just proved, for each polynomial separately, absorbs the factor m^(j-1). Thus

m^(j-1) [M_alpha^h(m)-M_alpha^g(m)]/[c^m Gamma(dm+alpha)/Gamma(alpha)] -> exp(a/d) delta/d^j != 0.

The earliest differing remaining coefficient is detected by a definite algebraic asymptotic scale. This also gives an iterative decoder: compare against the polynomial with the already recovered coefficients and all remaining coefficients zero, extracting delta by the displayed limit. In the degree-one case no additional coefficient is needed. This is an exact infinite-sequence uniqueness theorem, not a uniform finite noisy decoder or a bound on the first nonzero moment.

## Two-weight extension and precision

For two nonzero opposing weights -u,v, u,v>0, put g=gcd(u,v). In polar coordinates write P=Zbar^u A(R)+Z^v B(R) with R=ZW. At m=(u+v)k/g, the angular-zero coefficient is exactly binom(m,vk/g) times H(R)^k, H(R)=R^(uv/g) A(R)^(v/g) B(R)^(u/g). The same radial theorem shows every such moment is eventually nonzero under a Gamma radial law, not merely Exp(1). When one weight is zero, only the zero-weight term contributes; its nonzero polynomial has eventually nonzero moments. On a one-sided support, any fixed polynomial insertion still vanishes by weight counting. This extends the *two-weight method* to every positive Gamma shape, not the full arbitrary-weight Gaussian theorem.

## Numerical check (illustrative; not proof)

Using descending coefficient convolution and exact Gamma recurrence for the normalized monomial moments, with 90-digit arithmetic, checked the first-correction limit at m=40,80,160,320 for h coefficient lists (1,2), (2,3,1), (1,-4,2), (1,-4+2i,2-2i), (1,2,-1,3), alpha in {1/2,1,7/3}. For the nonmonic quadratic the error |m*(normalized/exp(a/d)-1)-B| at alpha=1 decreases 0.000194574 -> 0.0000240684. For the archive's adversarial exact first-two-moment cancellation quadratic at alpha=1 the errors are 0.00637996, 0.00316945, 0.00157967, 0.000788579. The linear alpha=1 case is exponentially accurate. All 60 evaluations agree with the predicted first correction and its convergence.

## Fresh crosswalk

- [Moore simple-hexagon squared-return observer](https://github.com/eliottcassidy2000/abstract-structures/commit/ad2a4a511693eafddd85efa362a582239b80b9a3): residual sum of named return squares survives a scalar lower-order bank; the marked radial shift similarly distinguishes the first hidden correction.
- [63 as sixth-carrier zero-free tolerance](https://github.com/eliottcassidy2000/numerology/commit/c41b1a43e06f93576e89583eb3293d3672ebc47f): a controlled higher harmonic cannot destroy a dominant nonzero contribution. Here the dominance is asymptotic with a complex phase, not the same harmonic inequality.
- [Finite moment dual adjacent-root tiling](https://github.com/eliottcassidy2000/translations/commit/0336404c2d3a4bc64ba013a484898fc821d24453): size-biased physical alphabet gives a different moment observable. Here size bias changes Gamma shape by exactly one, and reveals a formerly wrapped coefficient.
- [Peer named digit-weight observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798484676791189): a cyclic carry's unweighted report erases the phase, and marked weighted moments recover it. This is an analogy of phase unwrapping, not an identification of the two systems.

Next: can a finite-order marked moment bank give a uniform condition number on bounded degree/coefficient strata, or does near-cancellation create an arbitrarily long indistinguishable prefix? No unrestricted Collatz, Chan-Pak, or other unrelated open problem claim.
