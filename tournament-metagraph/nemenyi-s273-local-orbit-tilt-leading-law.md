# Leading local bias of the uniform-isomorphism growth law

Archive [S273 orbit-conditioned finite horizon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/orbits/PROOF.md) constructs the exact finite Doob transform and bounds every marginal TV by the full Burnside defect. For fixed prefix size m, derive its smaller sharp leading term and explicit physical statistic.

Let Q_N be the uniformly labeled lift of the uniform ordinary-class law and P_m the fair named m-vertex tournament law. Set alpha_N=2^(-2N+4), and for a prefix tournament t let
- T_2(t) be its number of unordered vertex pairs with identical external orientations (a twin pair as a module, no constraint on the pair's own edge);
- T_3(t) be its number of cyclic triples with identical external orientations (a directed triangle which is a module in the prefix).
Define for m>=3
```
A(t)=2^(m-2) T_2(t)-binom(m,2),
B(t)=2^(2m-4) T_3(t)-binom(m,3).
```
Both have mean zero under P_m: fixed pair is twin with probability 2^(-(m-2)); fixed triple is cyclic with probability1/4 and each external vertex sees a constant orientation with probability1/4, giving probability 2^(-2m+4).

**Exact leading conditional law** uniformly over all fixed-m prefix t, as N→infinity:
```
d(Q_N|[m])/dP_m(t)
 = 1 + 2 alpha_N[(N-m) A(t)+B(t)]
       + O_m(N^5 2^(-5N/2)).
```
In particular fixed-m TV has asymptotic
`(N-m) alpha_N E_P|A| + O_m(alpha_N)`.
For m>=3 the constant is strictly positive: a transitive t has m−1 adjacent twin pairs; a directed triangle followed by m−3 singletons has only max(0,m−4) twin pairs. Thus this improves the coarse full-horizon O(N³2^-2N) to exact order N2^-2N at any fixed m>=3. For m=2 both laws are exactly fair by converse.

Proof. Use source h_m^(N)(t)=sum_pi Pr(pi fixes completion | t), and normalize by 1+delta_N=E h. Consider the 3-cycle permutations, each of unconditional weight alpha_N. If support meets the prefix in at most one vertex, all prescribed prefix pair constraints use distinct pair-orbits, so conditional multiplier is1. If it meets in two vertices, the one specified internal edge chooses a cyclic orientation but incurs no redundancy. For each of m−2 other prefix vertices the two incident constraints are on the same pair orbit, compatible iff the pair has equal external orientations; when compatible they contribute a factor2 each. Thus multiplier 2^(m−2) times the twin predicate. There are 2(N−m) cycles per specified pair. If all three support vertices are in prefix, the internal three arcs must form a directed cycle and the three constraints consume one orbit, a factor4; each of m−3 outside vertices in prefix contributes factor4 iff external orientations agree. Multiplier therefore 2^(2m−4) times the triangle-module predicate, two cycles per triple. Subtract unconditional weights to get precisely the displayed numerator correction.

All other nonidentity compatible permutations move s>=5 vertices. Their loss of pair orbits is at least s(2N−s−1)/3, because affected unordered-pair orbits have odd lengths >=3. Conditioning on m vertices can increase the weight by at most 2^binom(m,2), a constant. Sum over at most N^s permutations for s<=N/2, use the bound d>=s(N/2−1/3) and a geometric series; for larger s use N^(N+1)2^(-N(N−1)/6). The remainder is O_m(N^5 2^(-5N/2)) uniformly in t. The denominator 1+delta_N differs from1 by O(N³2^-2N); multiplying the leading numerator error by its deviation is much smaller than the remainder. TV follows by averaging the absolute density difference and using | |x+y|-|x| |<=|y|.

At m=3 the statistic A is1 on transitive triples and -3 on cyclic triples, probabilities 3/4 and1/4 under P. Consequently TV~(3/2)(N−3)2^(-2N+4). B distinguishes the actual internal 3-cycle completion. For large N the class-uniform triple marginal is biased away from cycles by this small named twin effect, even though the finite n3 class law itself puts probability1/2 on a cycle. This is an asymptotic law, not an assertion of projective consistency.

Roots: S271 three-cycle/path adjacency tilt, S273 finite-horizon conditioned Burnside, S270 marked spine quotient. The physical missing coordinate is whether a repeated pair orbit forces two equal external orientations, not just class count or scalar support. No new Chan–Pak implication.
