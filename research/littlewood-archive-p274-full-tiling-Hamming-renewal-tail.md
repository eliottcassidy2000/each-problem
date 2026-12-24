# S11 full-tiling Tribonacci class: exact weight profile and square-root large deviations

Historical [March 5 S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f), F3/F8/F11/F12. The all-backward (except forward successive arcs) tournament has Hamilton paths corresponding to compositions of n into descending consecutive-interval runs, with no adjacent singleton runs. This established Tribonacci identity is the input, not a new claim. We refine the actual Hamming position of all presentations in the full tiling class and prove its right-tail deviation rate. The geometric S3 distinction in the [previous pin-grid proof](https://github.com/eliottcassidy2000/each-problem/commit/b050c129fe797f634e7bd879ebc641a52a6ecdb9) makes keeping the bit weight meaningful.

## Exact profile
For run lengths l_1,...,l_k, the number B of backwards arcs in the Hamilton-path chart is
B = k-1 + sum_j binom(l_j-1,2).
Inside an ascending run, backwards pairs are exactly nonconsecutive pairs. Between descending intervals, all pairs are forward except the adjacent original labels across each of the k-1 boundaries, and the no-adjacent-singleton rule ensures those pairs are not compulsory path arcs. Define w(l)=1+binom(l-1,2) so B+1=sum w. The exact bivariate tiling-presentation enumerator is
sum_{n>=1} z^n sum_{valid compositions} q^B = q^(-1)[(1+qz)/(1-(1+qz)L(z,q))-1],
L(z,q)=sum_{l>=2} z^l q^{w(l)}.
Indeed every singleton except a possible terminal singleton must be followed by a long run; use blocks (optional singleton, long run). At q=1 recover known Tribonacci sequence. This enumerates paths and therefore tilings with their common automorphism multiplicity; the full class's historical rigidity for n>=4 identifies them individually. The rate law also holds for uniform tilings because that multiplicity is constant.

Exact minimum B=floor((n-1)/2). For even n there is uniquely the all-2 composition, for odd n>=3 exactly n minimizing compositions (one 3 or one singleton, all other parts2). Proof: w(l)-l/2=1/2 for l1 or3, zero for2, and >=2 for l>=4. Maximum B=binom(n-1,2), attained by single run (unique n>=4; ties at n3); merging any adjacent pair of runs increases the weight unless small exceptional sizes, directly from quadratic w. At n>=4 any other composition has strictly lower weight by the same formula and total n. Direct path/weight profile checks n2..13:
```json
{
  "checks": 2630,
  "rows": [
    {
      "n": 2,
      "sum": 1,
      "min": 0,
      "max": 0,
      "minMultiplicity": 1,
      "avg": 0
    },
    {
      "n": 3,
      "sum": 3,
      "min": 1,
      "max": 1,
      "minMultiplicity": 3,
      "avg": 1
    },
    {
      "n": 4,
      "sum": 5,
      "min": 1,
      "max": 3,
      "minMultiplicity": 1,
      "avg": 2
    },
    {
      "n": 5,
      "sum": 9,
      "min": 2,
      "max": 6,
      "minMultiplicity": 5,
      "avg": 3
    },
    {
      "n": 6,
      "sum": 17,
      "min": 2,
      "max": 10,
      "minMultiplicity": 1,
      "avg": 4.0588235294117645
    },
    {
      "n": 7,
      "sum": 31,
      "min": 3,
      "max": 15,
      "minMultiplicity": 7,
      "avg": 5.161290322580645
    },
    {
      "n": 8,
      "sum": 57,
      "min": 3,
      "max": 21,
      "minMultiplicity": 1,
      "avg": 6.2631578947368425
    },
    {
      "n": 9,
      "sum": 105,
      "min": 4,
      "max": 28,
      "minMultiplicity": 9,
      "avg": 7.371428571428571
    },
    {
      "n": 10,
      "sum": 193,
      "min": 4,
      "max": 36,
      "minMultiplicity": 1,
      "avg": 8.487046632124352
    },
    {
      "n": 11,
      "sum": 355,
      "min": 5,
      "max": 45,
      "minMultiplicity": 11,
      "avg": 9.60281690140845
    },
    {
      "n": 12,
      "sum": 653,
      "min": 5,
      "max": 55,
      "minMultiplicity": 1,
      "avg": 10.719754977029096
    },
    {
      "n": 13,
      "sum": 1201,
      "min": 6,
      "max": 66,
      "minMultiplicity": 13,
      "avg": 11.837635303913405
    }
  ]
}
```

## Typical physical weight
Let rho be the positive root rho+rho²+rho³=1, tau=1/rho. Define independent renewal blocks (l,eps), l>=2, eps=0 or1, with probability rho^(l+eps). This is normalized because (1+rho)rho²/(1-rho)=1. Block length Y=l+eps, reward R=w(l)+eps.
Put S=rho²/(1-rho);
E Y=(1+rho)rho²(2-rho)/(1-rho)²+rho S,
E R=(1+rho)(S+rho³/(1-rho)³)+rho S.
Therefore mu=E R/E Y=1.1184199223193927. A uniform composition of n is the renewal block sequence conditioned to hit n (no terminal singleton) or n-1 (terminal singleton), with respective weights 1 and rho. All compositions have equal unnormalized mass rho^n. The renewal hitting mass u_n tends to 1/EY (aperiodic integer lengths, or the elementary rational generating function for u_n derived from the geometric block law); it is bounded below for large n. Kolmogorov maximal inequality for centered Z=R-mu Y (finite variance) gives P(max_{k<=n}|sum Z_j|>eps n)=O(1/n). Conditioning on the hitting event proves B/n->mu in probability. The extra terminal mark contributes only O(1).

## New right-tail theorem (no Cramer exponential rate)
For each fixed delta>0,
lim_{n->infty} n^(-1/2) log P_uniform(B >= (mu+delta)n) = -sqrt(2 delta) log tau.
This is a stretched-exponential rare event, not an ordinary exp(-cn) large deviation.

Proof upper: Z has finite second moment and P(Z>t) <= C exp(-c sqrt(t)) with c=sqrt(2)log tau, because Z=l²/2+O(l) and each l has geometric mass (1+rho)rho^l. For any eta in (0,c), E[Z² exp((c-eta)sqrt(Z_+))] is finite. Set y=delta n+O(1) (account for terminal singleton), theta=(c-eta)/sqrt(y). On Z<=y, the inequality theta Z<= (c-eta)sqrt(Z_+) bounds the exponential Taylor remainder. Centering and removing only positive large Z yields E[e^(theta Z);Z<=y]<=1+C_eta theta² (negative Z bounded below). For each k<=n, split off the event that some Z_j>y (prob <=n C exp(-c sqrt(y))) and apply truncated Markov to the remainder, obtaining exp(-(c-eta)sqrt(y)+O(1)). Union over k<=n and condition on the renewal hitting event of uniformly positive mass. Polynomial factors do not affect the sqrt(n) scale. Let eta down to zero.

Proof lower: choose a first long run of length ceil sqrt(2(delta+eps)n). It leaves an unconstrained valid composition (long first run can precede either type). Its relative probability is C_(n-l)/C_n asymptotic to rho^l by the renewal mass limit above. Residual composition has typical B/n'->mu, hence with probability tending to1 the first run contributes the needed excess since w(l)-mu l=(delta+eps)n+O(sqrt(n)). Let eps down to zero. This gives the stated rate. In particular the ordinary q>1 series L(z,q) diverges at every nonzero z: the large right tail comes from a quadratic run reward and linear run-length cost, not from a defective finite-state count. The underlying run grammar is regular but its physical weight is not linear in run length.

The exact constant sqrt(2)log(tau)=0.86179043908114. This is a rigorous probability statement about the all-ones tournament's presentation fiber, not a theorem on prime gaps or global tournament spectrum. Related [rooted-class depth law](https://github.com/eliottcassidy2000/each-problem/commit/6cdb33edb6fe710e2ab4be0405db9e7555c6ef9a), [Klein's joint width-phase counterexample](https://github.com/eliottcassidy2000/each-problem/commit/e4cad585859c64ef08c8b0bc247e68a0899aa332), and historical perpendicular symmetry: the convex weight law shows why a center-balanced geometric interpretation is different from a typical orbit's physical weight distribution.
