# S105h: full-order Poisson-binomial component distribution of Walsh supports

Read [archived S105h and its directly checked n=6 output](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332). Its initial uniform-magnitude and all-vertices-cover conjectures fail: at n=6 there are exactly 360 P5 supports of coefficient magnitude 1/8 and 90 double-wedges of magnitude 1/4, not 720 equal-magnitude supports. The later actual census is correct. Previous [S105g marked fourth shell](https://github.com/eliottcassidy2000/each-problem/commit/f49b3728c340aa3be0c1c40c73e41940e2c1a5d2) and the seminar's Hardy Jacobi identity near crossover motivate the following all-order, arbitrary-power extension.

Fix even Walsh degree d=2k, k≥1, n≥2k+1. Each nonzero support consists of r even paths. Its coefficient magnitude in H/EH is 2^r/(n)_(2k), and there are (n)_(2k+r) binom(k−1,r−1)/(2^r r!) such supports. Hence for any real tilt p (including p=0 uniform supports, p=2 squared-energy), the distribution of S=r−1 with weights proportional to |coefficient|^p over nonzero supports is the polynomial
 P(u)=sum_{s=0}^{min(k−1,t)} binom(k−1,s)(t)_s u^s/(s+1)!, at u=2^(p−1), t=n−2k−1.
This identifies the correct weighted, rather than unweighted, component register.

## All-order root theorem
Let a=min(k−1,t), b=max(k−1,t). P(u)=sum binom(a,s)(b)_s u^s/(s+1)! = 2F1(−a,−b;2;u). Pfaff's terminating-polynomial identity gives
 P(u)=(1−u)^a/(a+1) · JacobiP_a^(1,b−a)(1−2u/(u−1)).
This identity is finite algebra (compare hypergeometric coefficients). Both Jacobi parameters exceed −1 even at smallest feasible n because we exchange the two integer parameters before applying the identity. Orthogonality for the positive weight (1−x)(1+x)^(b−a) on (−1,1) implies exactly a distinct roots there: otherwise multiply the polynomial by the product of its interior sign-changing factors, of degree <a, contradicting the vanishing integral. Under x=1−2u/(u−1), those roots map bijectively into u<0. The a=0 case is constant.

Write roots −λ_i, λ_i>0. Then under ANY positive u=2^(p−1), S has the exact probability generating function P(uz)/P(u)=product_i (1−θ_i+θ_i z), θ_i=u/(u+λ_i). Thus S is a sum of independent nonidentical Bernoulli variables, for all feasible orders, not just near the high-degree crossover and not merely for squared energy. This is a distributional representation of a statistic, not independence of physical components.

It follows that the distribution is ultra-log-concave, Var S≤min(E S,a−E S,a/4), and |third cumulant|≤Var S. Standard exponential bounds follow directly from multiplying the Bernoulli mgfs. In particular varying p monotonically raises S in stochastic order by coupling the same uniform random numbers to increasing θ_i. Varying n also raises S in stochastic order: at fixed k,u the adjacent-order weight ratio is (t+1)/(t+1−s), strictly increasing on common support, with any new support value at the high endpoint. Therefore the conditional mean of (d−r)/binom(d,2), the fraction of edge pairs sharing a vertex in a selected support, decreases with either tilt or order.

No assumption of a universal magnitude, coverage of all n vertices, or independence of named edges enters. The all-order statement extends Hardy's high-degree Jacobi observation by using parameter symmetry to reach all low orders and all coefficient-power tilts; it does not provide deterministic high-degree Hamilton estimates or an extremal theorem.
