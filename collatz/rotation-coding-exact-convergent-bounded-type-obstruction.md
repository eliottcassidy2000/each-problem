# Exact convergent spacing excludes some bounded-type Collatz rotation codings

The [actual-state complexity obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7a93fa91398cf6aefe5e92ae4b8cba465e412c63) bounds possible growth of an irrational rotation coding of the actual shortcut parity tape. The unbounded-partial-quotient argument obtains long repeats near convergent blocks. Keeping the **exact** spacing between the q phase strands, instead of a geometric fraction of it, gives an obstruction also for bounded-type slopes.

**Theorem.** Suppose a nonconstant finite-arc code of irrational rotation by α has B distinct jump endpoints and is the parity tape of a positive shortcut Collatz orbit, possibly after a finite prefix. Put γ=limsup_j log₂(x_j)/j. Then there are only finitely many partial quotients a such that

    a > (1+γ)^(B+1) − 1.

In particular for a single nontrivial half-open arc, any slope with infinitely many partial quotients ≥3 is impossible, at every density. This includes many badly approximable slopes, for instance the purely periodic continued fraction with alternating partial quotients 1 and 3. The two-valued periodic escape is not allowed by an irrational rotation. Slopes with eventually only 1 and 2 are not ruled out by the partial-quotient statement itself.

## One full partial-quotient stack, not a fraction of it

Let q=q_j be a convergent denominator, q_-=q_(j−1), a=a_(j+1), and ε_i=|q_iα−p_i|. The usual best-approximation inequality of the second kind gives min_{1≤r<q} ||rα||≥ε_(j−1). The alternating convergent errors satisfy the exact identity

    ε_(j−1)=a ε_j+ε_(j+1) > a ε_j.

Compare the rotation's code at t and t+q for all integers 0≤t<aq. Write t=r+hq with 0≤r<q, 0≤h<a. The phases in strand r advance monotonically by the same signed error qα−p_j, and the comparison sweeps one interval from depth 0 to depth a. The q swept circular arcs have length aε_j, strictly less than the minimum circular distance between their starting phases. They are therefore disjoint. A coding endpoint can cause at most one mismatch in the entire stack (one strand and one comparison in that strand). Endpoint equality with a half-open code assigns the change to at most one successive comparison. Thus there are at most B positions with differing code bits at separation q, all the way to aq, even if a is fixed and q grows.

## Packing actual-integer tests

Choose a fixed integer a₀> (1+γ)^(B+1)−1 occurring as a lower bound for infinitely many next partial quotients. Choose g>γ so that a₀>(1+g)^(B+1)−1. There is a fixed C with log₂ x_t ≤ C+g t on the entire positive tail. Starting at t₀=0 place B+1 consecutive integer half-open test intervals of lengths

    L_i = floor(C+g(t_i+q))+1,     t_(i+1)=t_i+L_i.

Take C≥1. For fixed B their total end time is q[(1+g)^(B+1)−1]+O_{B,g,C}(1), so for large q all fit in [0,a₀q). At least one has no rotation mismatch. Its two equal parity factors start at t_i and t_i+q. The same length-L parity word determines the integer's residue modulo 2^L by the finite affine shortcut recurrence (the multipliers 1 and 3 are odd). Here both actual starting heights are <2^L by construction, so they are equal, producing an actual eventual period.

For a nonconstant irrational half-open arc coding that is impossible: along any one residue class of times modulo a proposed period, the rotation phases are dense, and an eventual constant bit on that subclass would have to match every open cell. If an endpoint convention were changed at finitely many points, only finitely many time indices could be affected. The claim concerns the tail and so is unchanged.

The unconditional bound x_(t+1)+1≤(3/2)(x_t+1) gives γ≤log₂(3/2). With B=2 we have (log₂3)^3<4 (for instance log₂3<65/41, by comparing the integer powers, and (65/41)^3<4), so a₀=3 works. More generally the condition gamma ≤ max(0,ρlog₂3−1) follows from the exact affine formula and the rotation density ρ: the logged coefficient sum is (ρlog₂3−1)t+o(t) and the positive additive carry is a sum with reciprocal coefficient factors, whose largest term has exponential rate at most max(0,1−ρlog₂3). This can tighten the partial-quotient threshold when ρ is supplied.

A useful finite diagnostic for the remaining single-arc case: at each sufficiently late convergent with next partial quotient 2, both endpoints must cause mismatches in its two-block sweep. With only one mismatch, two test intervals fit, since (log₂3)²−1<2. At a digit 1 at least one endpoint must cause a mismatch (one interval fits). This is a test on actual endpoint locations relative to the starting phase, not just on the slope. It leaves nonconstant bounded-type codings with appropriate endpoint hits unresolved; no unrestricted convergence claim.

## Archive comparisons

- [Cluster-only spread salvage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21319-L21330) shows why a global safety factor can lose the intended cases. Here the exact neighboring convergent gap buys the full stack.
- [Finite 2-adic core atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35507-L35517) separates level-by-level occupancy from the final register. Here the floor packing uses actual state heights at each tested time.
- [H=7 formal boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60888-L60892) distinguishes the final mechanical argument from its exact hypotheses. Rotation coding is a genuine restrictive hypothesis here, not a consequence of observing low local complexity for a finite Collatz sample.
