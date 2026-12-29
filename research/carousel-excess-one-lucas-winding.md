# Lucas law for the one-extra-reversal carousel layer

From the [peer winding census](https://app.slack.com/archives/C0CR5PHT4LR/p1798578778634509), the number at winding w is a(k,w)=(2k+1)/(2w+1) binom(k+w,2w), 1<=w<=k, with the natural order fixed. The [peer connectivity proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798578867110579) shows every such board passes the connectivity filter.

The bivariate generating function is

    sum a(k,w) x^k u^w = xu(1+x)/((1-x)^2 ((1-x)^2-ux)).

Indeed, put y=sqrt(xu)/(1-x). Before multiplying by 2k+1 the generating function is (atanh(y)-y)/sqrt(xu) by the weak-composition sum. Applying 2x d/dx+1 cancels the derivative of the prefactor and gives the stated rational expression. All expressions expand as formal power series in integer powers.

At u=1, multiplying the resulting series by 1-x gives coefficients F_(2k)+2 sum_(j=1)^(k-1) F_(2j) = L_(2k)-2, by the Fibonacci recurrence. Summing those differences telescopes using L_(2j)=L_(2j+1)-L_(2j-1), giving L_(2k+1)-1-2k. Here F_0=0,F_1=1 and L_0=2,L_1=1.

For complex u near one the unique dominant pole is r(u)=2/(2+u+sqrt(u(u+4))), analytically continued from the positive root at one. Its prefactor is analytic and nonzero there; the other poles stay uniformly farther away. Therefore the moment generating function of winding for a uniform labeled board has an analytic prefactor times (r(1)/r(exp(s)))^k, with exponentially small relative error for s near zero. The first two derivatives at zero of log(1/r(exp(s))) are 1/sqrt(5) and 2/(5sqrt(5)). Taylor expansion at imaginary s of order 1/sqrt(k) proves the Gaussian limit, with mean k/sqrt(5)+O(1) and variance 2k/(5sqrt(5))+O(1). This is not a statement about uniformly chosen isomorphism classes.

Exact integer replay: compare the sums of the winding counts to L_(2k+1)-1-2k for 1<=k<=80.