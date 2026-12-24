# S163: opposite prime behavior of one- and two-block nonuniform seams

Pass 75/5415. Read [S163](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md), in particular the [capacity-two matching theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/nonuniform/NOTE.md), [interface polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/nonuniform/MARKED_ESCAPE.md), and [moving guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/MOVING_GUARD.md). The exact two-block bilinear test below extends S162's [one-apex obstruction](https://github.com/eliottcassidy2000/each-problem/commit/261cf7e418c8787eb80ee535e95d0fbc3444ca9a).

## The two-shore arithmetic form
Let A and B be vertex-transitive tournaments of prime order p, joined A->B. Put H_i=ordinary Hamilton count, k_i=H_i/p, D_i=C2(i)/p, where C2 counts ordered nonempty two-path covers. Let the new vertex x beat arbitrary subsets S_A, S_B, sizes s,t, and lose to their complements. Write c_A,c_B for the single-apex directed endpoint-cover cuts of S_A,S_B. Define U_i=k_i+D_i. The exact count of the enlarged tournament is
```
H = s k_A H_B + (p-t) k_B H_A
    + c_A H_B + c_B H_A
    + (p-s)t k_A k_B
    + s(p-t) U_A U_B.
```
Proof: separate x at the start, end, or interior. At start the first letter has to lie in A, at end the previous letter has to lie in B. If both neighbors of x lie in A (or both in B), the other block is an uninterrupted terminal (initial) path. If the neighbors are A then B, the full A and full B paths must lie on their respective sides of x; endpoint restrictions give the fifth term. If neighbors are B then A, either side may also contain a path of the other block, but each old block is in at most two ordered pieces, the marked piece nonempty. For each named endpoint the number of allowable choices is k_i for one piece plus D_i for two nonempty pieces, since transitivity makes the endpoint counts constant. These six classes are disjoint and exhaustive. No assumption of independent adjacent turns is used; the block orientation makes the choices independent after the class has been fixed.

For vertex-transitive prime-order tournaments the cyclic p-subgroup acts freely on all ordered covers, so p|C_j for every j. (Cauchy's theorem supplies the subgroup because p divides the automorphism-group order.) In particular p|H_i. Consequently
```
H = -st [(k_A,U_A) dot (k_B,U_B)] mod p.
```
All nonempty proper mark pairs escape iff the two named signatures are not orthogonal over F_p, and *no* pair escapes if they are orthogonal. Empty/full marks always give zero. For identical shores the relevant norm is k²+U². At p=3 mod4 it can vanish only if k=U=0, while for p=1 mod4 both isotropic lines can occur. This is a genuine symmetric form on a two-dimensional transport register, not a PSD assertion over the integers or a GRH proof.

## Reversal of the obstruction at 5 and 11
- Every directed cyclic tournament on 5 vertices has k=3, D=18, hence signature (3,1) mod5. Each singleton-mark one-apex attachment escapes 5 (H=33), but EVERY one-exception extension of the ordinal join of two such shores remains divisible by 5, since the signature is isotropic. In particular singleton marks on both shores give 2565.
- Paley(11): k=8645, D=144210, U=152855, signature (10,10). The earlier theorem shows every one-apex attachment to a single shore stays divisible by 11. Yet every nonempty proper mark on BOTH shores in the two-block ordinal join escapes 11, precisely H≡-2st mod11. For singleton marks, the order-23 strong tournament has exactly H=270864229425≡9 mod11. This is the opposite behavior to p=5. Strongness for any proper nonempty marks: A->B, B->x via unmarked vertices, and x->A via a marked vertex, with both old shores strongly connected.

The exact count for singleton marks comes from the six summands
822096275, 8220962750, 13713649950, 13713649950, 747360250, 233646510250.
This is a proof by exact decomposition, not a 23-vertex exhaustive DP claim.

## Sharpness of the physical capacity-two theorem at 11
For t>=2s, make an ordinal sum Y of s paired Paley(11) gadgets with one exception each, followed by t-2s untouched Paley(11) blocks. This preserves t literal 11-run-divisible blocks, has exactly s exceptions, and H(Y)=270864229425^s * 95095^(t-2s). Since v11(95095)=1, the valuation is t-2s, attaining the S163 bound. To make the whole tournament strong, append r transitive singletons then use the inherited two-vertex cyclic wrapper; H=H(Y)+2^r F_Y(2). The same capacity bound applies to the wrapper since its new vertices see the blocks uniformly, hence F_Y(2) is divisible by 11^(t-2s). At least one of r=0,1 gives exact valuation t-2s: if both normalized sums vanished, their difference forces F_Y(2) and then H(Y) to have one more factor of 11, contradiction. This is a strong sharpness family despite the single-block apex obstruction. We do not claim sharpness when the specified exception graph is arbitrary, or for every prime or t<2s.

## Exact controls and finite census
56 direct enlarged-tournament subset/end-point DP checks for cyclic p=3,5,7 with all sizes of consecutive mark intervals 1..p-1 on each shore. The singleton cases yield H=41,2565,518761. Separately, for each prime p=3,5,7,11,13, enumerate all 2^((p-1)/2) labelled circulant sign masks. Compute k as the number of Hamilton words ending at 0. Compute D as sum over a !=0 and subsets containing 0 but not a of (Hamilton paths of subset ending at 0)*(Hamilton paths of complement starting at a). All calculations are integer mod p. Census:
|p|mask count|same-mask isotropic|ordered incompatible mask pairs|signature multiplicities|
|--:|--:|--:|--:|---|
|3|2|0|0| (1,0):2 |
|5|4|4|16| (3,1):4 |
|7|8|0|0| (4,0):6; (6,2):2 |
|11|32|0|0| (9,0):10; (8,6):10; (10,10):2; (5,5):10 |
|13|64|12|144| (8,4):12; (0,10):12; (8,2):12; (10,11):12; (4,2):4; (3,6):12 |
Here incompatible totals include diagonal and both orders, and mean that *every* one-exception mark choice in the two-block join is divisible by p. Counts test 5204 ordered mask pairs; there are no zero signatures in the census. Finite controls only; the all-prime bilinear formula has a direct proof.

Reproduce the census with the S162 read function (H,D,deleted,q): calculate k=(H//p)%p, U=(k+D)%p, then count ordered dot products zero mod p. The code is exact even if implemented directly in Python integers. For efficiency, the H end-at-0 DP and D endpoint convolution can both be computed modulo p without dividing mod p.

## Connections & next
S163 capacity-two matching counts how many blocks can be touched; the new form decides whether the two touches cancel. S163 moving guard separates the initial correction from the indefinitely repeating branch; the two-shore guard must retain k and U before throwing either away. S162 MRB finite difference gave degree two; here the physical two-neighbor partition explains why its cross coefficient is an inner product. Lagrange's [all-template simultaneous max-closure](https://github.com/eliottcassidy2000/each-problem/blob/9cf1b50bed432c0e7a1fa91f86c1b5bbb2e55756/research-index/math-transfer-5335-5337-all-template-max-closure.md) resolves existence of repeat words, not arithmetic cancellation of their counts. Weil's prescribed-endpoint census motivates moving from free counts to marked receipts. Next: classify signatures at larger prime orders, and try to repair the p=5 isotropic seam by a third block or a second exception. None of this claims full Chan–Pak coverage.
