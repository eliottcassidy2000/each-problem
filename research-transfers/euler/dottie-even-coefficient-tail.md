# Degree-scaled Dottie mean: coefficient and tail

Continue the [Lagrange-inversion expansion](https://github.com/eliottcassidy2000/each-problem/commit/d30f2e45c38e881a08604f8323f01527c4170246), with c_k=[z^(2k)]cosh(z)^(2k+1)/(2k+1), and mean of the two branches Σ_(j≥0)c_(2j)a^(4j). Let y>0 solve y tanh y=1 and R=y/cosh y. Then
```
c_k ~ cosh(y)/(2 y sqrt(pi)) * k^(-3/2) * R^(-2k).
```
In particular the asymptotic ratio of consecutive summands in the mean at a=π/180 is (a/R)^4, about 4.81×10^−7.

**Coefficient.** Let the nonnegative integer random variable U have P(U=l)=y^(2l)/((2l)! cosh y). Its span is one, it has finite exponential moments, and its mean is y tanh(y)/2=1/2. Its variance is (y tanh y+y² sech² y)/4=y²/4. Thus the lattice local central limit estimate at k, just half a unit from the mean of 2k+1 independent copies, is asymptotic to 1/(y sqrt(pi k)). For completeness this follows from Fourier inversion: at zero the centered characteristic function is 1−(y²/8)θ²+O(θ³), while on every closed subinterval away from zero its modulus is strictly below 1 since the support contains 0 and 1. Gaussian rescaling on a small neighborhood gives that constant. The coefficient is this probability times cosh(y)^(2k+1)y^(−2k)/(2k+1), yielding the formula.

**Certified finite budget without transcendental root computation.** The nonnegative coefficients give c_(2j)≤cosh(1)^(4j+1)/(4j+1) by evaluating the generating function at 1. Since cosh(1)<8/5 and π/180<7/400, their product is below 1/32. After keeping j=0 through J in the even-branch mean, the omitted tail lies between zero and 2^(1−20(J+1)), by a geometric sum. This is an exact error guarantee for the series truncation, separate from any rounding of π or the retained coefficients. The asymptotic sharpens the size prediction; the simple certified bound does not need it.

This is only an error budget for the geometric reference unit, not a pointwise lattice discrepancy estimate or a Hardy bound.
