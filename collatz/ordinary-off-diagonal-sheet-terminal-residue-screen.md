# Off-diagonal phase sheets: exact terminal ternary screen
2026-12-29. Extends [constant-sheet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/28225c52261c4bdcfae851be557e96943124d16a) and [Euler's diagonal endpoint fence](https://github.com/eliottcassidy2000/each-problem/commit/952e689b8646df55dad859fff15db5f2221fa489). Claims only for hypothetical disjoint escaping phase-aligned paths.

Suppose N_j=F(v_j)−F(u_j)=k≥0 is constant across L≥1 shared odd steps (swap the seeds to make k nonnegative). Write U,V for their terminal values and Q=3^L. Equality of the L valuation exponents implies V-U is a nonzero multiple of Q, by subtracting their exact iterates. Also U,V are 3-units (each accelerated output is ±1 mod 3, from 3x+1). If both continued tails stay above M, the phase-error bound yields
```
D = V−2^k U,     |D| ≤ B := c·2^k U·M^(θ−1)/log^(3/2)M,
D ≡ −(2^k−1)U mod Q.
```
Here c is an absolute constant, take M large. This uses |2^x−1|≪|x| for bounded x and the full rotation correction; it is an actual integer residual, not a circular metric. For k=0, D is nonzero divisible by Q, recovering Euler's endpoint height restriction. For k>0, D is odd and thus nonzero.

Let h=min(L,v₃(2^k−1)), d=3^h (if k=0 take h=L). If h=L then D is a nonzero multiple of Q and the same endpoint restriction holds with factor 2^k. If h<L, D has valuation exactly h. By LTE, h=0 when k odd, h=min(L,1+v₃(k/2)) when k even positive. Assume a given terminal height upper bound H so that B can be replaced by c·2^k H·M^(θ−1)/log^(3/2)M.

**Exact screen.** For 0≤B<Q/2 and h<L, the number of U mod Q which are 3-units and for which the congruence permits an integer D with |D|≤B is exactly
```
2d ( floor(B/d) − floor(B/(3d)) ).
```
In fact divide D and its congruence by d. The multiplier (2^k−1)/d is invertible modulo Q/d. Thus for each signed integer D/d in the centered interval of length 2B/d which is not divisible by 3, a unique unit class mod Q/d is required, with exactly d preimages mod Q; the interval is shorter than Q/d, so none are counted twice. This proves the formula. When h=L and B<Q, no candidate residual exists, since D≠0. For k>0 D odd gives the additional test that the unique centered representative must be odd. Since Q odd but d odd, simply retain odd signed D/d, giving the exact sharper odd screen
```
2d ( floor((floor(B/d)+1)/2) − floor((floor(B/(3d))+1)/2) ).
```
Both counts are congruence-permission counts, not actual realizable trajectories. In particular the permitted fraction is O(B/Q) (with the zero-small-budget case explicit) even after arbitrary excursions with shared valuation word. For k fixed and U≤CM, a run L beyond θ log₃ M−(3/2)log₃ log M+O(1) now needs an increasingly thin terminal residue bank, rather than being categorically excluded except on the diagonal. The word fixes that terminal residue via its inverse ternary carry; a proof would have to establish that actual shared words cannot select the thin bank indefinitely. No such independence is assumed here.

The [archived Collatz parity-resonance audit](https://github.com/eliottcassidy2000/math/commit/2e6d7c5940e4a31e67ed87e3cc25db6c5ddd5b32) keeps the valuation-count phase but warns against compression-as-invariance. The [congruence-masked phase estimate](https://github.com/eliottcassidy2000/each-problem/commit/be242c6a5486d2272ba0f976293f2c919097d0ab) supplies a uniform error instead. The [root-of-unity order audit](https://github.com/eliottcassidy2000/each-problem/commit/f5543c585348a81b3e6782487b91eb9568727a52) is analogous in one precise sense: the exceptional conductor, here v₃(2^k−1), must be retained before treating the rest as a unit. General switching-sheet or convergence claims remain open.
