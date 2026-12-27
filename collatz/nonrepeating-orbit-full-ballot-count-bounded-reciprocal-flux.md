# Nonrepeating positive Collatz orbits: full ballot upper prefactor and bounded reciprocal flux

Use the ordinary shortcut map T(x)=x/2 for even x, (3x+1)/2 for odd x. For a nonrepeating positive integer orbit, let M(X) be the number of its states at most X. Put theta=log_3 2 and gamma=H_2(theta)=.949955527188... . Then, uniformly over all such orbits,

    M(X) = O(X^gamma / (log X)^(3/2)).

The bound is unconditional. It refines the [fixed-time endpoint support](https://github.com/eliottcassidy2000/each-problem/commit/ec074ea5af92b3f4d181187f253536c33c545f19), the same-orbit dyadic recurrence, and the [first-hit ballot improvement](https://github.com/eliottcassidy2000/each-problem/commit/f02205eaaf00632d84ffb5d94fdd0609b2b7f5c6). It proves a universal upper bound only, not that any nonrepeating orbit exists or attains the order.

## 1. Physical recurrence with symmetric moving thresholds

For X>=2 put L=floor(log_2 X). Given x<=X let h_j be the number of odd steps of its next j steps and Z_j=h_j−theta j. The affine iterate and geometric bound on its additive numerator give, for j<=L,

    T^j(x) <= 3^h_j (x/2^j+1) <= 2 X 3^Z_j.

Choose fixed p>1/gamma and sufficiently small c>0. For j=1,...,L put

    Y_j=cX/(1+min(j,L−j))^p,
    b_j=log_3(2X/Y_j)=b_0+C log(1+min(j,L−j)).

If Z_j<=−b_j at any j, then T^j(x)<=Y_j. For each named j, the map T^j is injective on the same nonrepeating orbit. Charge these starting states by M(Y_j), summing over j (or assigning the first successful label). Different labels need not have disjoint images; the sum is an upper bound and does not silently assume stopping-map injectivity.

Remaining starts have parity words satisfying Z_j>−b_j at every prefix. Each length-L word accounts for at most two starts x<=X, since the literal parity-prefix map is bijective modulo 2^L. We bound their number by the full ballot order, using a moving barrier near each endpoint instead of a constant barrier at a logarithmic depth.

## 2. Elementary logarithmic-barrier survival estimate

Let S_j start at w>=0 and have centered independent identically distributed bounded increments of variance sigma²>0 (we use the two-point Bernoulli tilt increments or their negatives). For G(j)=C log(j+1), let tau be the first time S_j<−G(j); the version with non-strict exit has the same proof. Uniformly in w>=0,

    P_w(tau>n) <= K_C (w+1)/sqrt(n+1).

Here is a proof using only the constant-barrier bound. The latter, from exit martingales, gives a crude estimate

    P_w(tau>n) <= K (w+G(n)+1)/sqrt(n+1).

Indeed survival above a moving nonincreasing lower barrier implies survival above its terminal constant lower barrier; for centered bounded increments the constant-barrier estimate at start y is O((y+1)/sqrt(n+1)). For this standard estimate stop on leaving [0,sqrt(n)] and use the position and squared-position martingales to bound upper-exit probability and expected exit time; bounded overshoots handle the two endpoints, and starts above sqrt(n) are trivial.

On the first exit, bounded increments and monotonicity of G give S_tau>=−G(tau)−K_0. Optional stopping at tau∧m yields

    E_w[S_m ; tau>m] <= w+E_w[G(tau)+K_0 ; tau<=m] = O_C(w+1).

For the last equality, sum the increments G(j)−G(j−1)=O_C(1/j) against the crude bound on P(tau>=j). The resulting series is bounded by a constant times sum (w+1+log(j+1))/(j+1)^(3/2), hence O_C(w+1), uniformly in m. This is the step that removes a spurious logarithm from the fixed terminal barrier estimate.

Now condition at m=floor(n/2). On survival S_m+G(n)>=0. A necessary condition for the remaining survival is staying above the constant barrier −G(n). Its probability is at most K(S_m+G(n)+1)/sqrt(n−m+1). Integrate over tau>m; the stopped first-moment estimate handles S_m and the crude tail gives (G(n)+1)P(tau>m)=O_C(w+1). This proves the sharpened moving-barrier survival estimate. The proof applies equally to the reversed increments.

## 3. Exact counting of the surviving parity words

Tilt the bits to iid Bernoulli(theta) solely for counting, so Z has centered bounded increments. At final z=Z_L>−b_0, split into three time blocks each of comparable length. The first block must survive its logarithmic barrier, costing O(L^(-1/2)) with fixed start b_0. For the reversed final block started at z+b_0>=0 the negated-increment walk must survive the same logarithmic barrier, costing O((z+b_0+1)L^(-1/2)). Given the first and last blocks, the middle must attain one exact binomial sum, with point probability O(L^(-1/2)). By independent blocks,

    P(Z_L=z, all moving barriers survived)
       <= C(z+b_0+1)L^(-3/2).

Actual orbit randomness is not assumed. Each tilted word of final z has inverse probability exactly 2^(gamma L − lambda z), lambda=log_2(theta/(1−theta))>0. Summing over z>−b_0, whose spacing is one, gives

    #surviving words <= C 2^(gamma L) L^(-3/2),

since the remaining (z+b_0+1)2^(-lambda z) sum is bounded by a constant. There is no loglog loss.

## 4. Close the physical recurrence

Let Q(X)=X^gamma/(log X)^(3/2) at large X. Uniformly in j the threshold satisfies cX/(1+L)^p<=Y_j<=cX, so log Y_j/log X→1 uniformly. Therefore

    sum_(j=1)^L Q(Y_j)/Q(X)
      <= c^gamma(1+o(1)) * 2 sum_(m>=0)(1+m)^(-p gamma).

Choose fixed c small enough for this to be <1/2 at large X. Combining the injection charge and parity-word count yields M(X)<=sum_j M(Y_j)+O(Q(X)). Strong induction (Y_j<X) with a larger absolute constant for a bounded initial X gives the claimed uniform bound; positive distinct integers give the necessary trivial initial bound.

## 5. Bounded flux and stronger physical entropy

Even the easier fixed-time upper O(X^gamma/sqrt(log X)) suffices for the following consequence; the full prefactor strengthens the tail. Partial summation gives

    sum_(orbit states x>=Y) 1/x = O(Y^(gamma−1)/(log Y)^(3/2))

for large Y, and the full reciprocal sum is bounded by an absolute constant for every nonrepeating positive orbit. Consequently the exact shortcut additive log flux sum over odd sites log_2(1+1/(3x_i)) is **bounded unconditionally**, with no typical-orbit or coalescence hypothesis. The phase log_2 x_j−a h_j+j, a=log_2 3, increases to a finite limit depending on the initial seed. Height over the first N states is bounded by a constant (depending on seed) times 3^W_N for the discrepancy span W_N=max_j(h_j−theta j)−min_j(h_j−theta j). Thus the factor-injectivity argument uses l=a W_N+O(1+log x_0), not log_2 N+a W_N.

Plug this improvement into the [empirical-shift entropy certificate](https://github.com/eliottcassidy2000/each-problem/commit/522370fb20c4483a8f3a7704b5fd9eee889c7494) or [all-window AM–GM pressure](https://github.com/eliottcassidy2000/each-problem/commit/d20f3dcccb536239f8cba981a7890e972511764c). On any bounded-span/log N subsequence with stationary empirical shift limit mu,

    liminf W_N/log_2N >= 1/(a h(mu)),

rather than (1/h(mu)−1)/a. The corresponding constrained entropy-rate bounds gain exactly 1/a. Unrestricted odd marginal theta gives coefficient 1/(a gamma)=.66416767... . Eventual cap-two entropy .3591939956 gives 1.75651531..., cap30 symbolic renewal entropy .0651753 gives numerical coefficient 9.68049956..., with the rational pressure certificate yielding >9.0402. These are necessary logarithmic-span lower bounds for actual nonrepeating positive integer trajectories, not a proof of convergence.

For eventual finite-state restrictions one may likewise restrict the dyadic fixed-time injection's high-odd words to the grammar's critical-weight tail, obtaining polynomial improvements to counting dimension and reciprocal tail. The exact unrestricted ballot upper above does not assume any such grammar.

The proof uses two distinct ideas: the same-orbit injection allows genuinely physical charges; a symmetric logarithmic barrier makes those charges summable while retaining independent end survival in the tilted word-count model. It is not merely a probability estimate for random seeds.
