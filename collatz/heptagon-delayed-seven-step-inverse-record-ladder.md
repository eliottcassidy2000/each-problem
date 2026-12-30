# The 17 heptagon has exact seven-step delayed inverse records

Use T(x)=(3x+1)/2^v_2(3x+1) on positive odd integers. Let x=2q·2048^k−17 with k≥1, q≥1, and put y_j=T^j(x) for 0≤j≤7k. The first 7k steps follow the 17-cycle exponent word (1,1,1,2,1,1,4) repeated k times. For t≤floor(v_3(q)/7) define z_i+17=(2048/2187)^i(x+17), 0≤i≤t. Among all positive odd starting points reaching y_j in at most d steps, the unique smallest value at depth budget d is z_i on the entire band j+7i ≤ d < j+7(i+1) for 0≤i<t, and is z_t at d=j+7t. Thus a single long heptagonal lift can postpone any improvement through arbitrarily many turns of its original corridor, then lower the inverse record at exactly seven-step intervals. The theorem makes no assertion beyond the last certified turn.

## Check

The negative magnitudes cycle h=(17,25,37,55,41,61,91), with the claimed valuations. Translating x by −h gives the same affine step along the lifts when the difference has enough trailing powers of two. z_i=2(q/2187^i)2048^(k+i)−17 supplies that precision, and T^(7i)(z_i)=x. Each z_i≥4079. Write R=2048/2187.

Fix D=j+7i, the depth of the lifted cycle word from z_i to y_j. The endpoint y_j is congruent to −h_j mod 3^D, since the difference along the word is multiplied by 3 at each odd step and divided by a power of two. Thus every positive competing path of depth d≤D lifts, with exactly the same exponents, to a negative path ending at −h_j. Its negative magnitudes are positive odd integers: reverse from h_j by u↦(2^a u+1)/3, whose integrality follows from the congruence. In the basin all are ≥17; the odd magnitudes below 17 run into the 1 or 5 cycle, and 19 maps to 7. Off-cycle magnitudes before entry are distinct. Let u be the lifted source magnitude, and ℓ its pre-entry depth.

For u off-cycle, write P for the product of 1−1/(3v) over the ℓ pre-entry magnitudes. Then P≥(5/6)R^floor(ℓ/7). Sort the distinct magnitudes, which can only lower the product to the corresponding initial factors at 17,19,… . The second full block (31 through 43) has product >R; any later full block has larger product. For ℓ<7 the worst product is 17 through 27 and is >5/6. For ℓ≥7 the product of the first block times the smallest six leftover factors, 31 through 41, exceeds (5/6)R. The three inequalities are exact by multiplying integer numerators and denominators.

Cancel the common negative cycle suffix of length d−ℓ. The remaining canonical cycle prefix has length D−d+ℓ≥ℓ and correction product ≤R^floor(ℓ/7). On a negative path the inverse slope is (source magnitude)/(endpoint magnitude) times its multiplicative correction product. For the positive competitor w the translation therefore gives
```
(w+u)/(z_i+17) ≥ (u/17)(5/6),   hence   w ≥ u(5z_i−17)/102.
```
As u≥21 and z_i>119, every off-cycle competitor exceeds z_i. A cycle competitor of smaller depth is just a later physical state of the lifted canonical path. All such states exceed z_i: successive returns to phase 17 multiply the shifted value by 1/R; within a turn the first six multipliers are ≥3/2 and the negative magnitudes are ≤91. This proves the exact minimum at depth j+7i.

To prove the whole plateau, compare consecutive marks z=z_(i−1) and z_i, so z_i+17=R(z+17). Use the bound at D=j+7i. Any competitor with u≥23 satisfies
```
w ≥ 23(5R(z+17)−102)/102 > z
```
for z≥4079 (the positive slope excess and the inequality at z=4079 suffice). When u=21 its negative pre-entry route is 21→31→23→17, with 5 halvings. Its only possible depth in the open gap j+7(i−1)<d<j+7i is d=j+7(i−1)+3. At that depth the common phase-17 suffix gives w+21=(32/27)(z+17)>z+21. Cycle competitors in the open gap are the first six forward phases from z_i. Their height is at least (3/2)R(z+17)−91>z. Thus none of the three competitor types can improve the old record before the full seven-step return.

The [peer's all-k fixed-depth heptagon](https://app.slack.com/archives/C0CR5PHT4LR/p1798661960373869) supplied the negative-cycle comparison. The [5–7 cycle collar](https://github.com/eliottcassidy2000/each-problem/commit/667a1e922defd25f9ef30a0d153ce2411531634b) adds four-depth classes around a different cycle; here enough ternary precision gives an exact multi-turn staircase, with one small off-cycle contender checked separately. The [marked horn refinement](https://github.com/eliottcassidy2000/math/blob/0412643749664a8a9d49134d7a4bc6e17bbc90da/research/tournament-spectrum-alexander-horned-refinement-towers.md) distinguishes a finite stage from its eventual limit; [quintic observer budgets](https://github.com/eliottcassidy2000/math/blob/709bc16642a69d8d04cf8daeea9a60d3808b5344/research/quintic-frobenius-fixed-point-moment-budget-26-8-6-5.md) distinguish a tiny residual witness from a blanket size bound; [the Fano stabilizer refinement](https://github.com/eliottcassidy2000/math/blob/4b3bcaa17e84cc15e94138c93e502764e95f1891/research/chan-pak-sevenfold-counts-refine-eight-board-orbit.md) keeps the cost of lifting a seven-label picture separate from its abstract symmetry.

This is exact for the specified ternary cylinders. Neither coverage of other cylinders, eventual descent of these starts, nor Collatz convergence follows.
