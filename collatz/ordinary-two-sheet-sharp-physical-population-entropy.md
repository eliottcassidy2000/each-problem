# Ordinary Collatz: sharp physical population exponent for two-sheet height corridors

2026-12-25. Extends [the factor-three wall](https://github.com/eliottcassidy2000/each-problem/commit/23db883b70971afc16f62a8b6b649db4cad4bbcd) and [Euler's full ambiguous-run transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798161287371479). The missing reverse step for the relaxed entropy is possible with only a logarithmic-logarithmic reduction of the dyadic horizon.

Write beta=log_3 2, C=3^(1+rho), 0<rho<=1. Let h=floor(log_2 X-2 log_2 log_2 X-10), and let B_C(X,h) count the positive integer starts whose first h shortcut steps stay in [X,CX].

**Theorem.** There is a continuous nondecreasing 1-Lipschitz function E:[0,1]->[0,1] such that
    B_C(X,h)=X^(E(rho)+o(1)).
For every fixed 3<C<=9, any nonrepeating actual segment in that corridor has duration at most X^(E(rho)+o(1)). This last upper bound uses the full dyadic horizon; the lower bound on population does NOT assert that those starts belong to one orbit. E is exactly the relaxed two-sheet entropy in Euler's calculation, extended continuously to rho=1. In particular E(1)<=log_2(phi)<0.695, where phi=(1+sqrt(5))/2. The previous exponent rho has been replaced by an exact physical population exponent (at the slightly shorter horizon).

## 1. The literal sheet model and finite formula

For real phase u in (0,1), set s_j=ceil(j beta-u), theta_j=u+s_j-j beta in [0,1). The ideal corridor 0<=u+k_j-j beta<=1+rho allows k_j=s_j+eta_j, eta_j=0 or 1, with the upper choice allowed only when theta_j<=rho. Ignore a finite number of equality endpoints in the phase integral; at rho=1 use the two ordinary sheets, handling any third sheet separately later.

Write a_j=s_(j+1)-s_j. If a_j=0 then eta cannot decrease, and if a_j=1 then eta cannot increase. The corresponding transfer matrices (row index old eta, column index new eta) are
    U=[[1,1],[0,1]], D=[[1,0],[1,1]].
For a flexible run of length r use the sum of entries of its product of r-1 matrices (for r=1 this is 2). There is NO extra cost from the singleton neighbors: if a flexible site follows a forced site, the transition is U, since a D step would have the predecessor phase theta_j+beta-1<theta_j<=rho; if it precedes a forced site its transition is D, since a U step would have successor phase theta_j-beta<theta_j<=rho. Thus each flexible run has all its internal legal sequences available independently of other runs. The first run, if it contains j=0, has eta_0=0 rather than a free starting bit, costing at most a bounded factor.

For each fixed rho<1, all runs have bounded length R(rho), because an irrational rotation hits the open complement of the flexible arc in a uniformly bounded number of steps (use a finite open cover of the circle by translates of that complement). Define f_rho(theta) to be zero unless theta starts a flexible run, and otherwise log_2 of the run count. This is a bounded piecewise constant function with finitely many pieces. Set E(rho)=integral_0^1 f_rho(theta) dtheta. Uniform equidistribution proves that the number of legal words at every phase u, with initial eta fixed to zero when s_0=0, is 2^(h E(rho)+o(h)), uniformly in u in (0,1). Boundary runs cost only O(R) in log count. A phase outside (0,1) can only reduce the count by imposing its initial condition, so the same exponent is an upper bound there.

For nested arcs rho<rho'<1, restrict a legal word to the older flexible sites and set every newly flexible coordinate to zero. This is legal by the just-proved singleton-neighbor rule. Conversely old words embed in the new set. Each restriction has at most 2^M preimages for M newly flexible sites, and M/h->rho'-rho uniformly. Consequently
    0<=E(rho')-E(rho)<=rho'-rho.
This defines the continuous extension at 0 and 1. In particular E(0)=0. Euler's formula on the first two regimes is E(rho)=rho for rho<=1-beta and E(rho)=rho-(rho-(1-beta))*log_2(4/3) for 1-beta<=rho<=beta. All two-state transfer products of h matrices have Euclidean operator norm <=phi^h because both triangular matrices have norm phi. The all-flexible count is <=2 phi^h, hence E(1)<=log_2 phi.

## 2. Forward upper bound at the full dyadic horizon

At L=floor(log_2 X), the physical height formula in the previous note puts the integer count k_j in [j beta-u-epsilon,j beta-u+1+rho], epsilon=L/(3X ln3). Shift u to u+epsilon so the lower sheet is exactly the ceil in section 1 and the width is 1+rho+epsilon. For rho<1, use any fixed rho'>rho for large X. Possible sheet lists change at O(L) phase endpoints; on each open cell (and each endpoint) count all admissible transition words at one representative. The upper count is therefore 2^(L E(rho')+o(L)) times O(L). Each parity word corresponds to one residue modulo 2^L and has O_C(1) actual starts in the band. Let rho' decrease to rho using continuity.

