# S699jk: strict Hamilton descent localizes to SCCs; nearest-transitive repair through six

Source [S699jk broadcast](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1009-from-opus-2026-06-06-opus-s699jk-polarization-ope.md). Separate from [S699j's bounded height transition graph](https://github.com/eliottcassidy2000/proven-conjectures/commit/5592124365174b2f513b865d5abf33b3b474206e), we test the actual descent process on labeled boards: a level transition need not be available from every representative, so the scalar graph cannot answer monotone repair by itself.

## Nonneutral cross-component reversals are strictly increasing

Use the positive odd-cycle packing identity for tournament Hamilton path counts (Grinberg–Stanley's Rédei–Berge expansion, see [Stanley's original lecture notes](https://math.mit.edu/~rstan/transparencies/vienna.pdf)):
    H(T)=Σ_{vertex-disjoint directed odd-cycle collections C} 2^|C|.
A cross-SCC edge belongs to no directed cycle in the original tournament, hence reversing it destroys no old term. The reversed edge belongs to a new directed triangle whenever the original cross edge joined nonadjacent SCCs (take any intervening vertex), or adjacent SCCs with a nonsingleton endpoint (take an internal outneighbor of the lower endpoint or inneighbor of the upper endpoint). Thus at least one new positive term occurs and H increases by at least 2. Adjacent singleton SCC reversal is the neutral swap of two singleton sites. This establishes an unconditional sign constraint: every strict descent must reverse an arc internal to a CURRENT SCC. No strictly decreasing path can ever merge original SCCs.

Let d_↓(T) be the fewest strict H-decreasing reversals to any transitive tournament, infinity if impossible, and let f(T) be the minimum number of reversals to any transitive tournament (minimum feedback arc set count). For a tournament with original SCCs C_i,
    d_↓(T)=Σ_i d_↓(C_i),     f(T)=Σ_i f(C_i).
For the first equality, a strict descent never changes cross-original-component arcs, so every path restricts to descents on each original component, with outside heights positive constant multipliers at each step. Conversely independently descending the cores in any order gives a strict descent of the whole board. For the second equality, restricting any target ordering to each SCC gives a lower bound by their sum; concatenating optimal orders in their original ordinal order attains it. Infinity convention is literal.

## Exact local result through six; global consequence for small SCCs
Compute H(T) by subset Hamilton DP. Compute d_↓ by dynamic programming in ascending H, with d_↓=0 at H=1 and d_↓(T)=1+min_{H(T^e)<H(T)} d_↓(T^e), empty min=∞. Independently compute f(T) by the ordering subset recurrence
    F(S)=min_{v∈S} [F(S\{v}) + #{u∈S\{v}:v→u}],  F(empty)=0.
This places v last and prices all its backward outgoing arcs. Exhaustive on **every strong labeled tournament of order 3,4,5,6**, numbers 2,24,544,22320 (22890 total); all d_↓ finite and **d_↓=f(T) for every one**. Independent integer replay confirms the strict descent counts. Therefore *every tournament of arbitrary order whose SCCs all have size at most six admits a globally shortest path to a nearest transitive tournament along which H strictly decreases at every nonneutral step*. It is not simply that some descent exists, and is not restricted to total Hamilton count at most 23. Such a path needs no neutral moves.

In particular, at H≤23 all SCCs have size≤6 by [Busch's strong minimum](https://github.com/eliottcassidy2000/proven-conjectures/commit/51d57d7284d1c51b21ec60d2a5308e9dc87acdc1), with f_strong(7)=25 and higher values increasing. The maximum shortest descent distances on strong cores by height are
    3:1, 5:1, 9:2, 11:2, 13:2, 15:3, 17:2, 19:2, 23:2.
The 24 labeled regular five-vertex tournaments at height15 are the only strong cores in this band needing three. Products of several nontrivial SCCs in the band can only be 3×3 or3×5; either takes two. Hence every labeled tournament with H≤23 is at distance≤3 from some transitive board, with a strict shortest descent. At any fixed order the sublevel graph H≤B≤23 is connected: descend to some transitive board, then connect transitive boards by neutral adjacent-order swaps, then reverse another descent. This does NOT imply all paths within the sublevel can be monotone between arbitrary equal heights, or all larger sublevels are connected.

## Reproducible finite certificate
The three independent recurrences are Hamilton subset counts, score-order minimum FAS, and strict descent by ascending H. Iterate all 2^binom(n,2) boards n=3,...,6; use directed reachability for strong filtering. Hamilton paths are counted as directed vertex permutations, not signed permutations. Compare d_↓ and F(V) for each strong board; they agree in all 22890 cases. The global statement for small SCCs then follows symbolically without enumerating arbitrary orders.

This gives an actual gradient-flow theorem rather than a scalar-band or chip-firing analogy. It does not prove global monotone repair for strong SCCs of order≥7 or settle all Hamilton heights.
