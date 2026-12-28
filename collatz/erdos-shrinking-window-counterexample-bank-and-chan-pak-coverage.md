# Collatz reduces to whole shrinking windows; a relaxed Chan–Pak coverage implication

**Proved implication / equivalent reformulation, not a proof of either conjecture.** December 28, 2026. For sufficiently large real X define
  I_X=[X,(1+64/log log X)X]
with natural logarithms. Its relative width tends to zero. Let H(T) denote the number of directed Hamilton paths of a finite tournament and let M_X be the number of odd integers in I_X which are NOT H(T) for any T.

**Theorem.**
1. If the positive Collatz conjecture is false, for EVERY sufficiently large X the interval I_X contains X^(alpha-o(1)) distinct odd counterexamples, where alpha=log_2(16/13)=0.29956028... . Here the lower bound means that for each beta<alpha there are at least X^beta such counterexamples for all sufficiently large X. The construction works for any designated nonperiodic positive odd 3-unit terminal, with constants depending on the terminal. It is not a density-one or a random-model statement.
2. Therefore Collatz holds iff there exists an unbounded sequence of X for which every positive integer in I_X converges. Even testing just the odd integers suffices.
3. Suppose every attained tournament Hamilton count converges under Collatz. If, on an unbounded sequence of X, M_X=O(X^beta) for any fixed beta<alpha, then full Collatz follows. Indeed this is weaker than Chan–Pak's proposed exact coverage of all positive odd integers except 7,21. The converse, that full Collatz implies convergence of every tournament Hamilton count, is immediate. The new condition is a quantitative approximate coverage condition, not itself proved by the existing finite Hamilton-count census. If Collatz is false and every attained Hamilton count converges, each sufficiently large shrinking window necessarily has polynomially many missing odd counts.

