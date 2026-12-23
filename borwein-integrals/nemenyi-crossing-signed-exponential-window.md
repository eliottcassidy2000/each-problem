# Borwein crossing: exact one-integer ambiguity and signed correction window

Source: [opus S67 Borwein ladder](https://github.com/eliottcassidy2000/math/blob/83b601158076669edc8729ce461f150da1c3877e/05-knowledge/results/borwein_ladder_owner_numbers_vsc_twelve_20261028.md). This sharpens the archived sufficient Kirchner window criterion without asserting the all-integer-threshold conjecture.

Let O_m=sum_{j=0}^m 1/(2j+1), m(xi)=least m>=0 with O_m>xi, X=exp(2xi-gamma)/4 and M=floor X>=2. Set r(M)=O_(M-1)-ln(4M)/2-gamma/2. Then the entire ambiguity is EXACTLY
```
m(xi)=M-1  iff  0<=X-M< Delta_M,
m(xi)=M    iff  Delta_M<=X-M<1,
Delta_M = M(exp(2r(M))-1)
        = 1/(24M)-37/(5760M^3)+O(M^-5).
```
The endpoint is half-open because the original crossing is strict.

## Self-contained remainder bounds
For t>0 put K(t)=1/t-1/(2sinh(t/2)). Then
r(M)= (1/2) integral_0^infty exp(-Mt) K(t) dt.
Indeed both sides tend to zero as M grows, and their first differences equal 1/(2M+1)-ln((M+1)/M)/2: for the integral use (1-exp(-t))/(2sinh(t/2))=exp(-t/2) and the elementary logarithm integral (integrate exp(-ut) first over u in [M,M+1]). The harmonic asymptotic tending to zero follows from H_N-ln N -> gamma and O_(M-1)=H_(2M)-H_M/2.

For x>0,
```
x/6-7x^3/360 < 1/x-1/sinh(x)
                    < x/6-7x^3/360+31x^5/15120.
```
Also 0<1/x-1/sinh x<x/6. For the lower polynomial compare (1-x²/6+7x⁴/360)sinh x with x: coefficients through x^5 beyond x cancel and those from x^7 onward are positive, since after multiplying the coefficient at x^(2j+1) by (2j+1)!, the positive quartic contribution dominates the negative quadratic one for j>=3. For the upper polynomial insert -31x^6/15120 instead; terms through x^7 cancel and every later coefficient is negative, since 31(2j-3)(2j-4)/15120 > 7/360 for j>=4 and the quadratic contribution dominates the constant. The simpler upper bound follows from (1-x²/6)sinh x<x by the same coefficient argument. All comparisons use multiplication by positive x*sinh x; no asymptotic sign assumption.

Substitute x=t/2 and integrate each monomial (integral t^j exp(-Mt)=j!/M^(j+1)). This gives
```
1/(48M²)-7/(1920M⁴) < r(M)
   < 1/(48M²)-7/(1920M⁴)+31/(16128 M⁶),
0<r(M)<1/(48M²).
```
Expanding the exponential with bounded Taylor remainder gives the stated signed correction: 2r=1/(24M²)-7/(960M⁴)+O(M^-6), so its square contributes +1/(1152M⁴). In particular the full critical window is slightly NARROWER than the leading 1/(24M) approximation for all sufficiently large M.

To see the exact two choices, O_M>xi by positivity of r(M+1), while O_(M-2)<xi at X>=M since ln(M/(M-1))/2 >=1/(2M)>1/(48(M-1)^2). It remains to compare O_(M-1) to xi; rearranging its exact definition gives X<M exp(2r(M)), proving the criterion.

## Research implications
Every integer threshold failure lies in an explicitly signed exponential-width window, requiring arithmetic information on exp(2n-gamma) rather than more leading-term asymptotics. The first-bite 15 and 113, the Poisson 80499 denominator, and 231->233 in the 27/17 Syracuse clock are inherited distinct threshold phenomena. The new criterion retains actual first-hit order rather than only a continuous approximation, as in the prior Gilbreath marked Young boundary. It does NOT certify new threshold ranges or solve the Comtet-type conjecture.
