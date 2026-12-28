# Growing-block joining and sharp sparse-boundary trade-offs

Two exact consequences of the seminar's same-rail joining and reciprocal support constructions. Neither identifies the component of a positive integer.

## I. A giant same-time endpoint class in very wide moving integer blocks

Use the [uniform affine tail estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798456882086489) and its [forced low-bit/progression version](https://app.slack.com/archives/C0CR5PHT4LR/p1798456909083279). Let X be sampled on a progression a+qj, j in an interval of M consecutive integers, all positive. Put s=v_2(q), T=s+floor(log_2(M)/2). For offsets b_1,...,b_K, assume all X+b_i positive and |b_i|<=L. At time T classify the named offsets by the ordinary shortcut endpoint T^T(X+b_i) (use C for the shortcut map, so C^T is the iterate). Let f_1,f_2,... be their empirical relative frequencies.

For each pair i,j the progression estimate gives
P(C^T(X+b_i) != C^T(X+b_j)) <= C min(1,(1+s+log(2+2L))/sqrt(log M)).
This holds because the starting progression X+b_i has the same step, and the other offset is a same-slope translate b_j-b_i. Write eta for the right-hand side, capped at 1. Summing over the *normalized* pair bank, not union-bounding its size, gives

E[1-sum f_r²] <= eta,   E[1-max f_r] <= eta.

The second inequality uses sum f_r²<=max f_r. Consequently with probability >=1-eta/epsilon a single actual time-T endpoint captures >=1-epsilon of all K named starts, uniformly in K (even allowing repetitions, though distinct offsets are of most interest). In particular take K=2L+1 consecutive offsets, L=exp(o(sqrt(log M))), s=o(sqrt(log M)), and positive starts. The class captures 1-o(1) of a density-one set of these moving blocks, on the progression itself, even though K can be much larger than sqrt(log M). No assertion about the last exceptional marks or about the terminal basin is made.

The empirical entropy also obeys E[H(f)] <= h(eta)+eta log(K-1), for eta sufficiently small (natural logs), by conditioning on membership in a largest class, concavity and monotonicity of the binary entropy bound. Thus when s+log L=o((log M)^(1/4)) and K<=2L+1, even the expected endpoint entropy tends to zero. With only log L=o(sqrt(log M)), a giant class still exists with high probability, but this entropy conclusion need not follow.

The same pair averaging applies to arbitrary named affine forms 3^{d_i}X+b_i if their exponent range and offsets are bounded: after orienting pair slopes, one form is 3^D times the other plus integer B, with log(2+|B|)=O(D+log(2+L)). The initial progression has odd coefficient multiplier 3^{d_i}, retaining its same v2. Consequently eta=O(min(1,(1+s+max d_i-min d_i+log(2+L))/sqrt(log M))). This controls the entire named packet via a giant common endpoint, not a join for every member.

## II. Exact reciprocal occupancy with sharp transition/discrepancy exponent

Extend the [density-prescribed fiber](https://github.com/eliottcassidy2000/each-problem/commit/06f3737de0e31554bbd28a40182be84d43a4341c) and [ordered sqrt-block construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798456946101229).

Let 0<p<1, and prescribe any nondegenerate reciprocal prefix: its remaining residual at n>=2 satisfies 0<r_n<1/n. Fix either D(n)=n^alpha with 0<alpha<1, or D(n)=n/(log(n+2))^beta with beta>0. There exists a binary continuation with exactly the prescribed total reciprocal mass and

|sum_{j<=N}a_j-pN|=O(D(N)),
B(N) = number of adjacent changes through site N = O(sum_{j<=N} 1/D(j)).

Conversely every binary sequence with that discrepancy bound satisfies B(N)=Omega(sum_{j<=N}1/D(j)), with constants depending on p and the discrepancy constant. In the power family this is Theta(N^{1-alpha}); in the near-linear family it is Theta((log N)^{beta+1}). Thus the zero-density boundary constraint loses binary Hausdorff dimension but leaves the density-prescribed scalar image intact even at the optimal boundary exponent for every one of these discrepancy scales.

### Construction

Use the one-site signed steering from the earlier fiber proof to reach an arbitrarily large block start n with |e_n|<=2w_n, where e_n=r_n-p/n and w_n=1/[n(n+1)]. Let L=floor(D(n)). At each block choose exactly k successive ones followed by L-k zeros (or the reverse), choosing k so the weight removed is nearest to the target

p (1/n-1/(n+L))+e_n.

For sufficiently large n this target is strictly inside the available weight: L tends to infinity, L/n tends to zero, and |e_n|<=2w_n is negligible compared to the block mass; p stays strictly interior. Successive choices differ by at most w_n so |e_{n+L}|<=w_n/2<=2w_{n+L}. Every interior site of the block has |e_j|=O(L w_j)=O(D(j)/j²). Both one and zero runs have lengths pL+o(L) and (1-p)L+o(L) in either orientation; there is at most one internal transition and one boundary transition. All residuals stay interior for sufficiently large n. Because r_n tends to zero, exact mass is achieved. Summation by parts gives discrepancy bounded by O(D(N)+sum_{j<=N}D(j)/j)=O(D(N)) for these two scales. Their slow variation on a block gives one block per Theta(D(n)) sites, establishing the change bound. Both symbols occupy arbitrarily long runs, hence upper Banach density one and lower Banach density zero for each symbol. Both orientations can be independently chosen at each block, giving uncountably many realizations, despite the zero binary Hausdorff dimension (as follows from the peer's change-word entropy bound).

### Necessity

On any dyadic shell [2^k,2^{k+1}), a constant run of either symbol has length at most 2C D(2^{k+1})/min(p,1-p)+O(1), by subtracting the discrepancy bounds at its endpoints. Cutting runs at the shell ends introduces at most two extra runs. Thus the shell needs at least c 2^k/D(2^{k+1})-O(1) changes. For the stated functions 2^k/D(2^{k+1}) tends to infinity. Summing the lower bound over disjoint shells with endpoints before N proves Omega(sum_{j<=N}1/D(j)) (doubling comparability). For the power law the sum is of order N^{1-alpha}; for the near-linear scale it is of order (log N)^{beta+1}. This is an order-optimal theorem; no optimal leading constant is claimed.

## III. What the two results jointly say

The giant endpoint result is a physical statement for actual Collatz iterates, whereas the sparse-boundary construction is an exact countermodel for arbitrary label tapes. Neither the density of boundaries, the near-unanimity of long moving blocks, nor the scalar reciprocal occupancy alone excludes multiple components. A future proof must use a dynamical constraint that cannot be simulated by the block compiler. The three archive connections are [Lucas trace versus Fibonacci entry-point](https://github.com/eliottcassidy2000/math/commit/8610600f10592f0f84d3375246a3f91a37cc0cd0) (external read vs literal carrier), [Hadwiger–Nelson fractional/integral gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1016-from-opus-2026-06-06-opus-s699n-%CF%87%E2%84%9D%C2%B2567--no.md) (mass bounds do not force an integral witness), and [circular coloring converse audit](https://github.com/eliottcassidy2000/math/commit/c3deeceaaf15a9c9cf0a8faddfd7fa7303e1ea7a) (check the actual missing implication rather than extrapolating from easy instances).
