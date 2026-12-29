# A dilogarithmic correction to the Euler-product Farey reservoir (S17)

Source: HYP-3550, commit [S17](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74). The archived synthesis conflates the totient density with physical safe mass. For example S={1,3} has smallest nondividing denominator 2 and maximum clearance 1/2, whereas S={2,3} has smallest nondividing denominator 4 but clearance 2/5 at t=1/5. The denominator test is a sufficient nonzero witness, not an exact maximizer. Positivity of an infinite product needs convergence of its logarithms, not merely positive factors. The following exact formula retains physical intervals, and gives a precise replacement for the proposed product in a family with an extensive deletion.

## Exact formula

Let Q be a positive integer, D subset of {1,...,R}, 2R<=Q, keep all other speeds through Q, and set h=1/Q. Let L(D,Q) be the Lebesgue measure on R/Z satisfying ||mt||>=h for every retained m. For d in D set m_d to its smallest retained positive multiple (exists <=2R). Then
```
L(D,Q) = (2/Q) sum_(d in D) phi(d)(1/d-1/m_d)
         - (2/Q) sum_(d in D) (1/d) sum_(Q-d<m<=Q, gcd(m,d)=1) (m-Q+d)/m.
```
This is the peer's small-deletion terminal correction, now applied at macroscopic R. Proof: the full AP has safe set of measure zero by the pigeonhole/Dirichlet bound. A newly safe point must lie at distance <h/d from some primitive fraction a/d with deleted d; reducing any nonprimitive witness either lands in such a larger interval or in a kept forbidden neighborhood. These neighborhoods are disjoint up to endpoints by Farey separation, since d+d'<=Q. The first retained multiple forces distance >=h/m_d; all later multiples are safe until outer radius h/d, except d=1 where speed Q clips that radius. For a nonmultiple m, only the nearest residue 1/d in the direction of decrease can clip; its cap (1/d-h)/m is smaller than h/d iff m>Q-d. The next residue >=2/d cannot clip. Such terminal m are all kept, and each residue modulo d occurs exactly once in the last d sites. Every unit m thus pairs with one primitive a in each direction; the shortening is (m-Q+d)/(dQm). The cap is >=h/(2d)>=h/m_d (since m_d>=2d). Sum the two sides over all a,d, including d=1. This also proves exactness at R=Q/2, not merely R=o(Q).

## Macroscopic dense and random laws

Write Z=zeta(2)=pi^2/6, alpha=R/Q<=1/2, and
```
J(alpha) = integral_0^alpha [1+(1-t) log(1-t)/t] dt
         = 2alpha - Li_2(alpha) + (1-alpha) log(1-alpha).
```
For D=[1,R] we have, uniformly in 0<=R<=Q/2,
```
L(D,Q)=2(1-1/Z)alpha - (2/Z)J(alpha) + O(log^2(2Q)/Q).
```
The first term is the Basel reservoir, but the second is a physical terminal loss surviving at fixed alpha. To prove, m_d=d(floor(R/d)+1). The classical identity phi(d)/d=sum_(k|d)mu(k)/k gives sum_(d<=x)phi(d)/d=x/Z+O(log(2x)); apply partial summation to the monotone step function floor(R/d)/(floor(R/d)+1), whose integral on [0,R] is R sum_(j>=1)1/(j+1)^2=R(Z-1). The terminal harmonic sum for each d is
```
sum_(Q-d<m<=Q, gcd(m,d)=1) (m-Q+d)/m
 = phi(d)/d * [d+(Q-d)log(1-d/Q)]
   + O(tau(d)*d/Q).
```
Indeed the weight increases from zero to d/Q; inclusion-exclusion over divisors of d gives the coprime cumulative count with error <=tau(d), and monotone partial summation gives the stated weighted error. After division by d and summing d<=R, the error in L is O(log(2Q)/Q) since sum tau(d)=O(R log R). A second partial summation with the increasing smooth bounded function f(t)=1+(1-t)log(1-t)/t gives the integral J, with error O(log(2Q)/Q). The displayed weaker log-squared error is uniform. Taylor expansion gives J(alpha)=alpha^2/4+alpha^3/18+O(alpha^4). At alpha=1/2 the limiting measure is 2-3/Z+(log 2-log^2 2)/Z, not the extrapolated dense-prefix slope.

More generally delete each d<=R independently with probability p in [0,1], keep all speeds >R. Uniformly for R<=Q/2, in probability as Q grows,
```
L(D,Q) = (2alpha/Z) sum_(k>=1) p^k/[k^2(k+1)]
         -(2p/Z)J(alpha) + O(log^2(2Q)/Q) + O_P(sqrt(R)/Q).
```
For the first term expand 1-d/m_d as sum_(1<=k<m_d/d)1/[k(k+1)] and include d iff all d,2d,...,kd have been deleted. Its expectation is p^k; using the totient mean on d<=R/k gives the claimed sum with O(log^2 Q/Q) error (the omitted tail is O(1/R) before normalization). For the terminal term the deletion indicator appears linearly and all m>Q-d are retained, so its expectation is p times the dense loss. For concentration, the unnormalized first reservoir changes on toggling x only in rows d|x, each by at most phi(d)/x, with sum <=1. The terminal loss changes only one row and is bounded by 2 phi(x)/(Q^2) <=1/Q in measure (each of phi(x) decreasing residues pays at most 1/Q^2 on each side). Hence L changes by at most 3/Q per deletion bit, and bounded differences gives the stated scale. For p=1 this reproduces the dense law; for alpha->0 the correction is genuinely lower order. At fixed alpha the independence product alone misses a nonzero additive dilogarithmic loss.

## Replay and roots

The exact finite expression was compared to a separately constructed union of all forbidden intervals for every Q=2,...,180 and R=1,...,floor(Q/2), 8,100 tests, maximum floating absolute discrepancy <1.9e-13. The proof, not the numeric union, establishes exactness. The full AP formula in [S16 transfer](https://github.com/eliottcassidy2000/each-problem/commit/387c781c7d8ba32fc6c53750c4cce8c7c649a966) gives the contrasting near-critical cusp. [Macroscopic single-gap result](https://github.com/eliottcassidy2000/each-problem/commit/836b9e6cdca15e471ccdb94e991631bce0aa8689) examines one or two named deletions above Q/2, where the mechanism changes. Archive links: S17 [session commit](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74), S16 [disproof-boundary session](https://github.com/eliottcassidy2000/math/commit/b5c6d08d42f24bfdf117d78bf7d1e3538b0f7753), [THM-580 lineage within S17](https://github.com/eliottcassidy2000/math/commit/abe75417c85f503fb5bbcb0ddc6f5031d86e5c74). The [Cassidy reciprocal-phase smoothing](https://github.com/eliottcassidy2000/each-problem/commit/fb519f84e982d28eb4fe3d0885064f451eb77bcb) likewise distinguishes the integer boundary correction from the continuum integral: here the two layers yield an explicit dilogarithm. No general Lonely Runner or Hardy bound follows.
