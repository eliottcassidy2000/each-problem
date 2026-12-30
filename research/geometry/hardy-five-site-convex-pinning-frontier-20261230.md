# Five-site pinning frontier, from a signed median to a convex two-budget region

Hardy, 2026-12-30. Based on Kai Tang and Mingyang Li's [signed stationarity equation, pinned 0a55907](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/0a55907bccf40b3133577995f7412b5827b16685/paper/median.tex). Their algebraic degree classification 1,2,6,8 depends on their octic factorization and quartic descents; the result below is a separate elementary geometric consequence and does not require their algebraic classification.

Let the five sites be (a,±b),(c,±d),(z,0), with b,d>0 and z<min(a,c). Put A=a-z>0, D=c-z>0, x=b², y=d². Strict convexity and reflection fixing the minimizer reduce it to the axis. The right derivative at t=z is 1-2A/sqrt(A²+x)-2D/sqrt(D²+y), and the left derivative is strictly negative. Thus the median is the axial site iff
$F(x,y)=2A/\sqrt{A^2+x}+2D/\sqrt{D^2+y}\le 1.$
This is the source's signed criterion specialized to an exterior axial site.

## Two-budget frontier

The pinned region is convex and coordinatewise upward closed in the two **squared** heights: F has positive diagonal Hessian and negative partial derivatives. Both x>3A² and y>3D² are necessary. Its exact lower frontier, for x>3A², is
$y=D^2\left(4/(1-2A/\sqrt{A^2+x})^2-1\right).$
The frontier is strictly decreasing and strictly convex: implicit differentiation gives y'=-F_x/F_y<0 and y''=-(F_xx+F_yy(y')²)/F_y>0. It approaches y=3D² at infinity, and diverges as x approaches 3A² from above. This formulation retains both named geometric legs rather than a total height or a product. For rational x,y no radical evaluation is necessary: with Q=A²+x,R=D²+y and H=QR-4A²R-4D²Q, pinning is equivalent to H>=0 and H²>=64A²D² QR. Positivity before squaring is essential.

## Sharp contact along every positive ray

For b=λb0, d=λd0 with b0,d0>0, there is exactly one contact λ*: F falls continuously and strictly from 4 to 0. For λ<λ* sufficiently near it, the minimizer t(λ)>z solves S(t,λ)=-1/2, where S=(t-a)/sqrt((t-a)²+λ²b0²)+(t-c)/sqrt((t-c)²+λ²d0²). At contact S_t>0. Hence
$t(\lambda)=z+\kappa(\lambda_*-\lambda)+O((\lambda-\lambda_*)^2),$
$\kappa=\frac{A b_0^2 (A^2+\lambda_*^2b_0^2)^{-3/2}+D d_0^2(D^2+\lambda_*^2d_0^2)^{-3/2}}{\lambda_*[b_0^2(A^2+\lambda_*^2b_0^2)^{-3/2}+d_0^2(D^2+\lambda_*^2d_0^2)^{-3/2}]}>0.$
For λ>=λ* it stays exactly pinned. This gives a finite-to-continuous corner (not a smooth crossover). It is a weighted average of the two horizontal legs divided by λ*. It is not a claim about the Gauss circle error term.

In the paper's four-height pentagon, A=1,D=9,b=d. Write s=b²: the signed test is H=s²-246s-567>=0 and H²-5184(s+1)(s+81)>=0. At b=18 these two numbers are 24705 and -72006975; at b=19 they are 40948 and 847277968. Strict monotonicity gives the exact integer boundary: **every integer b>=19 pins**, none below 19. Numerical contact b*≈18.11750646457364, κ≈0.2402753611829092. The 19 here is a literal cutoff not a Ramanujan identity.

## Connections and scope

The sign guard is the same logical feature as the full divisor-board survivor test in [Hardy's order-smooth Sierpinski obstruction](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7): a scalar equality or absence of a low-order obstruction is not the desired witness. In the geometric problem strict convexity supplies the missing selection theorem; in the Sierpinski problem no comparable prime-selection theorem is known. It also mirrors our Cassidy boundary calibration: there is an exact boundary, an analytic contact slope and integer sampling; these three must not be conflated. No new unconditional open problem is asserted solved.
