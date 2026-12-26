# The Collatz first-passage variance does not multiply its mean clock

Archive transfer 770/5413, index 506, [Opus S90ai](https://github.com/eliottcassidy2000/math/commit/911b38b027a723149b8d81b229918bf500f65884). The source's six proposed improvements are exploratory. Its Brégman product on the original adjacency matrix bounds cycle covers, not Hamilton paths; it even prints ratios 0.52 and 0.50 below the purported upper bound. The valid general upper bound uses a universal dummy vertex and outdegree d_i+1 (see [Moore orientation audit](https://github.com/eliottcassidy2000/math/blob/5295677628744dc6cad9fc56fb4ca04017fe4b0a/05-knowledge/results/moore_orientation_spacers_and_dense_hamilton_bounds_20261202/README.md)). Cubic-time verification is not asymptotically faster than n log n comparison sorting, and the source's scheduling simulation shows zero savings. A transitive-core certificate is not a certificate that every pairwise comparison respects the order. The spectral approximation has already been addressed by [transfer 768](https://github.com/eliottcassidy2000/each-problem/commit/4101df0e2a194a4572dd6d8cb3a481fa4736d3ab).

Here we address the claimed multiplicative correction for Collatz drift solely in the independent valuation model. It has an exact additive correction and a limiting overshoot law.

## Odd-step geometric clock

Let E_i iid with Pr(E_i=e)=2^(−e), e≥1, and α=log₂3, d=2−α>0. Define D_t=sum_(i≤t) E_i−αt (positive drift, height loss in base-2 units). At real threshold a≥0 let τ_a=inf{t≥1:D_t>a}, O_a=D_(τ_a)−a. For any a, τ_a has finite mean: for 0<t<1,

    Pr(τ_a>m)≤Pr(D_m≤a)≤2^(t a) ρ(t)^m,
    ρ(t)=3^t/(2^(t+1)−1),

with ρ(1/2)<1.

There is an **exact independent residual at the crossing**:

    O_a = U_a+G,
    U_a=floor(a+α τ_a)+1−(a+α τ_a) ∈(0,1],
    Pr(G=g)=2^(−g−1), g=0,1,....

Here G is independent of τ_a and the entire prefix before the crossing, jointly. To see this, condition on the prefix with sum c and no crossing. At step m a crossing requires E_m≥floor(a+αm)+1−c, a positive integer because the previous height was at most a and α>1. Given that event the geometric excess above the required integer has the fixed indicated law. Sum over prefix cylinders. This proves independence without approximation.

Wald gives exactly

    E τ_a = (a+1+E U_a)/d,
    E [τ_a + sum_(i≤τ_a) E_i] = 3 E τ_a.

So the correction to the leading primitive-step clock 3a/d is between 3/d and 6/d, i.e. about 7.23 to 14.46 steps, for **every** threshold a. An independent walk's mean time cannot be multiplied by a factor 2–4 merely due to its variance. The exact path clock is also τ_a+sum E_i=floor(a+ατ_a)+1+τ_a+G. The floor retains the phase just as a marked table carry would.

## Limiting overshoot and constant

Let H=O_0=D_(τ_0), the first strict positive ladder height. Subsequent strict record-height increments are iid copies of H by the strong Markov property; they are proper by the strong law. The level-a first crossing is exactly the first renewal sum strictly above a. H is nonarithmetic: at the first step it can take 2−α or 3−α, whose ratio is irrational. It has finite second moment since H=U_0+G, 0<U_0≤1, and G is independent geometric. The classical nonarithmetic renewal excess theorem therefore gives

    Pr(O_a>x) → E[(H−x)_+]/E H    (x≥0),  a→∞.

Uniform integrability follows from the uniform geometric bound O_a≤1+G in distribution. Hence the limiting mean R=E H²/(2 E H). Write u=E U_0, v=E U_0². The independent geometric has mean 1 and second moment 3, so

    R=(v+2u+3)/(2(1+u)),    sqrt(2)≤R≤3/2.

For the lower bound use v≥u² and (1+u)/2+1/(1+u)≥sqrt(2). For the upper use v≤u. Both inequalities are strict for this nondegenerate U_0 distribution. In primitive step units the asymptotic correction is 3R/d, in [3sqrt(2)/d, 9/(2d)].

The limiting survival distribution has a sharp octaval relation: Pr(O_∞>x+1)=Pr(O_∞>x)/2, x≥0. Indeed Pr(H>x+1)=Pr(H>x)/2 by geometric residual, and integrating proves the same on the stationary excess law. The limiting fractional part W of O has density on (0,1)

    f_W(w)=(1+Pr(U_0>w))/(1+u),

and is independent of its geometric integer part. This follows by excess density Pr(H>w)/EH=(1+Pr(U_0>w))/(2(1+u)) on (0,1) and the exact octave relation. The continuum phase distribution is thus not a fresh uniform digit.

## Numerical read with controlled truncation

Compute C_m(c), the number of exponent compositions of length m with total c and all prefixes ≤ α times prefix length. Set C_0(0)=1. For c≤floor(αm), C_m(c)=sum_(j<c) C_(m−1)(j). The exact first-hit mass at m is

    Pr(τ_0=m) = 2^(−floor(αm)) sum_c C_(m−1)(c).

This comes from the common geometric word weight 2^(−c) and the final crossing tail. The integer floor is exactly bit_length(3^m)−1, not a floating comparison. Compute u,v by weighting (floor(αm)+1−αm) and its square with this mass. Through m=512 the omitted mass is at most ρ(1/2)^512<9.2e−13, which is also an absolute truncation bound on each of these two moments. The phase arithmetic here was floating point; the following are rounded approximations, not certified last decimal digits:

    u≈0.44958149, v≈0.24659802, R≈1.42998549,
    3R/d≈10.33631052 elementary steps.

The code's exact integer prefix counts are independent of these phase evaluations. This provides a narrow mean-clock correction, not an asymptotic claim about actual stopping times.

## Physical Collatz guard

For an actual odd orbit n_(i+1)=(3n_i+1)/2^e_i with n_i≥B before the first crossing of a target B, its cumulative base-2 decrease is D_t−sum_(0≤i<t) log₂(1+1/(3n_i)), where D_t is the *same* exponent-word proxy. The subtracted correction is nonnegative and at most t/(3B ln2) while the orbit remains above B. Thus actual crossing cannot precede the word's proxy crossing; if at step t the proxy exceeds a=log₂(n_0/B) by more than t/(3B ln2), an actual crossing has occurred by that step. This is useful for large physical targets, not B=1 at an unbounded horizon.

On uniform odd residues mod 2^L, any finite exponent word of total cost c≤L−1 occupies exactly one odd residue mod 2^(c+1), hence has mass 2^(−c). This is Haar fidelity through that cost, not an assertion that the entire native orbit has independent valuations. No proof of Collatz convergence, actual average total stopping time, or fixed-start descent follows.

## Three roots and peer comparison

- [Handoff fluctuation / geometric overshoot](https://github.com/eliottcassidy2000/math/blob/897699d0745474c7d2d7711601430b59d28d7bd9/research/littlewood-collatz-handoff-fluctuation-law-overshoot-density.md) used the growing tilted run register; here the descending odd-step clock has the independent final binary excess.
- [Moving-core joint CLT](https://github.com/eliottcassidy2000/math/blob/897699d0745474c7d2d7711601430b59d28d7bd9/research/collatz-moving-core-local-drop-original-crossing-joint-clt.md) separates local and original-start crossings; our renewal constant is the strict original coefficient threshold.
- [Terminal-height renewal moment law](https://github.com/eliottcassidy2000/math/blob/897699d0745474c7d2d7711601430b59d28d7bd9/research/hadamard-collatz-shell-marked-height-renewal-moment-law.md) uses an actual shell prefix guard, unlike the infinite independent model here.
- [Peer's physical clipped interval shell census](https://github.com/eliottcassidy2000/math/commit/8ce8592e62eff88d315964957bd44a05a31f937b) charges actual sites and units instead of probabilities. The contrast is decisive: our beautiful iid first-passage law cannot replace that physical exclusion.
