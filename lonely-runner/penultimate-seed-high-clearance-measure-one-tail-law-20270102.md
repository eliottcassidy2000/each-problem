# The barely-safe seed: exact high-clearance measure and all-height one-tail law

Chronological transfer 2564: actual [S43 record](https://github.com/eliottcassidy2000/math/commit/7940729694527e950589113a63e0e3e6eeefca04) and [its failed measure inequality](https://github.com/eliottcassidy2000/math/commit/523702d56b39f3285d6651f1b00f3f7f9922b1d4). The source correctly found the seed safe mass 426/35035 is too small for an unconditional union bound. It inferred general covering rigidity from bounded samples, not a theorem. The [prior exact Goddyn–Wong maximum ladder](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786) resolves the maximum over each one-tail family. Here we recover the full high-clearance distribution including the literal safe intervals, and a sharp minimum safe measure on the covering ladder.

Let k>=3 and B_k={1,...,k-1,k+1}, so |B_k|=k. Its maximum is 1/k, attained at each unit numerator c/k. Consider h in [1/(k+2),1/k]. Write U(k) for the units u in [1,k-1] and c=c(u) for the inverse u modulo k. Let v=k-u. At peak t=c/k define two descending slopes
rho_- = u if u>1, else k+1;
rho_+ = v if v>1, else k+1.

## 1. Exact high-clearance seed measure

Up to isolated endpoints at the lowest threshold h=1/(k+2), the safe set of B_k is the disjoint collection of intervals

[c/k-(1-kh)/(k rho_-), c/k+(1-kh)/(k rho_+)] for u in U(k).

Proof: for the consecutive core [1,k-1], in a Farey cell a/b<d/e of order k-1 the min distance is min(bt-a,d-et), because every integer fraction with denominator <=k-1 is outside the cell and has an integer representation in the unimodular endpoint basis. Thus the safe interval is centered around the mediant c/q, q=b+e, with left and right radii (1-qh)/(qb) and (1-qh)/(qe). In the specified high band only q=k or k+1 contribute positive length (q=k+2 may contribute a point). At q=k+1, the extra speed k+1 has distance <=1-(k+1)h<h above the floor, so kills that cell; at the floor it can leave at most endpoints. For q=k, the mediant numerator has c*b=1 mod k, so b=u,e=v.

If c is not +/-1 mod k, both side denominators >=2, the speed k+1 has distance >=2/k at the peak, and moves by at most (k+1)/(k(k+2))<1/k throughout the interval. Thus it does not trim anything. At c=1, reflection handles c=k-1. On the left the phase (k+1)t-1 is between (k+1)h-1 and 1/k, so above the floor it cannot be <=-h; safety requires >=h. This replaces the left radius (1-kh)/k by (1-kh)/(k(k+1)). The right radius remains as before: the phase increases from 1/k to at most 1/k+(k+1)(1-kh)/(k(k-1))<=1-h (linear inequality checked at the two band endpoints, k>=3). This proves the asserted two slopes.

Consequently the safe mass is exactly

mu_B(h) = (1-kh)[ (2/k) sum_{u in U(k)}1/u - 2/(k+1) ].

The conditional clearance distribution given clearance >=1/(k+2) is uniform on [1/(k+2),1/k], since this survival function is affine and zero at the maximum. This is an exact finite interval law, not a random-runner model. At k=12 and h=1/14 it gives 426/35035.

## 2. Literal one-tail law across every speed and threshold in the band

Let V be any integer >=k+2. Define a primitive of the one-clock safe indicator for arbitrary real x by
Psi_h(x) = (1-2h) floor(x) + clamp({x}-h,0,1-2h).
For each of the peak intervals above put theta=Vc/k, z_- = V(1-kh)/(k rho_-), z_+ = V(1-kh)/(k rho_+). Then the exact mass of B_k union {V} at h is

(1/V) sum_{u in U(k)} [ Psi_h(theta+z_+) - Psi_h(theta-z_-) ].

This follows by the literal substitution x=V(t-c/k) on each peak interval. No averaging or independence assumption is used. If V is a multiple of k, all theta are integers and reflection reduces to a sum of Psi_h(z) on the two sides. The formula also resolves the moving high-peak scale h=1/k-eta/V: z_-=eta/rho_-, z_+=eta/rho_+ exactly. Along every fixed V mod k, the rescaled mass V*mu therefore converges to the same marked finite-window formula with h=1/k. Different residues can have different limiting shapes. This is the measure analogue of the preceding maximum-only ladder.

## 3. Covering 13-speed ladder: sharp smallest safe mass

At k=12, the two slopes across all four unit peaks form the multiset 5,7,11,13 each repeated twice. The family covers all divisibility tests through 14 iff 84 divides V (the only missing tests for the seed are the multiples of 12 and 14). Write V=84w, w>=1, and h=1/14. The exact one-tail mass is

mu(V) = (1/(42w)) sum_{rho in {5,7,11,13}} Psi_(1/14)(w/rho).

The unique minimum over w>=1 is w=1, where mu(84)=563/105105 = 0.00535654821369..., and every bigger multiple has strictly greater mass. To prove it, for each rho set z0=1/rho>h. On [z0,1] the ratio Psi_h(z)/z increases until 1-h then decreases to 1-2h, so its unique minimum is at z0 because Psi_h(z0)/z0=1-rho/14<=9/14<1-2h. For z>=1, the ratio has each period's minimum at n+h and is >=(1-2h)/(1+h)=4/5>9/14. Thus increasing w strictly increases each term relative to its w=1 comparison (not necessarily monotonically between later w's). The whole covering ladder is uniformly positive in safe measure, with a sharp explicit minimum far below a naive union-bound threshold.

Example exact values: V=24:0; 36:1/1260; 84:563/105105; 168:263/30030; 252:3119/315315; 1008:4397/420420. These values are at threshold 1/14, not maximum clearances.

## 4. Independent exact replay

For k=3,...,15, V=k+2,...,k+26, and h=1/(k+2),1/(k+1),2/(2k+1), the formula was evaluated in rational arithmetic by integer gcd reduction. Independently construct all threshold endpoints (j+/-h)/s for the actual speed set, reduce modulo one, sort in a common rational denominator and midpoint-test each gap. All 975 exact masses agreed. The band-endpoint isolated points are irrelevant to measure and were not counted as intervals. The sharp minimum proof above is infinite, not a search over w.

This is a concrete quantitative replacement for the failed measure union bound in the archived adversarial seed lane. It does not imply the uniform covering-family lower bound conjectured from small samples, any Bernoulli/zeta analogy beyond its numeric context, or unrestricted LRC.
