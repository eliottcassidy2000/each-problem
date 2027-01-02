# Strict carousel-founder lex-power ladder and its fifth-order correction

2027-01-02. Extends [Euler's carousel founder asymptotic](https://app.slack.com/archives/C0CR5PHT4LR/p1798855979788989) after our [S76 exact fractal limit](https://github.com/eliottcassidy2000/each-problem/commit/6bbd0a243abac78448dd05c158e3af689190ea59). This relies on the earlier [regular determinant specialization of Divoux–Wang Proposition 5.1](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). All corrections below are for the LIMIT as the lex power height goes to infinity, then founder order b grows; not a finite-H error bound.

## Closed finite-founder determinant

Let b odd >=3, theta_j=(2j-1)pi/(2b), 1<=j<=(b-1)/2, sigma_j=cot(theta_j)/b (normalized positive skew modes). Put s=t/b. The elementary polynomial identity

prod_j(1+s² cot² theta_j)=((1+s)^b+(1-s)^b)/2

follows by its roots ±i tan(theta_j) and constant term 1 (b odd makes the degree b-1). Replacing s by i*s for the denominator gives, for |t|<=1,

P_b(t)=prod_j (1+t²sigma_j²)/(1-t²sigma_j²)
 = [(1-s²)/(1+s²)]^(b/2) cosh(b artanh s)/cos(b arctan s).

Block-constant decomposition at each lex level gives L_b=prod_(ell>=0) P_b(b^-ell)^(b^ell). Equivalently log L_b=2 sum_(r>=1 odd) S_r(b)/(r(1-b^(1-2r))), with S_r=sum sigma_j^(2r). The linear r1 term is exactly 1 for every odd b by Frobenius norm.

## Strict monotonicity, not merely asymptotic

For r>=3 extend S_r(b) piecewise smoothly to real b>=3 by including indices 2j-1<b; a new term is zero at its entrance. For every already positive sigma_j, log derivative with respect to b is

sigma'_j/sigma_j = [2 theta_j/sin(2 theta_j)-1]/b >= pi²/(6b³).

Indeed x/sin x>=1+x²/6 for 0<x<pi: sin x<=x-x³/6+x⁵/120 by the alternating Taylor remainder, and multiplying the latter polynomial divided by x by (1+x²/6) gives 1+x⁴(x²-14)/720<=1. Since theta_j>=pi/(2b), the bound follows. Hence S'_r/S_r>=r pi²/(3b³). Meanwhile the positive log derivative of 1-b^(1-2r) is (2r-1)b^(-2r)/(1-b^(1-2r)), strictly smaller because b>=3,r>=3. Indeed after dividing by r/b³ it is <=2 b^-3/(1-b^-5)<pi²/3.

It follows that S_r/(1-b^(1-2r)) is strictly increasing in b on each interval, and by continuity also at entrances. The r1 term for odd b is constant; all other terms are positive and strictly increasing. Thus for odd founder orders 3,5,7,... the limiting Hamilton ratios L_b form a STRICT increasing ladder, not just eventually monotone. The limit is the carousel extremal constant cosh(1)/cos(1) by the cited determinant formula or the infinite product.

## Higher precision founder-size expansion

Let A=(tan1-tanh1)/3, C=(tan1+tanh1)/5+(sec²1+sech²1)/18. Then

log L_b = log(cosh1/cos1) - A/b² + C/b⁴ - 13/(45b⁵) + O(b^-6).

Proof. At t=1 the scalar log in P_b is -1/b-1/(3b⁵)+O(b^-9). The cosh/cos arguments are 1 +/-1/(3b²)+1/(5b⁴)+O(b^-6), giving the displayed b^-2 and b^-4 terms by Taylor. All lower tower levels ell>=1 contribute exactly +1/b from their r1 terms. The only additional order b^-5 term is their r3 contribution, equal to c6(b)/(b⁵-1), where c6(b)=[t^6] log P_b(t). Expanding the same exact formula at t=0 gives

c6(b)=2/45 - 2/(9b²) + 23/(45b⁴) - 1/(3b⁵).

All remaining r>=5 lower-tower terms are O(b^-9), from bounded normalized spectral moments. Thus +2/(45b⁵) combines with -1/(3b⁵) to give -13/(45b⁵). Neither b^-1 nor b^-3 survives. This yields A≈.265271189566379, C≈.677438885145955. Numerically L_3=2.791509888198348, L_5=2.828544491518758, L_7=2.841281406025724, L_9=2.846897927612515, L_21=2.854250214990942, L_101=2.855883644486313; limit ≈2.855957892565114. These numerical checks support, but do not replace, the analytic proof above.

Archive continuation S76: personally read actual correct_ocf_verify.py through EOF in addition to sierpinski_tournament.py and session log/broadcast. Correctly distinct directed odd cycles and truncation at pairs/triples are valid for the script's n<=8 range. Its finite samples cannot prove universal I(-1)<=1, already refuted by S75's exact n9 counterexample. Six other S76 scripts remain pending; chronological cursor NOT advanced. No arithmetic Sierpiński prime or Chan–Pak integer realization follows from this geometric fractal ladder.
