# Exact global gap cutoff and free-observer mass versus marked transport (S544)

Transfer 1837: [Oracle S544](https://github.com/eliottcassidy2000/math/commit/cc25f036b1b9252b83fb853febd5755e500fbdc3). Independently audited by arithmetic_bridges. The gap lower bound and free-position averaging are exact; neither proves the fixed-observer transport conjecture.

Let n≥3, with distinct integer speeds after subtracting the marked observer's speed. For the largest-gap theorem use sorted nonnegative speeds 0=v_0<v_1<...<v_(n−1)=B with gcd1 and observer0. Let G(t) be the largest cyclic gap of all n labeled phases, counting zeros on collision, and f(t)=min_{i>0}||v_it|| be the observer collar.

## Exact global gap equality and rational separation

G(t)≥1/n for every t, with equality iff all n cyclic gaps equal1/n. Because the observer is phase0, that equality forces n v_i t∈ℤ for each i. Bézout and primitivity imply nt∈ℤ. Thus t=a/n; to cover all n residues the numerator must be a unit modulo n and the speed residues modulo n must be exactly a complete residue system. Conversely these two conditions ensure equal gaps. In particular
min G=1/n iff the named speeds form a complete residue system mod n,
and the equality times are precisely the unit fractions a/n.

This property is not equivalent to AP tightness: (0,1,5) has min G=1/3 at t=1/3 but max observer collar1/2 at t=1/2. Thus a non-AP bank can have minimum global gap exactly the regular-polygon value, with strictly looser local witness. The global and local extrema are different reads.

Moreover min G occurs at a rational time of reduced denominator at most 2B. Cut time by all collisions v_it≡v_jt mod1, including observer wraps: each event denominator≤B. In each open chamber the cyclic order is fixed and every cyclic gap is an affine function of t with integer intercept and a nonzero integer slope in [−B,B]. G is their upper envelope. At an interior minimum, active affine slopes must bracket zero, hence two opposite slopes have equal values; their intersection is rational of denominator at most 2B. If a minimum is at a chamber endpoint, its denominator is at most B. Consequently if min G>1/n then
min G≥1/n+1/(2nB).
Indeed G at the minimizing rational time has denominator≤2B, so its strict positive difference from 1/n is at least 1/(2nB). This is a genuine finite-height separation, not a numerical sample. For (0,1,3), e.g., min G=2/5 and max collar1/2.

## The correct free-observer defect and quantitative averaging

A gap among *all n points* cannot contain the observer in its interior. Marked loneliness means both gaps incident to that observer have length at least1/n. If we remove the observer, the remaining n−1 runner phases have cyclic gaps h_i. For a hypothetical free test observer at angular position θ, the exact measure of legal θ at this time is
A(t)=Σ_i (h_i−2/n)_+.
Each runner-only gap contributes exactly its open middle of length h_i−2/n when positive, with endpoints permitted for the closed inequality. Zero-length contributions do not affect measure. The largest all-point hole of the archive is a different object.

Let D=max_{i>0}v_i−min_{i>0}v_i be the span of the other runners, positive since speeds are distinct. For u=min(t,1−t)≤(1−2/n)/D, rotate the runner-only configuration by its extremal speed times t; the runner positions occupy an arc of span at most D u. There is therefore a runner-only gap of length at least1−D u, so A(t)≥1−2/n−D u. The two end intervals of this length do not overlap because D≥n−2≥2(1−2/n) for n≥3. Integrating gives
∫_0^1 A(t)dt≥ (1−2/n)²/D.

Equivalently if θ is an independent uniform spatial offset, then the averaged fraction of jointly safe (t,θ) is at least (1−2/n)²/D. This is positive for every bank, with equality for the two-runner AP relative example (n=3, D=1), where the free length is the sum of two endpoint triangles in t. But the fixed θ=0 may have zero *open* safe measure, as the endpoint observer of the full AP does. Fubini over the additional offset is thus a meaningful global-space guarantee and cannot be replaced by a claim that the hole automatically sweeps the actual observer. Rotating the entire system including its observer changes no relative distances; rotating just the test observer is a different dynamical problem.

Connections: [S541 AP exact maximum and Farey law](https://github.com/eliottcassidy2000/each-problem/commit/9c9a3e1f84e91f7cb63bf06becd21f0982fd08c6), [S543 critical-window slope measure](https://github.com/eliottcassidy2000/each-problem/commit/f96cfa5eada8d328b8b7734e8c539e4896d3ff72), and [S540o marked relative vine](https://github.com/eliottcassidy2000/each-problem/commit/add37b340660f3987babb072ff1344148d920274). Global hole existence, free observer area, and fixed marked transport are explicitly different predicates. This quantitative distinction is a reusable test for proposed spread-to-local-emptiness arguments.
