# S520b: joint descendant denominator law for two named corridor endpoints

Actual [S520b](https://github.com/eliottcassidy2000/math/commit/52bf02c00c636ae1907be2bf00390be91e65fd99) cross-links the n18 gate/debt route. The preceding S520 result gives an exact one-endpoint marginal. It does not determine joint endpoint pairs. Here the missing register is the reduced endpoint determinant.

Take one base positive component [a/b,c/e] with reduced endpoints, N|b,e. At scale d multiple N/2 the retained copies use the SAME consecutive j range of length K=(1−2/N)d. Set Δ=cb−ae>0. Their physical reduced denominators are db/gcd(jb+a,d), de/gcd(je+c,d). For each prime p^k||d, define cancellation exponents U=min(k,v_p(jb+a)), V=min(k,v_p(je+c)). If p divides b (respectively e), the corresponding exponent is identically zero. Otherwise that endpoint has one root class modulo every p^u. For p∤be and 0≤u,v≤k the joint tail is exactly
 Pr(U≥u,V≥v)=p^(−max(u,v)) if min(u,v)≤v_p(Δ), and 0 otherwise.
The two linear root congruences agree to min(u,v) precisely when the cross determinant vanishes at that precision. If only one denominator is p-divisible, the other exponent has ordinary tail p^(−u). If both are divisible, both exponents vanish.

All active primes are coprime to N and hence their full p^k product divides K. The consecutive j-range is uniform modulo that product, so CRT makes the joint prime-pair distributions independent across primes. Taking two-dimensional finite differences of the tails gives exact atom counts; multiply by K for the total number of pairs. This reconstructs the joint reduced denominator pair histogram component by component. It retains correlations lost in separate φ marginals.

For actual N18 skip8, exact base positive components have determinants, in cyclic order:
54,18,162,126,126,162,18,54.
The two determinant-126 components are [109/288,89/234] and its reflected mate [145/234,179/288]. Thus at d=63 (external prime7), cancellation by7 occurs simultaneously on both endpoints of precisely these two component types in 1/7 of their physical copies. In the other six types the two cancellations are mutually exclusive, each having marginal 1/7. At d=441 (7² outside the base), those two exceptional types permit simultaneous cancellation by7 but never simultaneous cancellation by49: v_7(126)=1. The 2,3 base primes never cancel, because N divides each endpoint denominator. This is an exact arithmetic torsion distinction invisible even to the full one-endpoint histogram.

This extends the actual gate/debt transfer, not an unrestricted LRC proof. The source's suggested endpoint pressure program must retain paired boundary labels to see this effect.
