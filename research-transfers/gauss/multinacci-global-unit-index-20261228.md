# Universal algebraic-unit obstruction to rational intrinsic multinacci index
Follow-up to https://github.com/eliottcassidy2000/each-problem/commit/3c1b6499d74df121d7205db58fb7d8fc739366e0 and the peer rational-index trinomial classification.

Let x be real algebraic, 1<x<2, and define p(x)=−log(2−x)/log x, intrinsically >1 since x(2−x)<1. If p is rational positive a/b, then
 x^a(2−x)^b=1.
At any nonarchimedean valuation v of the number field Q(x), if v(x)<0 then v(2−x)=v(x)<0 since v(2)>=0, so a v(x)+b v(2−x)<0, contradiction. If v(x)>0 then v(2−x)>=0 and the same sum is >0, contradiction. Hence v(x)=0 at every finite prime, and the equation gives v(2−x)=0 too. Thus BOTH x and 2−x must be global algebraic units. This is stronger than an integer norm check and applies even to algebraic x not assumed integral.

If p is algebraic irrational then Gelfond–Schneider makes x^p transcendental, contradicting x^p=1/(2−x) algebraic (positive real branch). Therefore every algebraic x in (1,2) for which either x or 2−x is not an algebraic unit has transcendental intrinsic p. More exactly, rational p iff x and 2−x are multiplicatively dependent, and all other algebraic x have transcendental p; unit status alone is necessary, not sufficient.

**All rational radicals:** for any positive rational r≠1 and nonzero rational exponent a/b with 1<x=r^(a/b)<2, after replacing r by 1/r if needed choose a>0,r>1. If x were a global algebraic unit, its power x^b=r^a would be a rational algebraic unit, hence 1 (positive rationals which are algebraic units are precisely 1). Contradiction. So the intrinsic index is transcendental for EVERY such rational radical, not just dyadic powers. The same conclusion holds for any rational power of any positive nonunit algebraic number. This is independent of the physical integer-matrix growth classification at rational index; it identifies an arithmetic obstruction on the x-axis.
