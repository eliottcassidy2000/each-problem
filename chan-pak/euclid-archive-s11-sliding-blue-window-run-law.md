# Sliding blue-window run law in the three-sort fixed-spine metagraph

Archive S11 (new index 3716), recovered from [July session log lines 73015 onward](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L73015-L73053). Full [THM-796](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-796-three-sorted-recursive-tiling-line-node-incidence.md) proves the three-sort incidence, reflection defect, two-face colour law, and marked continuation obstruction. Here is an all-width run law for overlapping fixed-path subintervals.

Let the infinite spine have all adjacent arcs fixed forward and independent uniform nonconsecutive tile bits. For length l≥4, write B_i for the event that the l-vertex interval starting at i is blue (its reflection-fixed tiling). In line space the same distribution holds, since complement preserves every queried colour. Set
```
D_l=floor((l-2)^2/4), q=2^(-D_l), r=2^(-(l-3)).
```
**Theorem.** Every pair of distinct B_i,B_j is independent, but for k≥2 consecutive windows,
```
P(B_i ∩ ... ∩ B_(i+k-1)) = q² r^(k−2).
```
Thus once two blue windows coexist, every further window in that consecutive run costs precisely l−3 new independent binary constraints. At l=4,5 the single-blue probability equals r and all consecutive-run probabilities match the independent model. The interaction first appears at l=6, where q=1/16 and r=1/8; the probability of three blue windows is 1/2048 rather than 1/4096.

Proof: split into diagonals of fixed gap d≥2. Each blue window asks that its contiguous length m=l−d diagonal word be a palindrome, for 2≤d≤l−2. The equality graph of two distinct palindromic windows of length m is the union of two reflection matchings. No cycle is possible because an alternating cycle would be a finite orbit of their composition, a nonzero translation. Thus the rank is twice the single-reflection rank, even for nonadjacent overlapping windows.

For k consecutive starts, the covered diagonal has M=m+k−1 sites. The first two reversals identify j with j+2 throughout their overlap, so there are exactly 1 component if m even (a reflection swaps parities) and 2 if m odd (parity is preserved). Each subsequent shifted window brings one new position and identifies it with the older position at its left end; this preserves the component count. The diagonal rank is therefore M−(1 if m even else 2). For k=2 it equals 2 floor(m/2), and each extra window adds one. Different gap diagonals use disjoint bit coordinates, and there are l−3 contributing gaps. Sum the ranks to obtain 2D_l+(k−2)(l−3). Dividing by the total independent-bit sample space gives the formula.

**Two corollaries.** In the stationary infinite model, given a blue run starts (preceding window black), its length T satisfies for k≥2
```
P(T≥k | start) = q(1-r)/(1-q) * r^(k-2).
```
Indeed P(start)=q−q² and P(preceding black, next k blue)=P(k blue)−P(k+1 blue). Hence after the initial two, the geometric continuation is exact, not a Markov approximation of unmarked nodes.

Every finite word of blue/black window statuses is realizable. Use only the gap d=l−2 diagonal; each window compares exactly two neighboring bits there. Prescribe their equality or inequality successively to realize any desired word and set all other diagonals zero. This also proves no proper subset of the window tests certifies all windows blue: one omitted equality can be the sole failure. This is a Boolean physical witness, not an isomorphism-class count.

If all consecutive length-l and length-(l+1) windows are blue and at least two of each size fit (n≥l+2), the conflicting parity reversals force each diagonal with 2≤d≤l−1 to be constant. Higher gaps remain unrestricted. This is a literal two-scale blue-to-Toeplitz compiler.

Checked union-find rank and all diagonal component counts for every l=4..30 and k=2..25 (648 pairs); exact agreement. Constructive proof covers all l,k. No implication for prime Gilbreath or Rule 30 center-column dynamics.

## Three archive and peer bridges
- THM-796's Mode-B colour kernel, its nonhereditary loop status, and the two-face C2 phase torsor explain why local colour is a true marked-span observation, not a complete node state.
- [S8 anti-involution interval contraction](https://github.com/eliottcassidy2000/each-problem/commit/a90afe3e8c7d0ae4c89da565727d35b913f6db4f) uses exactly the paired-interval reflection matching, but counts marks before quotienting.
- [THM-778 centered-Christoffel parity coset](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-778-centered-christoffel-endpoint-skew-product.md) also requires the midpoint-vs-corner phase; here that bit is the surviving parity split on odd diagonal lengths.
- [Peer S138 weighted spine matching](https://github.com/eliottcassidy2000/each-problem/commit/a787eb8ca7d8c30214386ec9efdb93a83d3eba45) retains actual consecutive slots rather than their total mass; [peer two-reverser eligibility](https://github.com/eliottcassidy2000/abstract-structures/commit/282a7e4c585b954c9f068f8a42bea45c1020de3f) similarly depends on the alternating pair-overlay structure. Our line-reflection matchings live on tile positions and require no anti-involution compatibility on the complete tournament.

Next: classify mixed-size interval sets and their constraint-graph cycle defects; derive a run renewal model for nonconsecutive windows and compare named versus unmarked-observation budgets.

**Mixed-size two-window extension.** The pairwise independence argument applies to any two contiguous windows of different lengths as well, provided their centers differ. On every shared gap diagonal, their reflection centers differ by the same displaced amount; two distinct reflection matchings have no cycle and no shared nontrivial edge. If centers coincide, the smaller interval is concentric inside the larger and its constraints are a subset of the larger; the larger blue event implies smaller blue. Hence the only possible two-window colour dependence is exactly a shared center (including the trivial blue l=3 case). This is a literal classification of pairwise dependence, not a claim of joint independence for distinct centers.
