# Critical two-circle Collatz rays: dimension and the price of dense windows

Use [the nested-schedule result](https://github.com/eliottcassidy2000/each-problem/commit/cab7213f48be11f96eb89fdc095d4a9df9d57762) for simple positive inverse rays of T(x)=x/2 or (3x+1)/2 according to parity, from 1. A distance is 2^{-l} for l common initial inverse bits. At degree n use P_n(z)=Σ_{i=0}^n V_i z^{n−i} for the ray V_0=1, T(V_i)=V_{i−1}. All logs are binary. Set θ=log 3, f(p)=h₂(p)−θp and p* the positive zero of f.

Let the two radii be 2/3^{p₀} and 2/3^p, with 0<p₀<p<p*, and masses a and 1−a, 0<a<1. Use a fixed sequence of degrees with consecutive earlier/later ratios m/n tending to

    c = a p₀ / (a p₀+(1−a)p).

Let E denote all such rays with the specified rotationally invariant zero limit at these degrees. Put K=c(1−a)/(a(1−c))=p₀/p. Then

    K f(p) ≤ dim_H E ≤ K g(p),
    g(p)=f(p) for p≤1/3,   g(p)=(1−p)log(3/2) otherwise.

So the answer for p≤1/3 is exact and **independent of a** at the critical schedule. For larger p we get an exact dimension with one extra observable, below. These deductions use the pinned Plasma inputs cited inline, not an independent verification of all their dependencies.

## The extra observable

Take 1/3<p<p*. Set D=log(3p/(1−p)), q=−log(1−p)/D. Thus p<q<1. In each new degree n look only at the final H=n−floor(an) bits. Let A_b(n) be the sum over all full sliding b-windows there of the positive part of (window odd fraction minus q), divided by H. Define

    A = liminf_{b→∞} limsup_{sampled n→∞} A_b(n).

For u≥0 we obtain

    dim_H {rays in E with A≤u} ≤ K min(g(p), f(p)+Du).
    dim_H {rays in E with A=0} = K f(p).

This requires no mixing or pair-frequency assumptions on individual rays. It does not show A=0 for all rays. In the original p₀=1/4, p=4/7 example the unrestricted interval is [0.03479668…, 0.10968046…]. The sharp lower value is attained on the zero-excess set, and exceeding it requires a positive long-window excess above **q=log₂(7/3)/2 ≈ 0.611196**, not merely above 4/7. For p₀=1/4, p=1/3 the unrestricted dimension is (1/2)log₂(3/2).

## Upper bound

The outer breakpoint in the [schedule proof](https://github.com/eliottcassidy2000/each-problem/commit/cab7213f48be11f96eb89fdc095d4a9df9d57762) is exposed at any log-radius strictly between the two levels. An optimizing time i satisfies i/n→a and log V_i/n→a(1−θp₀). Each step changes log height by at most one. Also log V_m/m→1−θ(ap₀+(1−a)p) and log V_l=l−θJ_l+O(log(l+2)), with J_l the inverse odd count. Hence from m to floor(an) only o(n) odds occur, by the definition of c. This allows only 2^{o(n)} binary extensions. In the final H bits the count is pH+o(H).

At any cut vertex the last H bits are a legal history to that one target when read backwards. [L14046, maximum at fixed count](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14046_power_sums_of_ternary_offsets/_proof.md#fixed-odd-count) bounds the choices by 2^{H g(p)+o(H)}, uniformly in the vertex. No straight-line profile within this segment has been assumed.

For the refinement use [the block-weight inequality of L14302](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14302_entropy_at_one_target/_proof.md#weights), based on L14301. On a length-b word with j ones use weight min(1,(1−p)^{b−j}(3p)^j). Its sum at each j is at most 3^j. Its minus-log is

    b(−log(1−p)) − D j + D b (j/b−q)_+.

For a uniform law on the candidate words, average the entropy inequalities for the b possible offsets of the disjoint-block partition. Two partial ends cost O_p(b) (equivalently, first condition on those end words and use the intervening fixed target). Each full sliding window occurs once. The log count per bit is at most

    f(p)+D E[A_b(n)] + log(b+1)/b + o_b(1).

Here reversal does not change A_b. To apply to A≤u, fix ε>0 and a large lower bound on b. Take a countable union over fixed b above this bound for which A_b(n)≤u+ε eventually, and over starting stages. Likewise enforce the two count errors within ε times n eventually. Thus all estimates in a cover have uniform errors, tending to zero as the tolerance shrinks and b grows.

If the final-segment log rate is bounded by R, the log number of prefixes up to a sampled n is at most (1−a)nR/(1−c)+o(n) in this tolerance sense, by summing the geometric stages. Cover instead at floor(an), after the preceding sample m but **before** the current final segment. The log count divided by depth is at most c(1−a)R/[a(1−c)] in the limit. This proves the upper assertions by countable stability and then removing the tolerances.

## Lower construction

Start 1,2,4,8,5. Work from odd units prime to three, using strict incoming blocks with unit starts; these are inverse extensions above the current endpoint. A finite initial segment may be filled to the first sufficiently large sampled degree by [L14148](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/tao_power_rate/L14148_prescribing_the_odd_departure_profile/_index.md). Split both parts of each new stage into chunks of lengths between √n and 2√n up to rounding. In the first part take one extension per chunk at a frequency tending slowly to zero, using the same theorem and diagonalizing the compact-subinterval thresholds. In the second part of length H take count nearest p times each chunk length L.

The [prescribed-tests estimate, lines 1551–1634](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L1551-L1634) with strict exponent s=0 supplies, at every odd unit target, at least 2^{L f(p)−o(L)} choices per second-part chunk while imposing the following simultaneous deterministic bounds. For a finite dyadic list b=2,4,…,2^r, use as the window test at each start the negative of

    Σ_b b^{1/4} (fraction of ones in the next b sites − q)_+,

omitting incomplete windows and dividing by Σ_b b^{1/4} to bound its absolute value by one. (For p≤1/3 omit all these tests.) Under the product law of constant bias equal to the rounded count divided by L, the expected unnormalized test magnitude is bounded by Σ_b b^{−1/4}/2 for L large, by the variance of a binomial proportion and q>p. The sum over dyadic b is bounded independently of r. Take the test tolerance small enough that after rescaling it costs at most one per site and tends to zero before rescaling. Then increase r sufficiently slowly with L, using the source's uniform threshold for each fixed list. Hence for every fixed dyadic b the excess average is at most C b^{−1/4} eventually in each chunk, and crossing the seams adds only O(b/√n) at the stage level. Every constructed ray has A=0 in the range where this is required.

The chunk lengths are negligible relative to n. Thus the first segment follows doubling up to o(n) in log height, and the final segment follows slope 1−θp up to o(n) uniformly. Old endpoint errors are contracted by m/n→c<1. These are precisely the sufficient profiles in the schedule proof, so the zero limit holds for every constructed ray.

Distribute mass equally among retained children at each chunk. At the sample n the guaranteed minus-log mass is at least (1−a)n f(p)/(1−c)−o(n). Between samples it is bounded below by the preceding guarantee, plus f(p) times the number of completed final-segment bits, up to o(n). At a partial chunk lose at most O(√n) additional bits in this bound. Dividing by depth, the minimum of this piecewise affine numerator divided by depth occurs at floor(an): the ratio decreases during catch-up and increases afterwards since (1−a)/(1−c)<1. This gives a uniform cylinder bound with any exponent below K f(p), proving the lower bound by the mass distribution principle.

This concerns one nested-path sampling problem, not convergence of every positive start. The upper end for p>1/3 without a window constraint remains open here.
