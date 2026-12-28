# Three reset routes: parity-resolved history law and exact mixing exponent

Consider the abstract directed reset graph with complete cycles of lengths 4,3,3. Give their marks in F2^3 as (1,0,0), (1,1,0), (1,0,1), respectively. This is a formal finite-state model, not a psychological claim. A history is an ordered sequence of complete cycles; count histories by total elapsed length n and cumulative mark (w,u,v). The support is exactly constrained by
u+v = n mod2.
For all sufficiently large n the four allowed marks occur, with asymptotic uniformity and sharp exponential convergence rate sqrt(tau)/lambda, where tau^3=tau²+tau+1 is the tribonacci constant and lambda^4=2lambda+1 is the positive root >1.

Proof. Let h_n=[z^n](1-2z³-z⁴)^(-1) and g_n=[z^n](1-2z³+z⁴)^(-1). A history has character generating function
(1-(-1)^a z⁴-((-1)^(a+b)+(-1)^(a+c))z³)^(-1)
for character (a,b,c) of F2³. For a=0,b=c=0 this is h; for a=0,b=c=1 it is h(-z). For a=1,b=c=1 it is g, for a=1,b=c=0 it is g(-z). For b!=c the z³ coefficients cancel, leaving (1-(-1)^a z⁴)^(-1). Fourier inversion gives zero off the parity support, and on the support the exact history count
N_n(w,u,v) = [h_n+(-1)^w g_n]/4 + [4|n] (-1)^u [1+(-1)^(w+n/4)]/4.
(For n odd the second term is zero; for n even u=v on support.) This is an integer formula including exceptional early lengths. In particular the two length-three routes cannot simply be merged.

For h_n>0 let TV_n be total variation from uniform on the four allowed marks. Then
TV_n=|g_n|/(2h_n) if 4 does not divide n,
TV_n=(max(|g_n|,2)+|g_n|)/(4h_n) if 4 divides n.
This follows by summing the four absolute residuals; when 4|n only one w fiber has the bounded +2/-2 term.

By the positive-coefficient triangle inequality and gcd(3,4)=1, the pole lambda^-1 of h is simple and strictly dominant, so h_n~C lambda^n, C>0. The characteristic polynomial for g is x^4-2x+1=(x-1)(x^3+x²+x-1). The reciprocal of the positive cubic root is tau; the remaining conjugate pair has modulus sqrt(tau)>1 by the constant term, and lies strictly below lambda (the triangle inequality with both opposite sign phases would require simultanously z³=1 and z⁴=-1, impossible). No pole is canceled. Thus limsup |g_n|^(1/n)=sqrt(tau), and limsup TV_n^(1/n)=sqrt(tau)/lambda. This gives uniformity and a sharp oscillatory rate rather than an unjustified pointwise lower bound. Also the all-equal-history count coincides with the maximum entropy renewal process conditioned to end at length n, since its cycle probabilities lambda^-4,lambda^-3,lambda^-3 multiply to lambda^-n for every history. The exact arithmetic parity register persists even as the other marks mix.

A reusable abstraction: for any positive integer route lengths and marks in a finite abelian group, the mark-resolved history generating functions are reciprocals of 1 minus the character-weighted route polynomial. At the dominant positive radius, equality in the triangle inequality demands coherent phases on every route, detecting deterministic linear length/mark constraints. One must solve this phase compatibility, not assume independence of the marks. This links the reset model to Collatz carry words and to named tournament cycle overlaps without asserting they share a real-world cognitive mechanism.