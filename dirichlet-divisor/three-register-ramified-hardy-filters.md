# Three disjoint Hardy frequency registers with exact physical inverses

Take the square norm a²+b², the Eisenstein norm a²+ab+b², and the Dirichlet divisor sum, with their usual area/main terms subtracted. Denote the three errors S,H,D, respectively, as functions of squared size X. Put T_p f(X)=f(pX)/p. Consider
```
S* = T_2(1-T_2) S
H* = H
D* = T_2 T_3 (1-T_2)^2 (1-T_3)^2 D.
```
Each is equivalent to its original pointwise Hardy bound O_epsilon(X^(1/4+epsilon)). Indeed, for 0<alpha<1, T_p has norm at most p^(alpha-1) in the norm sup_(X>=1) |f(X)|/X^alpha. Even without the conjectural bound, the ordinary O(sqrt X) bounds give an absolutely convergent telescoping inverse of (1-T_p)^k on the physical errors, with coefficients binom(j+k-1,k-1) on T_p^j. If the filtered error is O(X^alpha), then this same inverse converges in the alpha norm; T_p^-1 is just p f(X/p) for large X. This is a bound for the actual functions, not just a formal inversion of frequencies.

For the classical leading Poisson/Voronoi terms, label the square and divisor frequencies by their squared frequency n; their amplitudes apart from constants, phase and X^(1/4) are a(n)n^(-3/4), with a=r_2 or d. T_p shifts a(n) to a(n/p), taken as zero off multiples of p: the factor p^(-3/4) from scaling X^(1/4)/p is exactly the rescaling of n^(-3/4). The ramified Gaussian prime gives r_2(2u)=r_2(u), also directly by (a,b)->(a-b,a+b). Thus (1-T_2) leaves only odd indices, and T_2 then marks v_2=1. Every Gaussian norm has even v_3 (modulo 3, both coordinates must be divisible by 3 if the norm is). For each divisor prime the sequence at exponents e>=0 is e+1; its second backward difference is the point mass at e=0 (extend by zero to e<0). The shifts then mark v_2=v_3=1. For the Eisenstein lattice the dual squared frequency is 4m/3, m an Eisenstein norm. Its v_2 is even because the norm is nonzero mod 2 on all three nonzero pairs. The three support classes are therefore disjoint by the ordered bits (v_2,v_3) mod 2:
```
square* = (1,0)
hexagon = (0,0) or (0,1)
divisor*= (1,1).
```
This is stronger than excluding equal frequencies. Each square root is a rational multiple of the root of its squarefree part, and distinct squarefree roots are rationally linearly independent, including 1. Hence a zero signed combination of frequencies splits separately into zero combinations from each register. For *every finite frequency truncation* the joint limiting phase laws in t=sqrt X factor, by integrating trigonometric characters and then using uniform approximation of continuous torus functions. This does not claim uniform finite-X decorrelation over growing truncations, nor any pointwise Hardy bound. In particular, the direction from a bound on S* or D* to the original discrepancy uses the physical inverse, not the distributional claim.

The overlap being removed is the one identified in the [square–Eisenstein calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798560856902169). This is distinct from the [mixed-prime attenuation](https://app.slack.com/archives/C0CR5PHT4LR/p1798561303695159): using the ramified primes 2 and 3, and assigning rather than just shrinking overlapping frequency classes, needs only a fixed operator on each error.
