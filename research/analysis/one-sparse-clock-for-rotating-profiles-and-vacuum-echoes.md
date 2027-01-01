# A sparse scale clock for returning flows and oscillating curvature

Two different mechanisms in the [December 31 release](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/history.md#december-31-2026) admit the same observation theorem. This is a deduction **conditional on the stated asymptotic records**, not a verification of singularity formation, stability or the field equations.

* [Family 388, V, definition of tracking](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-V-Returning-profiles-and-control-across-viscosities-December-28-2026/build/main.tex#L229-L269) gives an L⁴-valued rescaled signal approaching a profile W(s) with W(s+D)=R·W(s). A rotation-invariant norm could miss all its motion.
* [Family 390, V, stable attractors](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/build/main.tex#L226-L267) gives K(ρ)=Aρ^(−ν)(F(log ρ+B)+O(ρ^ε)), with F periodic, C¹, sign-changing. The [opposite-threshold proposition](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/build/main.tex#L289-L338) handles unknown bounded positive gains even without knowing the terminal time. The observation problem here is different: the remaining-time clock is available, and we want the **whole waveform**.

## One deterministic clock, independent of all periods and rotation angles

Use s_n=n^(3/2), n=1,2,… . Its gaps go to infinity, so only O(S^(2/3)) samples are needed up to log scale S. Suppose a record taking values in a real or complex Banach space has the form

    Y_n = exp(ν s_n) [ f(s_n) + o(1) ],
    f(s) = Φ(sω mod 1),

where ω is a finite real vector and Φ is continuous on the torus, with f not identically zero. No lower bound on its occupied fraction is required. The exponent and the **parametrized limiting signal** f are uniquely specified by these data, even after arbitrary corruption or erasure on a set of indices of upper density zero. Neither a particular choice of ω and Φ nor a hidden rotation fixing every observed state need be unique.

With no corruptions, the maximal observed log slope

    max_{N≤n<2N} log ||Y_n|| / s_n

is ν+O(N^(−3/2)), interpreting log 0 as −∞. The same exponent estimate survives unknown positive gains uniformly bounded above and away from zero. Exact waveform identification does not hold for arbitrary such gains.

**Proof.** For fixed u≠0 the average of exp(2πiu n^(3/2)) over N≤n<2N is

    O( |u|^(1/2) N^(−1/4) + |u|^(−1/2) N^(−3/4) ).                 (1)

Indeed the phase in cycles has second derivative of absolute size comparable to h=|u|/√N. For small h the consecutive phase increments are monotone with spacing comparable to h. Delete increments within √h of an integer. They cost O((Nh+1)/√h) since the range visits O(Nh+1) integer neighborhoods. On each intervening interval sum the exponentials by writing the current value as the next difference divided by exp(2πi·increment)−1. The reciprocal has endpoint bounds and total variation O(1/√h) on a single such interval, by the cotangent formula. Summing and dividing by N gives (1); large h is trivial.

For any finite collection of signals, take the joint vector of frequencies. The samples become equidistributed on the closure H of the joint real orbit: characters constant on H have mean one; for every other character (1) gives zero in the limit. Trigonometric approximation gives the assertion for every continuous function. This also works on initial segments by dyadic subdivision. It covers arbitrary resonances **without** replacing the joint law by a product. In particular the average of every bounded continuous joint observable agrees with its continuous-time average. An o(1) perturbation of the log sampling times is harmless by uniform continuity on H.

If a continuous function on H is nonzero somewhere, it exceeds a fixed positive threshold in norm on an open set of positive Haar measure. Thus a positive fraction of each sufficiently late dyadic block sees its signal above threshold. Boundedness from above and one such sample from below prove the log-slope estimate. With possible corruptions one can instead characterize ν as the supremum of real t for which log ||Y_n|| / s_n exceeds t on a set of positive upper density. For any two candidate records with the same exponent, the norm of the difference of their normalized profiles tends to zero off a density-zero set. Apply the same open-set argument on the joint orbit to show the profiles agree everywhere. This is identifiability from an infinite stream, not a uniform stopping test over unknown frequencies.

## Applications

**Rotating return.** Choose a one-parameter rotation R_s with R_D=R. Then R_(−s)·W(s) is periodic. Consequently W itself is continuous on a two-frequency orbit (the return phase and the angle of R_s). A fixed time shift or orthogonal change of coordinates preserves this description. In the stated tracking regime, take ℓ_n=exp(−s_n), observe at physical time T−ℓ_n²/2 about the known site z, and use the full L⁴ field scaled as in the paper. The theorem recovers the pose path, not merely its circle or torus of limit points. Distinct paths have positive average bounded separation. This needs the centering and scaling data, not just one speed reading.

**Curvature.** Put ρ_n=exp(−s_n). Here f(s)=A F(B−s); the signal and ν are both determined, including the oscillation up to the given amplitude and phase conventions. The exponent alone also tolerates a bounded additive offset since ν>0. A temporal sign change is not needed by this sparse-clock proof. No identification of the entire spacetime follows. With multiple synchronized observations of either kind, joint measurements retain exactly the resonances of the combined log clock.

**Why the sampling law matters.** At the integer clock a nonzero scalar sin(2πs) is completely invisible. More generally any finite list of sample times can be missed by a nonzero smooth periodic bump. These are obstructions in the observation model, not asserted PDE examples. Nor can sparse sampling identify an arbitrary continuous periodic waveform after a fixed positive fraction of adversarial erasures: with period one take a smooth perturbation supported on an arc of smaller length, then erase its visits.

**Analytic refinement.** If the competing functions Φ are real analytic on their tori, strictly less than half arbitrary corruptions is enough for uniqueness of the exponent and signal. H is a connected subtorus (closure of a connected subgroup), and a nonzero analytic discrepancy on it has measure-zero zero set: apply a separating real linear functional and the scalar analytic zero-set theorem, or use local power series and induction by Fubini. For two putative records the common clean indices have positive lower density. Normalize by the larger exponential. If exponents differ this would make the larger profile tend to zero on those indices; if equal, the difference would tend to zero there. Both contradict equidistribution by shrinking closed norm sublevel sets unless the discrepancy is identically zero. Half is sharp by alternating two different constant signals. The source's C¹ assertion alone does **not** justify this refinement.

The clock is an alternative to the archive's [sparse two-prime lag sequence](https://github.com/eliottcassidy2000/math/commit/8e69e9f2c560e39e953a82821a0c9a671808d35e). That argument extracts individual frequencies. Here the primary invariant is the entire joint continuous orbit, so absolute summability of Fourier coefficients is not assumed.
