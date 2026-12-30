# Effective threshold at the critical fast-tail equality

This makes the critical-tail compactness [theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/35fe8c22ab11d77a261f9fcb79d2db682ba5e535) effective. Fix m>=2, delta=1/(2m), a rational closed interval J of positive length j inside the core-safe open interval, and let Q be a common denominator of its endpoints. The constants below are deliberately large. For all sufficiently fast positive integer V_i we give an explicit positive continuous strict-safe fraction on J, including exact short resonances.

Set R=ceil(16/delta^3), D=ceil(4/(j delta^2)), L=lcm(1,...,R), C=2mLQ, and M=C(1+RL+D). Define s=(2(2M^2)^3)^-1 (an absolute area, not a fraction of J). It suffices to have min V_i larger than
`max(D, 8m/(j*delta^2/2), 2 L (8m D j+2)/s)`.
Then the length safe on J is at least min(j delta^2/4,s/2).

## 1. Either an effective overlap or a bounded resonance

Use the height-one tent f(x)=max(0,1-||x||/delta), supported strictly inside the danger band, with mean delta, nonnegative Fourier coefficients and absolute Fourier sum 1. Its |k|>R absolute tail is at most 2/(delta R) (integrate the piecewise-linear tent or use its squared-sinc formula). For f(V_1 t) f(V_i t) the truncation loss is at most 4/(delta R)<=delta^2/4. If no nonzero pair (k,l) in the frequency box has |k V_1+l V_i|<=D, the normalized integral of all nonconstant retained terms has magnitude <=1/(jD)<=delta^2/4, by direct interval integration. So this pair's danger strips overlap on at least j delta^2/2.

At equality the integrated count of individual danger strips is at most j+2m/min V_i, by complete periods and two boundary pieces. If M(t) counts danger strips, the strict-safe length equals j- integral M + integral (M-1)_+, up to a null set of boundaries. One overlapping pair therefore gives strict-safe length >= j delta^2/4 under the displayed cutoff. Otherwise for every i>1 take a resonance k_i V_1+l_i V_i=d_i with 0<|k_i|,|l_i|<=R and |d_i|<=D: both coefficients must be nonzero because speeds exceed D.

## 2. The bounded chart gives an explicit area

Put u=V_1 t/L. All phases can be written A_i u+B_i t, with nonzero integral |A_i|<=RL and rational |B_i|<=D of denominator dividing L; A_1=L,B_1=0. On J x [0,1] the safe set is the union of arrangement cells determined by the lines A_i u+B_i t = integer ± delta and the rectangle edges. It has positive area. Indeed every t-fiber has m danger strips of measure 1/m. A zero safe area would force their interiors disjoint everywhere in the open slab: an open overlap would have positive area and force a positive gap. A boundary segment of one strip inside the rectangle must then coincide along an interval with another boundary (otherwise, crossing away from the finitely many intersections leaves a gap or overlap). Thus some pair has B_i/A_i=B_l/A_l. But those two strips overlap near the common zero u=-(B_i/A_i)t mod 1 in each fiber, a contradiction.

Multiply every line equation by C to give integer coefficients of magnitude at most M on the left; the right is integral, including for the box. Every vertex denominator is at most 2M^2 by Cramer's rule. Some open safe cell contains a noncollinear triangle of arrangement vertices. Its area is at least s by taking the integer determinant of the three homogeneous rational vertex rows. This yields a positive floor without enumerating the patterns.

## 3. Return to literal time

In each complete fast period of length P=L/V_1, freeze t at the interval start in the chart. Actual and frozen strip memberships can differ only when a phase falls within DP of a danger boundary. On the fast coordinate each such neighborhood costs at most 4 DP, since A_i is a nonzero integer; the same bound applies to the change of each complete-fiber average when t varies over the period. Two partial periods cost at most 2P. Hence the difference between actual safe length and chart area is at most (8m D j+2)P. The stated cutoff makes this less than s/2.

For the logarithmic denominator transfer, select a uniform small additional margin from danger boundaries: a speed spends at most 4 eta j+2/V_i within eta of either boundary. After increasing the explicit speed cutoff and choosing eta using the displayed safe-length floor, at least half that floor remains. The fixed core tent is bounded below on J and each surviving tail tent is bounded below by a positive function of eta. Thus the existing bounded-frequency nonzero signed-drift argument applies with effective constants. No assertion is made for more than the critical number of tails or for arbitrary core data.

Related archives: [normal-fan carrier](https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66) motivates keeping the actual arrangement cells; [coset cancellation](https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc) warns against treating all resonant modes as small; [Diophantine expense](https://github.com/eliottcassidy2000/math/commit/9b8ef0b9b58d41fa92ca46a5cab5ec725ba7bac5) suggests pricing the relation chart by integer height rather than only dimension. Independent compactness work is credited in the linked theorem.