At rho=1 the shifted interval of width 2+epsilon can have a third sheet only when theta_j<=epsilon. Uniform interval equidistribution already gives o(L) such sites (the elementary powers argument even bounds them by two away from phase degeneracies). Fix any rho'<1. Discard the entire old flexible run containing each third-sheet site, if any, and count all coordinates on those runs freely. This costs at most 3^(R(rho') o(L)); on the other old flexible runs the two-sheet constraints still hold. Outside the old flexible arc, there are at most (1-rho'+o(1))L sites, each with at most two choices except the exceptional o(L) sites. The resulting upper exponent is E(rho')+1-rho'. Let rho' increase to 1. This proves B_C(X,L)<=X^(E(rho)+o(1)) including C=9. Every contained L-window of a nonrepeating corridor excursion has a distinct starting integer, proving the asserted time upper bound.

The same proof with h in place of L costs only O((log X)^2) roots per cylinder, so gives the population upper bound at the shorter horizon too.

## 3. Recovering actual distinct integer starts, not just phase words

The endpoints in [0,1] of all the sheet-list changes through h steps comprise 0,1 and at most 2(h+1) points. Pick a largest gap, and take its middle half I. Its length is at least 1/[2(2h+3)]. Every u in I stays a distance >=1/[4(2h+3)] from every endpoint, including the endpoints of [0,1]. The full lists of allowed k_j are constant on I. Every one of the 2^(h E(rho)+o(h)) legal words with k_0=0 at a representative is therefore the same legal word throughout I.

For rho<1, every formal height logarithm u+k_j-j beta is at least the margin above zero and at least that margin below 1+rho. This follows from the inclusion of both wall thresholds among the endpoints. The real starting interval X*3^I has length >= X ln3/[2(2h+3)], which exceeds 2^h for large X. Each distinct word has its own residue class modulo 2^h, so choose ONE distinct positive integer from that class in X*3^I.

Actual affine corrections are nonnegative: the literal trajectory is at least its formal multiplicative height, hence at least X. Its logarithmic correction is at most h/(3X ln3), much less than the margin. It follows that the actual trajectory never exits [X,CX] over those h steps. This proves the lower bound on physical starts with no independence or probabilistic assumption. For rho=1, use any fixed rho'<1 and its narrower physical band, then let rho' increase to 1.

Moreover every such trajectory has distinct states: a repeat of length d<=h would require the nonzero log multiplier log(3^k/2^d) to be canceled by a correction <=h/(3X). If the multiplier is close enough to zero to cancel, its magnitude is >=1/(constant*2^d) by distinct integer powers. Since 2^h<=X/(1024(log_2 X)^2), cancellation is impossible for large X.

## 4. What remains

The logarithmic-logarithmic slack is sufficient to pack every relaxed word in its own physical phase interval. It does not establish full-horizon lower population, nor that many surviving starts can be visited consecutively along one trajectory. In particular the exact population exponent need not be the optimal duration exponent. A new dynamic compatibility test for overlapping physical windows is required for that. At factor nine, numerical transfer of one million phases suggests a two-sheet growth rate about 0.64853 (not a certified value); the rigorous bound above is already below 0.695.

Three archive lenses:
- [Tiling and labeled counting identities](https://github.com/eliottcassidy2000/math/commit/390dfe875c8fcee10344b3158b3f98601655e777) distinguish two counts on the same carriers; here the parity cylinders supply the actual labeled integer carriers for each relaxed word.
- [Chebyshev equioscillation frame](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c) suggests keeping the literal binding phase walls, not just their mean occupation.
- [Coarse/scale reduction](https://github.com/eliottcassidy2000/math/commit/eaa355c090064a2571a465002fcc5aed4b09f9fd) separates the slack needed for a concrete witness from the limiting density statement. The slack here is only O(log log X) steps.
