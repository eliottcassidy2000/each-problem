# Cutwidth spine: shared-endpoint chain refund halves the ordinary-span bound and sharpens reversal tariff

2026-12-23. Extend Littlewood's [S79 logarithmic reversal tariff](https://github.com/eliottcassidy2000/each-problem/commit/3d588c100035881b744a5c6a183fbffd4f424198) and Euclid's [S311 literal chord pressure](https://github.com/eliottcassidy2000/each-problem/commit/cb5858e39456f5eead1c1d8427692428c04e575c). Actual apex-free ordered tournament, c reversed arcs, backward cutwidth w. Remove all ordinary (not reversal endpoints) names outside strict reversed spans, as ordered-join singletons. Let L count remaining ordinary names. As before H is actual Hamilton path count. **Improve L≤2w log₂H to L≤w log₂H**, allowing arbitrary shared endpoints. Then an exact cutwidth-two event automaton replaces the old alphabet overcount; density-one reversal lower coefficient improves 1/25 to 7/80.

## 1. Color HALF-open intervals, refund the touching chains

Color reversed intervals [i,j) using at most w colors (the maximum per cut). Intervals of one color have disjoint interiors, though consecutive intervals may touch at endpoints. Combine maximal touching runs within that color into chains with distinct increasing endpoints x_0<...<x_k, and reversed arcs x_i→x_(i−1). Separate chains in a color have disjoint physical vertex sets. Let t count all ordinary names inside the span of a chain; they are exactly those covered by its individual intervals, since internal shared endpoints are event names.

Choose any subset of these ordinary names with parity making a directed cycle of odd length: run FORWARD from x_0 to x_k through the selected names, then backwards through x_(k−1),...,x_0. Every forward edge involving an ordinary name is legal, since it is no reversed-arc endpoint. The only potentially illegal subset is empty, in which case the edge x_0→x_k can be reversed. If t≥1 there are 2^(t−1) subsets of the required parity. When k odd, required cardinality is odd and never empty. When k even and the outer edge x_0x_k is forward, the empty subset gives a valid cycle too (k≥2). The sole possible loss is k even with the outer edge reversed: remove the empty subset, leaving at least 2^(t−1)−1 odd cycles. Call such a chain bad, counting only t≥1 for any debt. Good chains with t ordinary names thus give odd-cycle expansion factor ≥2^t (for t=0 use factor1). Bad chains give ≥2^t−1≥2^(t−1). Independent chains of one color have disjoint vertex sets, so by the weighted vertex-disjoint odd-cycle expansion,
    log₂ H ≥ Σ_(chains in color) t − number of bad chains with t>0.

Now refund each debt using actual interval coverage, not an abstract color count. For each bad chain with outer endpoints x_0,x_k, its reversed outer arc belongs to ANOTHER color (it overlaps its entire interior). That outer arc sits in a chain whose span contains the original span. If the enclosing span is equal, the enclosing chain is the singleton outer arc and therefore good. Otherwise span strictly increases. Repeating for a bad enclosing chain terminates at a good chain. Every ordinary name v that occurs in any bad chain consequently also belongs to a good chain. At each v, among all the chains containing it there is at least one good chain (if no bad chain, tautologically so). The excess total inclusion multiplicity over the L distinct names is therefore at least the sum of ordinary-name multiplicities in all bad chains, hence at least their number with t>0. Sum the per-color inequality over w colors:
    w log₂ H ≥ Σ_chains t − #nonempty bad chains ≥ L.
The outer-cover descent is the essential extra accounting; simply assuming touching cycles independent would be wrong. This proves the factor-two improvement even when endpoints are shared arbitrarily. Exhaustive H-DP checked all 6,664 ordered boards through n=7 of cutwidth≤2, with exact H^w≥2^L.

## 2. Exact four-state cutwidth-two event grammar

After trim, ordinary names can be inserted only when ≥1 reversed arc is pending. For cutwidth 2 distinguish pending states 0, 1, S=two slots with Same opening name, D=two slots with Distinct opening names. This distinction prohibits parallel reversal edges and avoids counting permutations of indistinguishable simultaneous starts.

Variable z marks each opened reversed arc, y marks each ordinary vertex. At an event choose nonempty combined closing/opening action. Distinct pending slots have two choices when exactly one closes; same-start slots are indistinguishable and cannot both close at the same event in a simple graph. Open up to the capacity remaining. Precisely the event matrix (rows and columns in 0,1,S,D order) is
    T = [[0,z,z²,0],
         [1,z,z²,z],
         [0,1,0,z],
         [1,2+z,z²,2z]].
After an event entering state1,S,D, allow an arbitrary gap of ordinary vertices (factor g=1/(1−y)); after entering0 no ordinary names remain. Finite accepted words may stop only in state0. The weighted total F_0 of all reduced words therefore satisfies
    F0=1+gz F1+gz² FS
    F1=F0+gz F1+gz² FS+gz FD
    FS=g F1+gz FD
    FD=F0+g(2+z)F1+gz² FS+2gz FD.
Every reduced ordered graph is encoded uniquely: pending start names are retained until closing, with a deterministic birth order for distinct slots. Same-origin pending arcs create no choice of which identical slot closes. Every automaton word has an actual simple graph, so this is an exact word census (not number of isomorphism classes or distinct H).

Eliminate F0,FS. The remaining recurrence is (F1,FD)ᵀ=(1,1)ᵀ+K(F1,FD)ᵀ with
    K11=2gz+2g²z²,    K12=gz+2g²z³,
    K21=g(2+2z)+2g²z², K22=2gz+2g²z³.
For positive z,y<1 the series converges whenever both K diagonals <1 and det(I−K)>0: equivalently spectral radius of nonnegative K is <1. Elimination amounts to summing finite excursions through states0,S, so the positive Neumann series is the actual generating function. At rational y=37/40,z=3/1250 the four entries are
    1032/15625, 312548/9765625,
    1253096/46875, 625048/9765625
and det(I−K)=544811/29296875>0.

## 3. New reversal coefficient

For H≤X we now have L≤2 log₂X. Each word with c'≤c and ordinary names L contributes weight z^c' y^L ≥ z^c y^(2 log₂X). Therefore the number A_2(X,c) of distinct H≤X representable with ≤c reversals in width2 is at most F0 z^(−c) y^(−2 log₂X). With c= floor((7/80)log₂X),
    A_2(X,c) ≤ const · X^β,
    β=(7/80)log₂(1250/3)+2log₂(40/37)=0.986440...<1.
The strict inequality is exact: 1250^7·40^160 < 2^80·3^7·37^160. Thus a density-one set of target integers (also odd targets) cannot be represented with ≤(7/80)log₂X reversals at fixed width2. Equivalently one may use log₂H as target scale, by the same counting or a dyadic decomposition. This more than doubles 1/25 in the previous theorem. No unrestricted Chan–Pak coverage or optimal coefficient claimed.

Finite grammar control: count all reduced labelled width-two orientations of each order n=2..7 by reversal count and compare to the automaton with ordinary vertex transition s→s of weight y for s>0. Six whole exact count panels agree. For n7, counts at c=1..9 are 1,39,300,859,1135,756,252,36,1. Separately the 6,664 Hamilton DP boards test the span inequality. The analytic proof needs neither census.

## Cross-session bridges

- [S20ar path-square score transfer](https://github.com/eliottcassidy2000/each-problem/commit/6c7173037e08a6f4bed99af1a2b32ccc67eeef6a) has an explicit rank-one reset separating physical dependent runs; here state0 removes ordinary gaps exactly and same-start vs distinct-start is a required extra register.
- [Littlewood S12 compact signed witness](https://github.com/eliottcassidy2000/each-problem/commit/38b05e2f78c662acb938864f9652f59c72329b1b) retains terminal carries in a different binary representation; here forgetting endpoint identity would allow a duplicate reversed edge and overcount the state grammar.
- [March S20ap Hamilton insertion](https://github.com/eliottcassidy2000/each-problem/commit/329ddf072162c8feab6a04a2facd0556126f7c95) separates existence from counting; [Euclid S311](https://github.com/eliottcassidy2000/each-problem/commit/cb5858e39456f5eead1c1d8427692428c04e575c) inspires pressure from interval overlap but the refund above handles touching/shared endpoints. The enclosing reversed arc is a literal information credit, not freely multiplying intersecting odd cycles.
