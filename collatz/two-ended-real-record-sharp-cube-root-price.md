# Sharp cube-root correction for distinct two-ended Collatz record integers

Use the [two-ended shell definitions and mod-nine lift](https://github.com/eliottcassidy2000/each-problem/commit/41b9a11760480c47f4c6452537cee500111b6251). This refines both bounds there. In natural logs, with a=log₂3, σ=H₂(1/a), v=a(a−1), λ=log(a/(a−1)),

    log |R_n| = σ n log 3 − C n^(1/3) + o(n^(1/3)),
    C = (3/2)(π² v λ²)^(1/3) = 3.1306629995…

In fact for uniformly selected distinct endpoints, all but an exponentially small fraction on the cube-root scale have **every** witnessing start x satisfying

    log₂(y/x) / n^(1/3) → t₀ = (π² v / λ)^(1/3) = 2.09387547…

Here the exceptional bound holds for each fixed tolerance. The upper bounds do not need 2^N≤3^n. The lower bounds satisfy even that extra condition. This is local: the shortest suffix at a first record from a much earlier source need not begin at its own minimum, and these are not necessarily outputs of the [minimum-restart compiler](https://github.com/eliottcassidy2000/each-problem/commit/ffc0c429928d6df3ebb16ca7555efe0f49b3c3ea). No claim of descent.

## Sine test for the strip

Use independent gaps with law p(1−p)^(g−1), p=1/a, so X=a−g has mean zero, variance v and exponential tails. A full word has probability exactly

    3^(−σ n) exp(λ D_n),    D_i=ai−Σ_{j≤i}g_j.

For a strip [0,L] of width tending to infinity, the probability of staying within it for l steps is at most

    O(√L) exp(−(π²v/2+o(1)) l/L²)

uniformly in initial location, and at least

    c_ε exp(−(π²v/2+o(1)) l/L²)

if starting in [εL,(1−ε)L]. All o(1)'s here depend on L, not l.

To prove this, take b=√L and discard jumps |X|>b for the lower bound. For the upper bound test against a sine on [−b,L+b], for the lower against a sine on [0,L]. In each case let w be this sine interval's width, z its left endpoint, h=π/w. Choose s=O(h²) satisfying

    E[exp(sX) sin(hX) ; |X|≤b] = 0.

At zero the expression is O(h³) by centering and the exponential tail, and its derivative is hv+o(h) uniformly at |s|≤C₁ h² for each fixed C₁. Thus a sufficiently large fixed C₁ works by continuity. The function f(u)=exp(s(u−z)) sin(h(u−z)) is an exact eigenfunction of the unrestricted truncated expectation with eigenvalue E[exp(sX) cos(hX); |X|≤b]=1−vh²/2+o(h²).

For the lower bound rejected landings are in the adjacent nonpositive arcs of the sine, so killing them increases the expectation. For the upper bound they lie in the padded nonnegative interval, so killing them decreases it. Restoring large jumps in the upper bound costs O(exp(−c b)) in absolute value per step, hence o(L^−2) relatively since min f on [0,L] is ≫L^−1/2. Iterate these positive-operator inequalities and compare f with 1. This proves both estimates without presuming a continuous walk.

## Upper bound

Put W=n^(1/3). A real two-ended witness has x≥y/2^n>(3/2)^n/3, because no odd step gains more than a factor two. Every odd site is ≥x. Hence the entire multiplicative correction from the +1's has binary logarithm at most n/(3x log 2)=o(1). Every prefix satisfies

    −o(1) ≤ D_i ≤ D_n+o(1),    log₂(y/x)=D_n+o(1).

There is at most one shell integer per word. Sort terminal D_n into intervals [tW,(t+δ)W) of fixed mesh δ>0, including slightly negative values in the first interval. The strip upper bound, after division by the minimum word mass in that bin, costs at most

    3^(σn) exp{−W[λt + π²v/(2(t+δ)²) + o(1)]}.

The tail D_n≥TW costs ≤3^(σn) exp(−λTW) by total probability. Take finite T large and then δ down to zero. The minimum of λt+π²v/(2t²) is C, unique at t₀. The same bound strictly improves away from every neighborhood of t₀.

## Lower bound, including the terminal position

Fix t>0, L=tW, and 0<ε<1/20. Use either starting pair (1,1) or (1,2), followed by ceil(2εL/(a−1)) gaps of one. For both choices the current D is 2εL+O(1). In the middle track D relative to the value for (1,2); the other path is higher by exactly 1. Keep the reference in [εL,(1−ε)L] until a short final steering stage. By the lower sine estimate this costs at worst

    exp{−W[π²v/(2(1−2ε)²t²)+o(1)]}.

Reserve ceil(24/ε) blocks of floor((εL/10)²) steps at the end of the middle. From any point in that interval steer toward (1−2ε)L. Demand in each block an increment of size between εL/20 and εL/10 toward that target, with all partial displacements at most εL/2 in absolute value. Each block has conditional probability ≥1/20 eventually: the CLT gives a limiting one-sided interval probability >0.1, and Kolmogorov's maximal inequality loses ≤0.04. At the block ends a point farther than εL/10 moves closer by at least εL/20, and the εL/10 neighborhood is invariant there. Therefore all steering positions stay between εL/2 and (1−ε/2)L, and the final position is within εL/10 of the target. The total steering cost depends only on ε.

Finish with one gap in {1,2,3} adjusting the total suffix length after the initial pair to a multiple of three, then ceil(4εL/(a−1)) gaps of one (include these when choosing the adjustment). All lengths have been reserved in advance, the middle including steering uses n−O_ε(L) gaps. Each path is now strictly positive in D after time zero and ends at D_n≤(1+3ε)L for large n. It clears every earlier D_i for i≤n−2 by more than a−1, since it rises past the whole steering strip and has a straight final buffer. These are exactly the two real guards of the linked lift proof.

Counting with the (1,2) reference law, the prescribed initial and terminal buffers cost exp(−O(εL)−O(1)), including the adjustment. Each resulting word weighs at most 3^(−σn) exp(λ(1+3ε)L). For each suffix use the mod-nine choice to put a positive terminal integer in the shell. The lift proof loses at most O(n²) in multiplicity. Consequently the limsup of the normalized log loss is at most λt+π²v/(2t²) after ε tends to zero. Taking t=t₀ proves the formula. The strict upper gap away from t₀ proves the claimed concentration on integers, not just on words.