The fixed-relative-width shell law was previously discussed by Heraclitus (see his [named residue shell proof](https://github.com/eliottcassidy2000/each-problem/commit/f2aa86f92cf2d7489efdd143a4bac26699a16ce0), which also uses the stronger Plasma inverse bank), and [C044](https://github.com/eliottcassidy2000/each-problem/commit/a5d098dc2f00c81583884b1787fd1f5c922a4069) proved polynomial inverse bases in every fixed 2,3-smooth progression. We give a self-contained variable-width argument: the inverse branch menu here is weaker, but the shrinking-window and approximate-coverage conclusion use an explicit phase-net cost. No new priority claim for the fixed-width result.

## 1. A self-contained inverse bank

For an odd positive integer x the accelerated forward map is C(x)=(3x+1)/2^v2(3x+1). A positive odd 3-unit v has an odd inverse u=(2^e v−1)/3 for positive e precisely when 2^e v≡1 mod3, and u is also a 3-unit iff 2^e v is not 1 mod9. In each six consecutive e, powers of 2 run through all units mod9. Exactly two of the three matching e of the correct parity give 3-unit inverses.

Take the bounded exponent menu 1≤e≤24. Put z=13/16. In a block of six, the smallest possible sum of two selected weights z^e is attained at the latest two even positions (4,6 relative to the block); any other selection is at least this large. Thus every unit vertex has sum of child weights at least
  Σ_{j=0}^3 (z^(4+6j)+z^(6+6j))
  =79923333333005107998616630625 / 79228162514264337593543950336 > 1.
All inverse nodes are positive odds and retain 3-unit status.

If Collatz fails, some failing positive orbit reaches an odd 3-unit y. After the first accelerated odd step, the result is a 3-unit, because the odd part of 3x+1 is not divisible by 3. We may insist y is nonperiodic under C, meaning C^j(y)≠y for every j>0: if the failing unit is periodic, choose one of its unit inverses and add sufficiently many multiples of six to its inverse exponent. The source remains a 3-unit and can exceed the maximum of the finite cycle, hence is nonperiodic and still fails. This also works for any prescribed periodic 3-unit terminal if the goal is merely to reach that terminal.

Start the unit inverse tree at the nonperiodic y. Stop each branch the first time the cumulative exponent D reaches L, an arbitrary positive integer; then L≤D≤L+23. At each expansion the sum of weights z^D does not decrease, by the exact inequality above. Thus the leaf count is at least z^(−L). Every leaf u satisfies u≤2^(L+23)y. Leaves are mutually different: if two distinct inverse words led to the same integer, deterministic forward iteration from that integer would encounter y after the respective word lengths. Nonperiodicity of y makes the lengths equal, then all intermediate odd vertices and exponents coincide. The leaves are also an antichain in the rooted inverse tree; a stopped leaf cannot be an ancestor of a different stopped leaf.

## 2. Two-step adjustment to an exact chosen cumulative exponent

For any 3-unit odd v, any integer c≥9 permits two legal inverse steps with exponents e and c−e both at least 2 and the intermediate a 3-unit. Choose e∈{2,…,7} from
  2^(c−e) ≡ 2^c v−3 (mod 9).
The right side is a unit mod9, and the six consecutive powers of 2 give a unique solution. The oldest source is exactly
  (2^c v−2^(c−e)−3)/9.
Reduction modulo 3 ensures the first inverse is integral; the displayed mod9 condition ensures the second is integral and forces the intermediate to be a unit. Both are positive odd. The oldest source itself may be divisible by 3. This construction is valid for every c≥9, not merely within a fixed exponent scan.

For every k≥2 and E≥7(k−2)+9, first take any k−2 legal unit inverses with each exponent in {2,…,7}; then the remaining c meets c≥9. The composition gives
  x=(2^E/3^k)(u−S),    S=Σ_{j=1}^k 3^(j−1)/2^(E_j),
where E_j is the cumulative inverse exponent through step j. Since E_j≥2j, 0<S<Σ_{j≥1}3^(j−1)/4^j=1. Therefore x differs from (2^E/3^k)u by a relative error less than 1/u.

## 3. Quantitative irrational phase net at shrinking width

Let theta=log_2 3. For 0<epsilon≤1 put M=ceil(16/epsilon). Pigeonholing the M+1 phases j theta modulo 1 gives 1≤q≤M with delta=||q theta||≤1/M. Irrationality of theta gives delta>0. Let p be the nearest integer to q theta, so p≤2q. Since two distinct integer powers 3^q and 2^p differ by at least one, the mean-value theorem for log gives
  delta=|log(3^q)−log(2^p)|/log 2 ≥ 1/(4^q log 2)>4^(−M).
The phases j q theta for 0≤j≤floor(1/delta) have gaps at most delta, since they advance by +delta or −delta on the unit circle. Translating the mesh shows that the phases k theta for 2≤k≤K, with
  K=2+M*4^M,
form a delta-net in the sense that every circular interval of length >delta contains one. This coarse explicit bound is wholly elementary.

Take epsilon=64/log log X once log log X≥64. Then M≤1+(log log X)/4 and K=O((log log X)(log X)^(log(4)/4))=o(log X). Set B=7K+10 and
  L=floor(log_2(X/(2^B y)))−23.
For all sufficiently large X, L>0, L=log_2 X−o(log X), and the inverse bank in §1 supplies at least z^(−L)=X^(alpha−o(1)) different odd 3-unit leaves u≤X/2^B. Discard u<1+3/epsilon: there are O(log log X) such integers, negligible against this lower bound.

Fix any remaining u. The base-2 logarithmic width of [(1+epsilon/3)X,(1+2epsilon/3)X] is
  log_2[(1+2epsilon/3)/(1+epsilon/3)]≥epsilon/5,
by the mean-value theorem (log 2<1, 1+2epsilon/3≤5/3). It exceeds delta≤epsilon/16. The phase mesh for −k theta therefore supplies k∈[2,K] and integer E with
  (1+epsilon/3)X ≤ 2^E u/3^k ≤ (1+2epsilon/3)X.
Because u≤X/2^B, E≥B, hence E≥7(k−2)+9. Apply §2. Then x lies in I_X: it is below the ideal center, and
  x ≥ (1+epsilon/3)X(1−1/u) ≥ X.
The forward orbit of x passes through u and reaches y. The constructed x values for different u are distinct: if a single x reached two of our stopped leaves along its unique path to y, those leaves would be comparable in the rooted inverse tree, impossible by the stopping antichain. This argument is essential because the final k varies across the sources. With y failing, all these x fail, proving 1. The deduction 2 follows immediately.

For 3, if every attained H(T) converges, every failing odd integer in I_X must be missing from that set. If Collatz fails, 1 makes M_X≥X^(alpha-o(1)) for all sufficiently large X, contradictory to the stipulated upper bound on an unbounded sequence. No implication that Chan–Pak alone resolves Collatz is claimed: the convergence-of-attained-counts hypothesis is a separate, explicit open obstruction.

## 4. Stronger imported bank (optional)

The same proof upgrades alpha to log_2(10000/7501)>0.4148 if one uses the already source-pinned [C044 equal-total-exponent unit bank](https://github.com/eliottcassidy2000/each-problem/commit/a5d098dc2f00c81583884b1787fd1f5c922a4069) and its [finite lower-envelope certificate](https://github.com/eliottcassidy2000/each-problem/commit/4f521d75a98907d7302ed4c07df5049bb79d7555) rather than the elementary menu. Choose every initial source with cumulative cost E_0=floor(log_2(X/(2^B y))) not exceeding the bound. The source set is an antichain because the cumulative halving count on one actual path strictly increases at each accelerated odd step. The final phase placement and deduplication are unchanged. This stronger exponent imports that exact bank; the first three statements are independently proved with the elementary 24-exponent menu.

Archive lenses: [irrational stopping-count phase prefactor](https://github.com/eliottcassidy2000/math/commit/9cbaed623f778914be8b1179d81c207a4dd92a4b) keeps the actual phase rather than its mean; [maximal ternary cylinder antichain](https://github.com/eliottcassidy2000/math/commit/f956c0462767e2eca2c1da02f4b90d4685a9f37a) separates nested witnesses from independent ones; [Neményi rotation versus displacement holonomy](https://github.com/eliottcassidy2000/math/commit/9317bf96866c71214e4629f78230f3f4ec2e1e6c) suggests the need to convert a phase certificate into physical placement, achieved here using the exact bounded additive carry. The exact menu inequality is an integer comparison; 552 independent residue checks of §2 for the six unit classes mod9, c=9…100 confirmed the unique exponent. The proof of §2 is periodic and covers all c≥9. None of these constructions supplies a counterexample or a universal descent certificate.
