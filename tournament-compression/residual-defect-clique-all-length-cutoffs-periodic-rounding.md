# After resumming length 5, four active lengths are necessary; all cutoff errors are eventually periodic

This extends the [3-resummed Burnside defect bound](https://github.com/eliottcassidy2000/each-problem/commit/602b75df39a72549bb878de11a5b86e74ad1f57f). Independently of how the exact resummation is implemented, consider the residual incompatibility graph on odd cycle lengths at least m, with m≥5 odd fixed and edges for neither length dividing the other. Let E_m(n) be its largest edge count with total permutation mass at most n.

Let r be the largest integer with (r−1)(r−2)<m and take a_i=m+2(i−1) for 1≤i≤r. Put S=Σa_i, Q=Σa_i², D=S²−(r−1)Q, w_i=S−(r−1)a_i, g=gcd_i w_i. Then

    E_m(n) ≤ c_m n²,             c_m=(r−1)/(2D),
    E_m(n)= c_m n²−O_m(1),
    equality iff D/g divides n (n>0), with unique maximizing profile x_i=n w_i/D.

In fact c_m n²−E_m(n) is eventually **periodic of period D/g** (not necessarily its least period). For m=7 this gives lengths 7,9,11,13 in proportions 19:13:7:1, weighted cost 340, and depth 3n²/680−O(1). It genuinely needs the fourth length, not just 7,9,11.

## Continuous extremum

Relax to f=Σ_{a<b} x_a x_b under Σ a x_a≤n. For any fixed finite support its lengths can be replaced by the first equally many allowed ones, saving cost unless already initial. Rescale to use mass n, strictly improving any positive f if cost was saved. Therefore an extremum on any finite initial set uses an initial segment. With s active lengths, X=Σx_i, the active stationarity equations are X−x_i=μ a_i, so positivity of the last x requires (s−1)(s−2)<m. If one more active length fits this positivity criterion, transferring an infinitesimal mass to it has positive derivative: X−μ a_(s+1)>0, equivalent to s(s−1)<m. A one-length solution has zero objective and is not maximal. Thus the unique continuous extremum uses exactly r lengths when available. Substituting gives x_i=n w_i/D and f=μn/2=c_m n². Since the products (r−1)(r−2) are even and m is odd, all active and inactive transition inequalities are strict. No active length divides another: all are odd and their largest is <3m (indeed r−1<m). So the relaxed optimum is valid for the true defect graph. Its ray has least positive integral mass D/g.

Rounding on the active segment and correcting weighted mass by a bounded integer combination of m,m+2 (coprime) preserves nonnegativity for large n. The first derivative vanishes for every mass-preserving displacement, so rounding loses only O_m(1).

## Why no longer length can enter an eventual integer optimum

Normalize by n. The feasible nonnegative sequences are compact in the coordinate topology and their ℓ¹ tails are uniformly ≤1/A beyond length A, hence f is continuous. Any accumulating sequence of asymptotically maximizing profiles converges in ℓ¹ to the unique continuous optimum: replacing an outside positive coordinate by a shorter missing one improves any optimizer with such a gap, and an infinite active set would contradict X−x_a=μa for arbitrarily large a (or compress its first absent position and use finite approximations). More explicitly, an infinite support at a maximizer gives finite support perturbations between any two active lengths, hence the same positive constant μ, with positivity coming from X−x_a>0. The normalized optimum uses all its mass on the active segment, so weighted mass outside and unused weighted mass both tend to zero as well.

Near the normalized optimum y*, transfer outside weight to the first active coordinate, shrinking each outside x_b by the same proportional factor. Per unit weighted cost transferred from b, the gain derivative of f is (X−x_m)/m − (X−x_b)/b. At the optimum this is μ−X/b≥μ−X/a_(r+1)>0 uniformly, and remains bounded below by a positive constant throughout this short transfer path. Adding unused cost to x_m also gains a uniformly positive derivative. Therefore one outside integer cycle or one unused unit of mass costs Ω_m(n) in unnormalized f, larger than the bounded rounding loss. For large n, the true integer maximum is attained entirely in the initial segment and exhausts mass n.

On its fixed mass hyperplane the quadratic deficit at the optimum is coercive: for d perpendicular to a,
 
    −2(f(y*+d)−f(y*)) = ||d||²−(Σd_i)² ≥ [S²/Q−(r−1)]||d||².

The bracket is positive because D>0. All optimizing integer points stay a bounded distance from the continuous center. Advancing n by D/g translates the relevant mass hyperplane and its integer points by the integer vector w/g, leaving both displacement and quadratic deficit unchanged. For sufficiently large n the bounded displacement points remain nonnegative in both directions, proving eventual periodicity. This is a statement about exact finite termination in the residual combinatorial graph, not required approximation depth or a full Burnside evaluator.
