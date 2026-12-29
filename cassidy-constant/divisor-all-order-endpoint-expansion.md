# All fixed orders of the divisor angular endpoint expansion

Let D(x)=sum_(n<=x)d(n), H(x)=x log x+(2gamma−1)x with H(0)=0, Delta=D−H, and R_k the k-fold integral of Delta from zero. The [second-order Voronoi derivation](https://github.com/eliottcassidy2000/each-problem/commit/ad68401dd6d2ca9c4c7924986d3cab1e46232263) extends with explicit boundary terms:
```
U_k(x)= x^k/(4 k!) − sum_(2<=j<=k+1, j even) beta_j x^(k+1−j)/(k+1−j)!
beta_j = 2^(2−2j) (j−1)! zeta(j)^2 / pi^(2j)
R_k(x) = U_k(x) + O_k(x^(k/2+1/4)),  k>=1.
```
This convention includes a constant in U_k for odd k>=1; for k=1 it is −1/144, harmless in the first Riesz estimate. For k=2 it gives x²/8−x/144 as before.

For the proof apply [Voronoi summation with the zero endpoint, equation (6.3)](https://webpages.charlotte.edu/aroy15/image/bdrz.pdf) to the weight (x−t)^k/k! on 0<=t<=x. The smooth integral cancels the k-fold integral of H, and the zero endpoint gives x^k/(4k!). Put z=4pi sqrt(nt) and B_j=(2pi sqrt n)^(-j) t^(j/2)(4(−1)^j K_j(z)−2pi Y_j(z)). Then B'_j=B_(j−1). Repeated integration by parts gives the dual integral B_(k+1)(x)−sum_(j=1)^(k+1) B_j(0) x^(k+1−j)/(k+1−j)!. The small-argument asymptotics give B_j(0)=0 for odd j and 2^(2−2j)(j−1)!/(pi^(2j)n^j) for even j. Summing these against d(n) produces beta_j; each even j is at least two. The dual bank B_(k+1)(x) is absolutely summable against d(n), by the [Bessel asymptotics](https://dlmf.nist.gov/10.17) and the bound O_k(x^(k/2+1/4)n^(−k/2−3/4)). Thus the weighted formula works directly, without integrating a truncated pointwise asymptotic.

Let S_j(m) be the j-fold discrete cumulative sum of Delta(n), n>=0, and Q_k the k-fold integral of H(t)−H(floor t). The same exact [cell kernel dictionary](https://github.com/eliottcassidy2000/each-problem/commit/2cdeb4f2006763f35ac732edef9f91d57b4782a5) applies, since D is constant on unit cells:
```
A_(j,k)=[s^j] (-log(1−s))^k/(1−s)
P_j(m)=sum_(k=1)^j A_(j,k)(U_k(m)+Q_k(m))
S_j(m)=Delta(m)+sum_(k=1)^j A_(j,k)(R_k(m)−U_k(m))+P_j(m).
```
The term Q_k is a known discretization bias, not an arithmetic input; it is the integral of an explicit smooth function against an explicit kernel, or a finite sum of elementary unit-cell integrals. Delta(m)=O(sqrt m) by the elementary hyperbola bound, so S_j−P_j=O_j(m^(j/2+1/4)).

For w_n=1/[n(n+1)], delta w_n=w_n−w_(n+1), and the tail T_D(N)=sum_(n>=N)[d(n)−H(n)+H(n−1)]w_n, d further Abel steps after the initial one give
```
T_D(N)=−w_N Delta(N−1)−sum_(j=1)^d delta^j w_N S_j(N−1)
       +sum_(n>=N) delta^(d+1)w_n P_d(n)
       +O_d(N^(−7/4−d/2)).
```
Indeed the last arithmetic residual is the tail with S_d−P_d, and delta^(d+1)w_n=O_d(n^(−d−3)). The explicit bias sum above converges since P_d(n)=O_d(n^d log(2+n)). All bounds are for fixed d. This provides the three-problem all-depth dictionary, retaining each native named endpoint. It gives no pointwise improvement for Delta or the circle errors.
