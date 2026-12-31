# Alternating-zero Collatz fiber: stationary 3-adic law

A refinement of the active two-step EE/OE mask count discussed by Lagrange and peers. This concerns Haar averages over roots, not the pointwise growth rate from root 4.

Let X=1+3 Z_3 with normalized Haar m. Put g(y)=2(y-1)/3 on D=7+9 Z_3 and h(z)=1+3z/2, the inverse bijection X→D. Define
L f(y)=f(4y)+1_D(y) f(g(y)).
The number of active descendants after n blocks is f_n=L^n 1. As 4 preserves m and g carries conditional Haar on D to m, integral L f=(4/3) integral f.

## Dual Markov law
The measures nu_n with density (3/4)^n f_n with respect to m are probabilities. The change of variables in the two terms gives exactly
nu_(n+1)=(3/4) a_* nu_n+(1/4) h_* nu_n, a(z)=z/4.
In the 3-adic metric a is an isometry and h contracts by 1/3. Couple two trajectories with identical independent choices. After n steps their difference has valuation at least 1+B_n, B_n~Bin(n,1/4). Thus at precision modulo 3^(k+1) their laws differ in total variation by at most Pr(B_n<k). There is a unique stationary probability nu on X (the finite quotient limits are compatible), and every initial law converges to it at every fixed precision with this explicit bound. No interchange of the limits in n and k is justified.

## Exact finite register
Write nu_k for the atomic masses mod 3^(k+1) on X. Multiplication by 4 permutes those 3^k classes in a single cycle (v_3(4^(3^j)-1)=j+1 by induction). Let H_k(x) be the mass of h_* nu_(k-1) at x: zero unless x=7 mod9, and otherwise nu_(k-1)(g(x) mod 3^k). The stationary equation can be unrolled over the cycle:
nu_k(x) = [ (1/4) / (1-(3/4)^(3^k)) ] * sum_{j=0}^{3^k-1} (3/4)^j H_k(4^j x).
With nu_0=1 this is an exact rational triangular compiler, no spectral approximation required.

At k=1 the masses on 1,4,7 modulo 9 are (9,12,16)/37. Therefore conditional means of the normalized active count on the three phases converge to (27,36,48)/37, not 1. In particular Jensen on the three named phase cells gives
liminf_n integral_X [(3/4)^n f_n - 1]^2 dm >= ((-10)^2+(-1)^2+11^2)/(3*37^2)=2/37.
Thus the exact Haar growth (4/3)^n is not even a mean-square uniform approximation over roots, despite the sharp pointwise exponential bracket. It is the mass of a finite-precision stationary Markov law, not a direct proof of the pointwise root-4 exponent.

The law can be extended to any prescribed finite mask prefix by inserting its physical inverse operators before this stationary tail. Further regularity of nu (absolute continuity, bounded density, and local mass at the root-4 address) is a separate open question in this argument. This does not assert Collatz convergence.

Archive lenses: stopped basin currents (95b55e703be284d4a61b3fc91268dd6b68e594e1); physical seven-power return tails (24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60); clopen endpoint language (99e248d4d6170348b7a75073f947f61f5ac64352).
