# Sharp leading constant for the physical odd-cycle conflict tariff

Let c(T) count directed simple odd cycles of a tournament T (cyclic rotations identified), let D(T) count unordered pairs of disjoint such cycles, and put δ(T)=binom(c(T),2)−D(T). Set g(d)=min{c(T):δ(T)=d}. The [fixed-conflict-defect transfer](https://github.com/eliottcassidy2000/each-problem/commit/5b02e387c2ef82bf2842bfc03637324e8ecf9895) proves that g(d)=Θ(√d) with intersecting power-of-two cores. Here we close its leading-constant question:
```
g(d) = √(2d) + O(d^(3/8)).
```
The asymptotic is across all integers d, not just triangular d, and does not settle exact rounding or the Hamilton spectrum.

## A physical near-dense clique family

Take a transitive spine 1→2→…→L (all forward arcs) and an apex v. Put v→1 and L→v. Then v→1→2→…→L→v is a spanning cycle, so the tournament is strong. Every cycle includes v and is uniquely specified by its increasing spine subsequence. For first and last vertices i<j with v→i and j→v, the number of odd cycles is 1 when j=i+1 and 2^(j−i−2) otherwise: choose an even subset of the strictly intermediate vertices. Therefore the conflict graph is complete, not just dense.

For L≥3, let k=floor((L−1)/2), B=2^(L−k−2), Q=2^(L−3). Put v→i for k<i<L and let its orientations to 2,…,k encode a binary word w from 0 to 2^(k−1)−1, with the highest bit at i=2 and outgoing meaning one. The cycles ending at spine vertex L contribute exactly Q+B(w+1): vertex 1 contributes Q, the fixed suffix contributes B, and the adjustable prefix contributes Bw. All other cycles end at some j≤k. They contribute an error E(w) with
```
0 ≤ E(w) ≤ Σ_(j=2)^k 2^(j−2) = 2^(k−1)−1 < B.
```
The bound for a fixed j sums the endpoint weights over all i<j, which can only overcount. Consequently c(w)=Q+B(w+1)+E(w) is strictly increasing, with gaps <2B, and ends at 2Q (all bits one). The left endpoint Q itself is supplied by the extreme-backarc core with one reversed extreme arc on L vertices, all other arcs transitive: choose an odd subset of the L−2 interior vertices. Thus every dyadic interval [Q,2Q] has a physical complete-conflict list with gaps O(√Q), and for every integer t≥1 there is such a board with c≤t and t−c=O(√t).

## Rounding the defect down, then paying the residual

Let t be the largest integer with binom(t,2)≤d. The chosen core has c=t−O(√t); its defect is binom(c,2). The residual r=d−binom(c,2) is nonnegative and O(t^(3/2)). Under ordinal join the cycle counts and the defects each add, since every directed cycle remains in one component and every cross-component pair is disjoint.

For completeness the older square-root bound follows by greedy subtraction of binom(2^j,2), j≥1, each realized by a complete-conflict extreme-backarc core of cost 2^j. Consecutive coin ratios are at most 6, the bottom coin is one, and the costs form a geometric progression, so the aggregate cost is O(√r+1). Add that repair after the large core to obtain g(d)≤t+O(t^(3/4)); the lower bound is d≤binom(g(d),2). This proves the displayed formula. The main board itself has O(log(d+2)) vertices, although this is not a bound on the total repaired order.

Exact check: enumerate the 4,094 spine words for 3≤L≤24 by the endpoint sum; for L≤12 independently enumerate all nonempty even spine subsets and check the count. Check strict increase, gap <2B (including from Q), and the final endpoint 2Q. The proof above does not depend on this finite check.

## Archive bridges and scope

- [Skew basis commutation and Kneser disjointness](https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712): keeping the support-intersection register matters; the common apex here forces a clique of conflicts rather than a formal clique count.
- [The base-42 cuboid notebook](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23): the even interior-subset channel and the binary endpoint channel play different roles. No claim of CRT independence for the residual E.
- [Two-scale constant-propagation ledger](https://github.com/eliottcassidy2000/math/commit/6df23f9a7d159e37584e88f7fde889fa45f4d692): keep the residual at its actual scale before feeding it into a second estimate. Here those successive scales are O(√t), O(t^(3/2)), and O(t^(3/4)).
- The [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md) separates a leading register from its carry. This repair uses the literal short-cycle residual inside a real apex board, not an independently programmable carry.

Open refinement: can the apex-list gaps be reduced below order √Q by letting a second band vary, or can nearly-complete Conflict graphs fill those gaps directly in the defect coordinate?
