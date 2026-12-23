# S135 — rigorous complex radial saddle, with the first correction

Historical source [S135 THM-1520](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac) explicitly left the complex-coefficient saddle error as HYP-8350. The subsequent [Wilson preprint](https://arxiv.org/html/2607.23887v1) obtains the full two-variable result; here we close this specific historical analytic gap and strengthen it quantitatively.

Let f(x)=a x^D(1+b/x+c/x²+O(x^-3)), D>=1, a!=0, b,c complex (c=0 when D=1). Let L_alpha(f)=1/Gamma(alpha) integral_0^infty f(x)x^(alpha-1)e^-x dx for fixed alpha>0. Then as integer m→infty,
```
L_alpha(f^m) Gamma(alpha)/(a^m Gamma(Dm+alpha))
= exp(b/D) [1 + ( (c-b²/2)-b(alpha-1) )/(D² m)
                 + b²/(2D³ m) + O_(f,alpha)(m^(-3/2))].
```
In particular the nonzero limiting constant works for complex coefficients and every fixed gamma shape. No stationary phase cancellation or positivity of f is assumed.

Proof. Put n=Dm, X~Gamma(n+alpha,1), Y=m/X. Let E the event X>=n/2. Choose C>=1 with |f(x)/a|<=(x+C)^D on x>=0 by coefficient domination by the binomial coefficients of (x+C)^D. To bound the original normalized contribution on X<n/2, split x<1 (bounded numerator exponential in m versus factorial growth) and 1<=x<n/2. Under u=x+C, x^(alpha-1)<=K_alpha,C u^(alpha-1), so the remaining integral is bounded by a constant times Pr(Gamma(n+alpha,1)<=n/2+C), exponentially small by exponential Markov's inequality. This controls even highly oscillatory f and avoids dividing by x near zero.

On E, uniform complex Taylor series at 1 gives
m log(f(X)/(a X^D)) = bY+(c-b²/2)Y²/m+O(m^-2).
The branch is the local analytic logarithm near 1; integer m means no branch ambiguity in the result. Y<=2/D makes both exponentials and their Taylor errors uniformly bounded. Write t=Y-1/D, then on E:
exp(bY+(c-b²/2)Y²/m)=exp(b/D)(1+bt+b²t²/2+(c-b²/2)/(D²m)+O(|t|³+|t|/m+m^-2)).
The gamma inverse-moment identity E[Y^k]=m^k/((n+alpha-1)...(n+alpha-k)) for k<=4 (large m) gives
E[t]=-(alpha-1)/(D²m)+O(m^-2),
E[t²]=1/(D³m)+O(m^-2),
E[t⁴]=O(m^-2) (constant and 1/m terms cancel in the binomial expansion).
Therefore E|t|³<=sqrt(E[t²] E[t⁴])=O(m^-3/2), E|t|=O(m^-1/2). Restricting those polynomial expectations to E only changes them exponentially: each inverse-power tail integrates to the lower tail of Gamma(n+alpha-k,1) times its bounded full inverse moment. Insert these identities in the previous expansion. This proves the stated error and coefficient.

For alpha=1, D=1, c=0 the first correction vanishes identically, consistent with the exact truncated exponential identity for linear f: L_1((ax+ab)^m)/(a^m m!)=sum_{j=0}^m b^j/j!. This is a stronger explanation of the archive's fast convergence. For D=2, b=-3,c=2 (f=x²-3x+2), the predicted first correction is (2-9/2)/4+9/16=-1/16. For homogeneous monomial f the formula is exact at every m.

Consequences for S135: the degree-zero charge polynomial p_0 is zero whenever all its gamma moments vanish. If the nonzero charges of P are positive and their least value is delta, then QP^m has no balanced monomial once m delta exceeds the maximum opposite charge of Q. Equality can be reached: take P=Z^delta and Q=W^(delta m), obtaining (delta m)!. This is an exact boundary threshold, not a statement about convergence of Collatz or Gilbreath.

Three historical structural hooks from S135's reflection:
1. THM-1460 ordinal-sum in-Laplacian: the absence of reverse-shore arcs gives block-triangular determinant factorization; the absence of reverse charges similarly gives an exact one-sector projection.
2. THM-1440 skew-Seidel parity: odd-size spectral zero is a symmetry-forced missing sector; the gamma asymptotic shows the surviving zero sector cannot vanish by cancellation indefinitely.
3. THM-506/HYP-2514 cycle-packing faces: different evaluations select different graded faces. Here weight projection retains radial multiplicity; collapsing to a scalar without the radial coefficient loses the correction.
Peer [S40 permutohedral Johnson-shadow comparison](https://github.com/eliottcassidy2000/each-problem/commit/db87d7303169be53b98f3d0fc830b61a058cef22) similarly distinguishes an exact projected scalar from a refined state-dependent law. The correction above depends on gamma shape alpha as well as the first two coefficient ratios, while the limit depends only on b/D.

Gilbreath connection: a one-sided grading can force a telescoping invariant, but the absolute difference signs of the actual prime tape do not have a demonstrated one-sided charge. This is a concrete condition to seek, not a proof of that condition.
