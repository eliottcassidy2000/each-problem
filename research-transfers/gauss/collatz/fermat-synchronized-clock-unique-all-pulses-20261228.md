# Complete synchronized-clock uniqueness for the cooled Mersenne family (j>=5)
Status: all-pulse exclusion at the SAME literal accelerated step and total-halving clock. Not general smaller-seed exclusion or Collatz.

This closes the multi-pulse case left by the peer's one/two pulse exclusions: https://app.slack.com/archives/C0CR5PHT4LR/p1798481379303989 . Put n=2^j, J=j+2. Original valuation word has n-1 ones then J+1; total E=n+J and target P_j=(3^n-1)/2^(j+2). Any other positive valuation word with same n,E moves m<=J excess halvings into s distinct positions 1<=ell_1<...<ell_s<n. Let B_i be cumulative moved excess just after i, and Delta_i=2^(B_ell_i)-2^(B_(ell_i-1))>0. Their sum is 2^m-1. Difference in affine numerator from the original is
D=sum_i Delta_i 2^ell_i (3^(n-ell_i)-2^(n-ell_i)).
Since target and total E agree, integer initial seeds require 3^n|D. This D>0, so every alternative would give a smaller source, but we show no such word exists.

**First and last positions.** Divide D by 2^ell_1: it is positive <(2^m-1)3^(n-ell_1). Thus ell_1<m log_3 2. Let d=n-ell_s>=1. Reducing D mod3^d yields -(2^m-1)2^n, so d<=v3(2^m-1)<m log_3 2. In particular m must be even.

**Gap lemma.** For consecutive pulse sites ell_i,ell_(i+1) with gap G, reduce D mod3^(n-ell_i) and divide the remaining expression by the invertible power 2^ell_(i+1). The integer
F=sum_(h>i) Delta_h 2^(ell_h-ell_(i+1))3^(n-ell_h) -(2^m-1)2^(n-ell_(i+1))
must be divisible by 3^(n-ell_i). Both nonnegative terms being subtracted are each <2^m*3^(n-ell_(i+1)), hence |F| below that bound. If G>=m log_3 2, necessarily F=0.
Divide the equality by 2^(n-ell_(i+1)): sum_(h>i) Delta_h(3/2)^(n-ell_h)=2^m-1. Every exponent >=1, so
(3/2)(2^m-2^(B_ell_i))<=2^m-1.
This forces m-B_ell_i=1 (if >=2, (3/2)(1-1/4)>1). Consequently exactly one pulse of size one remains, with Delta=2^(m-1), and writing d=n-ell_s gives 2^(m-1)3^d=(2^m-1)2^d. Comparing 2-adic valuations forces d=m-1; then 3^(m-1)=2^m-1. For m>=2 only m=2 is possible (strict 3^(m-1)>2^m-1 for m>=3 by induction), d=1. The early amount B=1 means exactly one earlier pulse of size1. After cancellation of F, D=2^ell_1 3^(n-ell_1), not divisible by 3^n. Contradiction. Thus no large internal gap is possible.

Every one of the s+1 positive intervals in the decomposition n=ell_1+sum gaps+d is <m log_3 2. Therefore n<(s+1)m log_3 2<=(m+1)m log_3 2<=(J+1)J log_3 2. For j>=6 this is impossible: base n=64 >72 log_3 2 (~45.43), and doubling n outgrows the ratio (j+4)/(j+2)<2 of the right sides. For j=5, J=7 and m even implies m<=6, and the bound n<42 log_3 2<27 contradicts n=32. The original all-late word is unique. We also obtain a general necessary inequality n<(m+1)m log_3 2 for any possible alternative synchronized clock of this shape (all n and J), with m even. This is a quadratic budget, not a restriction on different clocks or earlier joins.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675 valuation carry budget; https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac distinct Lucas/Mersenne returns; https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261 varying restriction kernels. The key new step is the late cluster equality: a gap forces all but one extra halving to be before it, hence reduces to the exact two-pulse cancellation. No finite census is needed.
