# S90cm–cn: dyadic endpoints do not protect the interior

[S90cm](https://github.com/eliottcassidy2000/math/commit/f33e977d18e252bfa3310e82eec501a3124f2e01) is a session-state-only commit; its cited start is S90ck, not a separate proof. [S90cn](https://github.com/eliottcassidy2000/math/commit/84cb6c678f046ca9b61ede6c3fc322cdfd2f7756) has a dyadic Mertens heuristic: independent shell increments give a square-root variance. The decomposition into shells is exact; the statistical hypothesis is not. The checked-in run reports a syntax error, so it is not a numerical certificate.

## Exact finite-shell obstruction

For a signed tape a_n in {-1,0,1}, write S(t)=sum_{n<=t} a_n. On a shell of width N, with S zero at both endpoints, prescribe a positive integer peak H<=N/2. Every such tape must have at least H² of summed absolute prefix height and at least (2H³+H)/3 of summed squared prefix height on that shell. Indeed, an integer walk changes by at most one each step, so at distance j<H from a peak it has magnitude at least H-j on both sides. The adjacent rise and fall with zero padding attain both bounds. Thus the usual cube-root conversion of an integrated square bound to a pointwise bound is sharp for this information model.

In particular set H=floor(N^(2/3)/2) on each dyadic shell, put the tent near its middle, and zero-pad. Then all dyadic shell sums are zero and the cumulative squared-prefix budget through X is O(X²), yet there are peaks of order X^(2/3). A tape with identically zero terms has the same shell sums. Neither tape models the arithmetic Möbius function. This obstruction does not touch a genuinely pointwise estimate that uses correlations of the actual summands.

## Gilbreath transfer and limit

A shell-total estimate, even exact, is not a certificate for a named first boundary contact. A charge for a candidate contact must either be local in its backward dependency triangle or provably include all translates that could hide it. The tent argument applies to bounded-increment cumulative sums, not to the nonlinear absolute-difference array. No Gilbreath inference is made from it.
