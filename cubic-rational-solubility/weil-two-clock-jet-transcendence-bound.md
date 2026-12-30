# Two-clock finite pivot jets admit an effective central lower bound

2026-12-30. Supplemental synthetic-L-function quantitative session. This extends Klein's single-clock finite pivot bound (https://github.com/eliottcassidy2000/each-problem/commit/d94f08512c201e5dcab17cddc782f7e2d48155d6) to *two multiplicatively independent clocks* using logarithmic forms with algebraic coefficients, not an algebraic-integrality assertion for powers of logarithms.

## 1. Exact central order from a symbolic homogeneous jet
Suppose F(z)=B^(-1) sum a_ij p^(-iz) q^(-jz), with p,q>=2 multiplicatively independent positive integers, nonnegative exponents, distinct monomials, B a positive integer, and nonzero algebraic-integer coefficients in a number field K of degree h with conjugates bounded in modulus by H>=1. Laurent monomials reduce to this case by a harmless nonvanishing factor. Let s be the number of monomials and define
  J_k(X,Y)=sum a_ij (iX+jY)^k.
Then kth Taylor coefficient is (-1)^k J_k(log p,log q)/(B k!). By Gelfond-Schneider, x=log p/log q is transcendental: rationality contradicts multiplicative independence, while algebraic irrational x would make q^x=p transcendental. Therefore a homogeneous polynomial J_k with algebraic coefficients has value zero at (log p,log q) iff it is identically zero. This is exact symbolic equality, including high-order derivatives. Distinct frequencies i log p+j log q are distinct by multiplicative independence, so the Vandermonde matrix on k=0,...,s-1 is invertible and some J_k is not identically zero. Compute each coefficient over K and let k be the first nonzero J_k. This is the actual central order, a bounded loop.

## 2. Explicit lower bound for the normalized leading coefficient
Let I=max(1,i+j over the input monomials), U=max(1,s H (2I)^k); this bounds all conjugates of each coefficient of J_k. Write P(X)=J_k(X,1) of degree ell<=k. Its leading coefficient c has absolute value >=U^(-(h-1)) by the field norm. Every root beta of P is algebraic of degree <=h ell over Q, and its usual minimal-polynomial height is bounded by
  B_root = 2^(h k) ((k+1)U)^h .
Indeed the norm polynomial over Q is integral with degree <=hk and coefficient l1 norm at most ((k+1)U)^h; an integral factor has Mahler measure no larger than that of the product and coefficient bound at most 2^degree times that measure. The root's primitive minimal polynomial divides the norm polynomial by Gauss's lemma. If ell=0 no root argument is needed.

For each complex root beta, apply Waldschmidt's explicit lower bound for linear forms in logarithms *with algebraic coefficients*, Theorem 1.1 of Simultaneous approximation of numbers connected with the exponential function (1978), https://doi.org/10.1017/S1446788700021443. The nonzero form is Lambda=log p-beta log q, nonzero by transcendence of x. With n=2 take D=max(1,hk), B'=max(2,B_root), A1=A2=exp(A) where A=max(3,p,q), E1=e. His conditions hold (the logarithms are the real branches), and his numerical C1(2)<=2^59 gives the deliberately coarse bound
  |Lambda| > exp(-T),   T=2^60 D^4 A^2 (B'+A+1)(A+1).
All parameters are integers. This is a direct overestimate of the logarithmic factors in the printed theorem. For k=0, use the field norm alone. Hence for k>=1 each |x-beta|>exp(-T)/q. As log q>1/2, the normalized leading coefficient c0 of F satisfies
  |c0| >= 2^(-k) U^(-(h-1)) (exp(-T)/q)^ell /(B k!).
Consequently the negative normalized real-determinant central log of u=2log|F| is bounded by
  2[ k+(h-1)U+k(T+q)+B+k! ],
using elementary integer upper bounds on logs. The order of u is 2k<=2(s-1). These are primitive-recursive numerical fences even if p,q and every coefficient field degree vary. The multiplicatively dependent case reduces to a single rational-clock substitution and is easier.

## 3. Price the finite block's L1 cost as well
For radius rho=1/4 the positive part u^+ is bounded pointwise by
  M=2 log max(1, s H p^I q^I/B),
and thus by integer M'=2 s H (pq)^I. Write gamma=2 log|c0| and a=2k. The subharmonic area-Jensen identity gives
  area_average(u) >= gamma + a(log rho-1/2).
Here the removed noncentral zero terms are nonnegative; singular logarithmic zeros are integrable. Therefore area_average(|u|)=2 area_average(u^+) - area_average(u) <= 2M' + max(0,-gamma)+2a (since -log(1/4)+1/2<2).
Thus the bounded central order, normalized central negative log, AND local L1 cost of this finite block are available, without individually separating its near-central zeros. Sum these on any finite supplied list of two-clock pivots for the one-sided Jensen interface.

## 4. Precise extensions and limitations
For arbitrarily many multiplicatively independent clocks, a nonzero first-order symbolic jet is a linear form in logs with algebraic coefficients, so Baker independence and an effective bound cover order 1. More generally if the first nonzero homogeneous jet factors into algebraic linear forms in the actual log-clock variables (and all lower jets vanish symbolically), bound each factor by the general n-clock version of Waldschmidt. This includes pivot products with known scalar or block-linear leading factors. It does not extend by mere polynomial factorization to >=3 independent clocks: a homogeneous polynomial in three log variables need not factor into linear forms, and the algebraic independence needed for exact zero detection in general is not established. The actual mixed global pivots of the synthetic source have not been shown to lie in the two-clock or factorized class, nor is the infinite even-pivot tail priced here. This is an explicit finite arithmetic interface, not a proof of a PR central higher-BSD leading coefficient or of cubic positive witnesses in general.

Sources/links: Klein's one-sided Jensen bound above; Gauss's actual chart budget https://github.com/eliottcassidy2000/each-problem/commit/328d8023c1315cff8a133f6955a4b66798bf7164 ; Waldschmidt's original Theorem 1.1 explicitly quantifies algebraic coefficients, unlike a rational-coefficient-only Matveev statement. Three archive lenses: https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 finite marked coefficient extraction; https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 height gaps beyond residues; https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114 finite Fredholm logarithms. The new lever is a literal *two-clock transcendence-measure* bound, not a guessed universal logarithm independence assumption.
