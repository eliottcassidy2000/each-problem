# Which degree schedules realize a circle mixture on ONE Collatz inverse ray?

The [Plasma polynomial argument, L14503 §6](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14503_zeros_of_collatz_polynomials/_proof.md) constructs visitors separately at each degree. Here every polynomial is required to come from extending **the same physical path**. The obstruction is measured by the outermost circle, including its mass, not the average radius alone.

Use the shortcut T(2a)=a, T(2a+1)=3a+2. Take a positive inverse ray V₀=1,V₁=2,V₂=4,… with T(Vᵢ)=Vᵢ₋₁ and all vertices distinct. At degree n the polynomial is

    P_n(z) = Σ_{i=0}^n V_i z^(n−i).

Its roots, with multiplicity and weight 1/n, give μ_n. Use binary logs. Put θ=log₂3, p(r)=log₃(2/r), and let p* be the root of h₂(p)=pθ in (1/2,1). The construction uses exactly the **existence** part of [Plasma L14148](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14148_prescribing_the_odd_departure_profile/_index.md) for constant profiles in compact subintervals of (0,p*). We take this as a source theorem, not a new verification. The obstruction needs no such input.

## Criterion

Fix a probability λ on [2/3^p*,2]. Target the mixture of uniform circle measures with radius law λ along a prescribed infinite set S of degrees.

* For a single radius, every schedule works.
* Otherwise let R=max supp λ, a=λ({R}), p₀=p(R), and p̄=∫p(r)dλ(r)>0. Define B=a p₀/p̄. A ray exists **if and only if** no sequence of pairs m<n in S tending to infinity has m/n converging to a point of (B,1).

In particular on geometric schedules with n_{k+1}/n_k → L>1 finite, the exact condition is L B≥1. For a nontrivial mixture with R=2 or no atom at R one must have arbitrarily sparse scales after grouping near-duplicate degrees. More precisely the ratios of successive group representatives must tend to zero in the earlier/later convention. No mixed law works along all degrees. Checking only consecutive ratios without grouping is misleading: a long succession of ratios approaching 1 can add up to a forbidden intermediate ratio.

**7/4 example.** Give equal masses to the radii 2/3^(1/4) and 2/3^(4/7). Here p̄=23/56 and B=7/23. Degrees 3^k cannot work on one ray; degrees 4^k work, as do floor((23/7)^k) at equality. The latter ray can be sampled also at the immediately following degrees.

## Necessity: the outer part must be written after the last sample

Write L_i=log₂ V_i and s=log₂ R, b=∫log₂ r dλ(r). An inverse edge never grows faster than doubling, so L_i−L_m≤i−m for i≥m. If J_i counts odd inverse steps, then

    L_i = i − θ J_i + O(log(2+i)).

Indeed each odd factor has an extra divisor 1+1/(3V_i), and the V_i are distinct positive integers. All zeros lie in 1/2≤|z|≤2: consecutive coefficient ratios are in that interval, so use Eneström–Kakeya (or scale to monotone coefficients and multiply by 1−z, also for the reciprocal polynomial).

Set τ=log₂ v. Define

    M_n(τ) = max_{i≤n} (L_i−iτ)/n,
    F(τ) = ∫ (log₂ r−τ)_+ dλ(r).

If the target is reached along S, L_n/n→b by the root product. Also M_n(τ)→F(τ): the positive real evaluation n⁻¹log₂ P_n(v) differs from τ+M_n(τ) by at most log₂(n+1)/n. Its lower bound is the circle average of log modulus divided by n, which converges to τ+F(τ) by Jensen. For the upper bound use weak convergence with log₂|v−z| truncated below, then decrease the truncation to −∞. Rotational invariance gives the same integral τ+F(τ).

Suppose m/n→c in (0,1) along sampled pairs. At any non-atom cut τ<s, F(τ)>0. The old prefix achieves only (m/n) M_m(τ)→cF(τ), so every maximizing i is eventually greater than m. Its ratio i/n tends to t=λ{log₂ r>τ}, by the two difference-quotient bounds for slopes of a pointwise convergent sequence of convex functions at a differentiability point. Thus

    ∫_{log₂ r>τ} log₂ r dλ(r) = F(τ)+τt ≤ cb + t−c.

Send τ up to s through non-atoms to get a(1−s)≥c(1−b), exactly c≤B. A positive fraction of old history costs a genuine amount of time to get back to the outer slope, even at the maximum growth rate.

## Sufficiency: catch up, then follow the radius profile

First reduce the schedule. In the mixed case B<1. Fix B<d<1. Take the first unused m and group all subsequent n up to m/d with it, then repeat. Within groups m/n→1 uniformly, or compactness would give a forbidden limit in [d,1). Between successive representatives limsup m/n≤B. This uses the all-pairs condition. We construct on the representatives and justify the near-duplicate degrees below.

