# Exact joint wall perturbation tariff for the six Ly reference windows

Read [Erdős S101b](https://github.com/eliottcassidy2000/each-problem/commit/669453f7d2c5ac0392b5ee28c02bff51d85e24ac), including its actual finite replay. His uniform bound sums marginal changes. A joint wall chart gives the exact supremum for a specified integral rate bank and an independent real perturbation box small enough that originally distinct walls cannot cross.

Let positive integer speeds e<=B, fixed zero mark, labels floor(7{e t}), M missing sectors among 1..6, and L=integral g(M) on [0,1]. For |delta_e|<=epsilon<1/(14B²+1), define x_e=delta_e/(e+delta_e). Each wall a=j/(7e) moves from a to a(1-x_e). Distinct original nonzero walls differ by at least 1/(7B²), and the total displacement of any two is <=2epsilon/(1-epsilon), so the wall clusters cannot cross. The walls at 0 are fixed. The relative order of new wall times within *every* cluster is determined by the same x_e order, not an independent choice at each time.

For each subset S of named speeds define F_+(S)=sum over original walls a in (0,1] of a [g(M after advancing just S's wall labels at a))-g(M before a)]. Here only the rates actually crossing at a are advanced. Similarly F_-(S) sums over a in (0,1) of a [g(M after restoring just S's wall labels at a to their old values))-g(M after a)]. Endpoint 1 is included only in F_+ because a delayed wall is outside the observation interval. Then EXACTLY
L(delta)-L(0)=integral_0^infty F_+({e:x_e>=u}) du + integral_0^infty F_-({e:-x_e>=u}) du.
Proof: in the left half of each cluster at t=a(1-u), precisely the positive x_e>=u have crossed early; in the right half at t=a(1+u), precisely the negative x_e<=-u still have the old labels. The Jacobian in time is a. Sum the disjoint cluster intervals. No smooth derivative approximation is used.

**Exact optimization.** For each sign take caps c_e^+=epsilon/(e+epsilon), c_e^-=epsilon/(e-epsilon). Sort distinct positive cap endpoints and zero, forming intervals I. The admissible active sets at each u are subsets of E_I={e:c_e>=right endpoint I} and decrease as u increases. Within any one interval of cap endpoints the feasible sets do not change; for any nested-set path choose the active set with maximal F on that interval and extend it across the entire interval. These choices from the original path across different intervals are still nested. Thus an exact maximum is attained with all |x_e| drawn from the cap endpoints and zero, and the exact dynamic program, proceeding backward over intervals, is
V_I(S)=max_{T subset S intersection E_I} (|I| F(T)+V_next(T)).
Base 0 after final interval. A max-over-subsets zeta transform evaluates each layer in O(n 2^n). Positive and negative initial supports must be disjoint, so the exact answer is max_S V_+(S)+V_-(complement S). This permits simultaneous signed wall cancellation and also constructs attaining perturbations. All inputs rational for rational epsilon.

## Independent six-card replay

Reproduced the source's exact zeta maxima over 20,254 unperturbed cards first, extracting one maximizing card per row. For epsilon=1/20000 (all B<=16), the exact worst upward increments on those six *specific maximizer cards* are:

k, positive speeds, exact increment:
- 8: 2,4,6,8,10,12,14: 1093319005571/207093772573685550 (~0.000005279342)
- 9: 1,2,3,4,5,6,7,8: 208973203/56448050397480 (~0.000003702044)
- 10: 1,2,3,4,5,6,7,8,9: 865451098232023/91448109646412320620 (~0.000009463848)
- 11: 1,2,3,4,5,6,7,8,10,12: 273163302189133/84672917278941582360 (~0.000003226100)
- 12: 1,2,3,4,5,6,7,8,9,10,12: 3847717457436771277/373248984940343973000270 (~0.000010308715)
- 13: 1,2,3,4,5,6,7,8,9,10,12,13: 781715268357616015050957192713/87219917415275797637611914521064240 (~0.000008962577)

The joint increments are all <1% of the source marginal tariffs. These are not the maximum increments across *all* 20,254 cards, and the card maximizing at epsilon=0 need not maximize in a neighborhood. The source uniform certificate remains valid.

Replay algorithm: use the exact Q grid from source (5045040 at k8, 2522520 otherwise). Collect jQ/(7e) for j=1,...,7e. At each grid wall t use after label floor(7et/Q) mod7, before equal to it except where 7et divisible by Q, in which case decrement by one mod7. For each of 2^(k-1) masks mix before/after labels as above, and add t times the signed difference in the source numerator array 90g. Omit t=Q in F_-. Scale cap times by H=lcm({20000e+1,20000e-1}); process sorted integer cap endpoints by the subset-max recursion, divide result by 90QH. All operations exact BigInt. At k9 the optimizing x values in speed order are (1/20001,1/140001,1/140001,1/140001,1/140001,1/140001,1/140001,-1/159999). Independently sorted every perturbed rational wall with these x values, replayed the entire piecewise-constant missing-sector integral, and obtained the same exact increment. The optimum may use interior perturbations, not just the corners of the original box.

Cross-lenses: [named wall race](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [two-page CRT seam](https://github.com/eliottcassidy2000/math/commit/15b5f16216c4bddb104b80ee92c3ef455274d638), [shifted curvature basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). Compare [Cauchy's wall clique unions](https://github.com/eliottcassidy2000/each-problem/commit/e0fd85c5d0ccadb9b98b2bb45672db9216d62090) and Ramanujan's signed lag covariance: the same shared order, across all clusters, is what prevents independent per-wall tariffs. Next step: prune low original-score cards using the source uniform gap, optimize only those that could reach the new cap. No unrestricted Lonely Runner proof or new Lean replay.
