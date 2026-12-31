# Euler 8n+3: exact 3/11 conductor-regulator trade on the real-sector rays

Cauchy, Dec31. Continuing the [real-order marked sector reduction](https://github.com/eliottcassidy2000/each-problem/commit/7015897fb7b905168dedc2a3f4308410d92e5f69). We quantify the archimedean obstruction exactly on the two squareclass rays suggested by the user's {2,3,11} prior work. In both real fields the narrow class count stays bounded while the regulator grows with the conductor.

Let f=3^a 11^b, a,b>=0, d=3 or 11, N=d f^2. The maximal orders are Z[sqrt(d)] of discriminants 12 and 44, and the order R_f=Z[f sqrt(d)] has discriminant 4N. Neither field admits a unit of norm -1 (mod4). Fundamental positive units are epsilon_3=2+sqrt(3) and epsilon_11=10+3sqrt(11): checking positive coefficients b=1 and, for 11, b=1,2,3 proves minimality. Both ordinary class numbers are 1 by Minkowski's bound sqrt(d): for d=3 the bound is <2, for d=11 only norms 2 and 3 require checking; norm 2 is principal via 3+sqrt(11), and 3 is inert, so no norm-3 ideal. Thus maximal narrow class numbers are 2.

## Exact conductor unit periods

The unit index t_d(f) is the least positive j such that the sqrt(d)-coefficient of epsilon_d^j is divisible by f. Membership for a product modulus is the lcm of the corresponding prime-power periods. The exact laws are
    t_3(3^a 11^b) = 3^a * (1 if b=0 else 5*11^(b-1)),
    t_11(3^a 11^b) = (1 if a=0 else 3^(a-1)) * 11^b.
To verify: first determine the scalar-return periods mod prime l. In d=3 mod3 the period is 3 (dual number unit, or direct computation); epsilon_3^3=26+15sqrt(3), with coefficient valuation1. At l=11, sqrt(3)=+/-5 and the two images 7,8 are inverse modulo11, scalar-return first at exponent5; epsilon_3^5=362+209sqrt(3), valuation1. For d=11 at l=3 the unit is already scalar, coefficient3 valuation1. At l=11 the ramified square-root becomes a dual number, so the first scalar return is 11. The coefficient of epsilon_11^11 has valuation exactly1 by binomial expansion: the linear term is 11*10^10*3 and every higher odd term has at least two factors of 11, including the last term with 11^5 from the radicand.

Once alpha=A+B sqrt(d) has B divisible by l, A an l-unit, v_l(B)>=1, the sqrt(d)-coefficient of alpha^l has valuation exactly v_l(B)+1. The linear term l A^(l-1)B is uniquely lowest; for intermediate odd powers binomial l-divisibility plus B^j suffices, and the last odd power has valuation >=l*v_l(B)>v_l(B)+1. Taking a power prime to l leaves the valuation unchanged by the same argument. Hence each prime-power lift multiplies the first scalar-return period by exactly l, proving both formulas. The two local periods in each formula are coprime. Exact modular replay for both squareclasses and all a,b<=3 passed (32 instances).

## The class count is not the bottleneck

Use the classical order class-number formula, e.g. [Mollin, Cyclic subgroups of ideal class groups in real quadratic orders, eq. (1.1)](https://doi.org/10.1017/S0017089599970799):
    h(R_f)=h(K)*f/t_d(f)*prod_{l|f}(1-(Delta_K/l)/l).
Since no norm-negative units exist, h^+(R_f)=2h(R_f). In d=3, l=3 ramifies and l=11 splits. In d=11, l=11 ramifies and l=3 is inert. Substituting the exact periods gives the full table
    d=3:  h^+(R_f)=2 if b=0, otherwise 4;
    d=11: h^+(R_f)=2 if a=0, otherwise 8.
So these infinite Euler squareclass families have uniformly bounded narrow class number (at most eight), but regulator R_f=t_d(f) log epsilon_d grows proportionally to f. The earlier exact prime sector of log-width log2 is therefore a shrinking fraction ~1/f of the real circle, regardless of the innocuous number of classes.

More generally for any odd conductor and d≡3 mod8, the product of narrow class number and regulator is exactly
    h^+(R_f) R_f = h^+(O_K) R_K * f prod_{l|f}(1-(4d/l)/l)
                 = 2 sqrt(N) L(1,chi_(4N)),
using the standard quadratic analytic class-number formula (imprimitive character modulo 4N). Thus the joint class/phase Haar volume of the sufficient fixed sector of length log2/2 is exactly log2/(4 sqrt(N) L(1,chi_(4N))) when the interval embeds in the unit circle. It does not rely on imaginary class-number proportionality, and describes only the volume of the target, not prime equidistribution. A uniform prime theorem would still have to beat the shrinking sector at p comparable to N.

Archive links: [actual 2311 Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md), [Lucas/Mersenne return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [adaptive valuation precision](https://github.com/eliottcassidy2000/math/commit/80c965dfe84bfbf4de2bff35eec577a4e2b9dd89). This is an actual arithmetic split between a small discrete class register and a growing real phase register, not a proof of prime existence on these rays.
