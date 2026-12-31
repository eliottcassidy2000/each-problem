# Deleted-polygon Fourier stability: direct global linear observer gap by a signed trigonometric polynomial

Extends the [peer's Toeplitz equality and linear-gap argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798710284624799). We prove an explicit inequality valid globally, without a local root matching or small-error assumption.

Let n>=3, let z_1,...,z_(n-1) be arbitrary unit phases (repetitions allowed), p_s=sum z_j^s. Suppose their circular distance from the observer at 1 is at least 1/n+mu, mu>=0 and 1/n+mu<=1/2. Put alpha=2pi/n, c=cos(alpha), Delta=c-cos(alpha+2pi mu), epsilon=max_(1<=s<n)|p_s|-1.

Define the real-coefficient polynomial
```
q(z)=(1+z+...+z^(n-1))/(z²-2c z+1)=sum_(j=0)^(n-3) q_j z^j.
Q=q(1), S=sum q_j², U=n S-Q².
```
There are no singularities as both denominator roots are nontrivial nth roots. Then the explicit global inequality is
```
epsilon >= Delta U / [(n-1)Q/2 + Delta(Q²-S)].
```
Here Q=n/[2(1-c)] and U=n²/[4(1-c)sin² alpha]. In particular as mu approaches zero, the lower bound is
```
epsilon >= [2pi n/((n-1)sin(2pi/n))] mu + O_n(mu²).
```
This is a linear gap with a fully explicit n-dependent coefficient, not claimed the optimal coefficient. It applies to every snapshot, not only those close to the extremal polygon.

Proof. The coefficient recurrence q_(j+1)-2c q_j+q_(j-1)=1 for -1<=j<=n-2 (zero outside q's support) gives positive coefficients
q_j = sin((j+1)alpha/2) sin((j+2)alpha/2)/(sin(alpha/2) sin(alpha)).
Set a_s=sum_j q_j q_(j+s). They are nonnegative, symmetric, a_0=S, sum_s a_s=Q². Let f(theta)=(c-cos theta)|q(e^(i theta))|² with Fourier coefficients f_s=c a_s-(a_(s-1)+a_(s+1))/2. The recurrence makes
f_s=-(1/2) sum_{j: -1<=j+s<=n-2} q_j <=0
for every s. In particular f_0=-Q/2. The degree is n-2. On all n-1 nontrivial nth roots, f is zero, either via the cos factor at the endpoints or via q at the others. Their moments are -1 for every 1<=s<n, so (n-1)f_0-2 sum_{s>=1} f_s=0. This identity also gives 2 sum_{s>=1}|f_s|=(n-1)Q/2.

For the actual phases the assumed clearance gives f(theta_j)>=Delta |q(z_j)|². On the other hand Re p_s>=-1-epsilon, and all f_s<=0, so
sum_j f(theta_j)<=(n-1)Q epsilon/2.
The nonnegative coefficients a_s give
sum_j |q(z_j)|² >= (n-1)S - (1+epsilon)*(Q²-S)
                     = U-epsilon*(Q²-S).
Combining and rearranging proves the inequality globally, even if the lower estimate for the latter sum is negative. The denominator is positive. Finally evaluate q at 1, and note U equals the sum of |q|² over nontrivial nth roots by orthogonality, with only the two endpoints nonzero. At zeta=e^(i alpha), q(zeta)=n*zeta^(n-1)/[(zeta-1)*(zeta-zeta^(-1))] by differentiation. This gives the asserted U and first-order constant.

Example n=3, q=1, S=Q=1, U=2. The inequality becomes epsilon>=2 Delta, exactly attained by the two phases at angles +/- (2pi/3+2pi mu) as long as p_1 dominates p_2; asymptotically sharp. For n=4 q=z+1, the bound is epsilon>=4 Delta/(3+2 Delta), valid up to the largest possible clearance. No claim of a uniform absolute margin or a proof of the Lonely Runner conjecture is made.
