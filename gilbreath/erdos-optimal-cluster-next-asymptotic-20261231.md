# Next finite-plateau correction: two span sign transitions

2026-12-31. In the fixed-cluster limiting receiver of [Gauss's exact optimizer](https://github.com/eliottcassidy2000/each-problem/commit/6e130695739c5e1708db31847849be621c6a13c4), fix D>0 and let m→∞. Write X* for the maximum inverse miss probability and h=sqrt(D/(2m)). Then

    log X* = sqrt(2Dm) + log(2 sqrt(2m/D)) - D/2 - 1
             + h (1/2 - D/24 - 1/(2D)) + O_D(h^2).

Thus the next correction to the multiplicative asymptotic changes sign twice, at D=6±2sqrt(6). It is positive between these values, negative outside; the coefficient is insensitive to the integer collar rounding. This is an extra order beyond the leading prefactor.

## Proof

Use the exact KKT theorem (source proof read). Set R=t/P with P=(2-R)/(3-2R); put e=1-R, p=2k/(2k+1), l=m-2k, where k is each end collar size. For fixed D>0 the optimum eventually has l>=1 and k=1/(2e)+κ with κ=O(1), by p_(k-1)<=R<=p_k for the active interval (equivalently the endpoints t=p_(k-1)p_k and t=p_k p_(k+1)). In fact at the latter endpoint R=p_k. The exact span and determinant are

    a=log(P/R), b=log(p/R),
    D=2b+(l-1)a,
    X*=(2k+1)^2(1-t)(3-2R)^l.

For the determinant use the forward transfer: first collar yields 2k+1, each interior singleton multiplies by 3-2R, and final collar multiplies by (2k+1)(1-t), since its incoming effective message is t/p. The gap a=log(1+e)-log(1+2e)-log(1-e) is 2e²-2e³+4e⁴+O(e⁵), and b=(2κ+1)e²+O(e³). Consequently

    D=2m e²-2m e³+4m e⁴-2e+2e²+O_D(e³).

Here the terms depending on κ cancel at order e²; the expansion uses m=O_D(e^-2). Inverting, with h=sqrt(D/(2m)),

    e=h+A h²+B h³+O_D(h⁴),
    A=1/2+1/D,
    B=-3/8+1/(2D)+1/(2D²).

For rigorous error, substitute this expression into the uniform span expansion, obtaining residual O_D(h³); derivative of 2m e²-2m e³+4m e⁴-2e+2e² on e~h is Ω_D(1/h). The mean value theorem therefore gives error O_D(h⁴), without differentiating the integer k.

Now t=(1-e²)/(1+2e), so 1-t=(2e+e²)/(1+2e). The endpoint contribution is

    2log(2k+1)+log(1-t)=log(2/e)+(4κ+1/2)e+O(e²).

The interior contribution is

    l log(1+2e)=m(2e-2e²+8e³/3)-2+(2-4κ)e+O_D(e²).

The κ terms cancel once more. Substitute the expansion for e into their sum. The constant is D(A-1)-2=-D/2-1, and the coefficient of h is
    D(B-2A+4/3)-A+5/2=1/2-D/24-1/(2D).
The roots of 12D-D²-12 are 6±2sqrt(6).

## Numerical diagnostic (not the proof)

Bisection on the exact span equation for D in [.1,.5,1,2,4,8,20] and m in [1000,10000,100000,1000000] (28 cases) confirms convergence of the scaled remainder. At m=100000 the observed scaled coefficients for D=1,2,4,8 are respectively -0.0406404, 0.1673283, 0.2087113, 0.1043319 versus -1/24,1/6,5/24,5/48. Double precision is insufficient to distinguish some higher corrections at m=10^6.

Reproduce with k=max{k: D <= (m-2k+1) log(1+1/((k-1)(2k+1)))} (interpret k=1 as infinity), then bisection for R∈(0,p), and evaluate the exact product in logs.

This is fixed positive span, followed by growing m in the limiting matrix. It does not establish a uniform physical trap approximation, prime occurrence, or Gilbreath. The phase transition concerns the sign of the first *relative correction*, not the optimizer's support opening.