Start the ray 1,2,4,8,5. From an odd target prime to 3 we can append an inverse block of any sufficiently large length H with a prescribed count j and odd unit endpoint, as long as j/H is in a fixed compact subinterval of (0,p*), by L14148. Every interior vertex of the extension is strictly above the old endpoint. A repeated vertex anywhere in the ray would be periodic and reach 1; neither 1 nor 2 is revisited. The following useful uniform consequence includes both limiting slopes: on any segment of length ≤n one can follow a prescribed constant odd frequency in [0,p*] with cumulative error o(n) throughout and finish at an odd unit, provided the segment is long. Partition into chunks of lengths between floor(√n) and twice that length, move the requested proportions into [ε,p*−ε], and round the count in each chunk. Let ε decrease sufficiently slowly for the source thresholds to hold. A remainder shorter than √n can instead be merged with an adjacent chunk, costing O(√n) extra error. This also works uniformly for a bounded number of segments, or a sufficiently slowly growing number. For a single radius concatenate successive chunks with negligible lengths relative to the accumulated length, for example lengths j at stage j, with the same slow clipping convention. Then J_i/i→p(r); the potential argument below gives that circle on all degrees.

For a mixed law, approximate the distribution of u=log₂ r by finite laws λ_l in log coordinates: keep its top atom a at s and replace each bin below s by its conditional mean, with mesh tending to zero. These preserve b and have top slope ≤s. Put F_l(τ)=∫(u−τ)_+ dλ_l(u), and let H_l(t) be the integral from 0 to t of their decreasing quantile on the unit interval. Thus H_l(1)=b and max_t(H_l(t)−τt)=F_l(τ).

Let c=m/n for successive representatives. First suppose a>0. Then B<a since p̄>p₀, so eventually c<a with a uniform gap. From the previous endpoint (normalized time c, height cb up to o(1)), draw a straight line to (a,as), then follow H_l from a to 1. The line's slope is

    u_c = (as−cb)/(a−c),    s≤u_c≤1+o(1)

by limsup c≤B, including equality. Clip it at 1 if necessary. It lies below the original leading line st up to o(1). All the slopes can be followed with the blocks above using frequency (1−u)/θ. If a=0, c→0, so just follow H_l restricted to [c,1] with an o(1) vertical offset. Round transition times to integer indices.

For clarity about error accumulation: the absolute normalized error of the new final height from b is at most c times the previous such error plus o(1), hence tends to zero since c stays below 1. Likewise the maximum positive excess of L_i/n over s i/n is o(1): on the old part it is multiplied by c and on the new part the preceding construction bounds it by o(1). These two estimates are uniform for l increasing sufficiently slowly.

The old prefix cannot create an unwanted maximizing term. Its contribution is at most c(s−τ)_+ +o(1)≤F_l(τ)+o(1) when a>0, and o(1) for bounded τ when a=0. Conversely every needed maximum occurs on [a,1] or at 0 if a>0: the discarded profile before a was linear. If a=0 we lose only O(c) on bounded τ. We conclude that M_n−F_l→0 uniformly on compact τ intervals. At every intermediate sampled degree n' grouped with n, only o(n) terms were appended and each new step raises L_i by at most 1. Thus the same estimate holds with the same finite law, since L_n−nτ is already among the old terms.

## Why slowly refining finite laws suffices

For a fixed finite radial law, convergence of these maxima to its F_l implies weak convergence of zeros to its rotation-invariant mixture. Here are the details so that no assumption about uniqueness of potentials on a thick annulus is needed. Along a weakly convergent subsequence let U be the logarithmic potential of its zero limit and V(z)=∫max(log₂|z|,u)dλ_l(u). Average log modulus over a circle of radius δ about z; this replaces the singular kernel by log₂ max(δ,|z−w|). Positivity of coefficients bounds the average from above using P_n(|z|+δ); sending δ to zero gives U≤V. At positive z the average also dominates the center evaluation, so U=V there. Off the finitely many circles V is harmonic; by the strong maximum principle U−V vanishes in every complementary region, each of which meets the positive axis. The circles have area zero. The distributional Laplacian now gives the desired zero law.

In particular for each finite law and tolerance 1/l in weak distance there is a finite accuracy test on M_n (a bounded τ interval, positive tolerance and minimum degree); otherwise a contradicting sequence converging on all compacts exists. Use law l only at sufficiently large stages so its test passes, including every grouped degree. This is possible by the preceding uniform error estimates: first allow the number of bins to grow slowly enough that the chunk errors vanish, then slow it further for the tests. In the case a=0 the O(c) loss on each fixed test interval also vanishes. The finite laws tend weakly to the target law. This proves sufficiency for arbitrary λ, not just atomic λ.

The result is an existence and obstruction theorem for one nested family, not an entropy count of all such rays or a claim that all positive integers reach 1.
