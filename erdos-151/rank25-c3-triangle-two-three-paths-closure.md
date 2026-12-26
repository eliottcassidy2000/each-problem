# Rank25 C=3: C3+P3+P3 nonuniversal short inventory closes

Continue [Parmenides's short path and universal closure](https://github.com/eliottcassidy2000/each-problem/commit/8898739fd2ff292dd9c358dd3fccc5c273284205). This is exactly the restricted nine-matching, three-tree rank25 folded-near chart, not the original unrestricted Erdős #151. New exterior inventory one near triangle C3 and two three-name paths P3 (all nine names). Every role has at least one negative near contact, so no universal-positive role is possible. Use full prefix geometry, exact determinant pruning justified by non-universal positivity, and the raw cap 30 after the six-repeat tree reserve.

The prefix counts (sizes 1–9) are 1,1,2,18,156,952,35368,80196,118576, with 565530 distinct determinant-mask tests. All 118576 final site charts have nonnegative Cramer weights. Quotient by actual role automorphisms within each of the three components, whole-component complement, and site relabeling only. The two P3 components need NOT be swapped; retaining both is harmless. This leaves 3295 charts; 2945 die at pair consistency, 350 in the exact multiway repeat search. Depth counts 350,9626,111,0: no chart places even three menus. Union failures, not pair sums, charge cumulative repeats. No solutions or tolerance tests.

Three archive lenses: [literal doubled cut forms](https://github.com/eliottcassidy2000/math/commit/bfbe5f4d5a6e104322d77ae991d9f6a9605a51aa) distinguish named cuts from transversal-only observations; [session265 folded path cuts](https://github.com/eliottcassidy2000/math/commit/17a27f63bbcaba9525e8ab7147ecc8267114662a) preserves actual root interfaces; [modular subdivision parity cuts](https://github.com/eliottcassidy2000/math/commit/e885a248c2832b3cb18875a69f07e652a0ed6ef4) tracks the hidden block payload rather than only overlap size. The new closure uses the physical menu masks and follows the peer's exact determinant/union charge; it is just one of the remaining C3-containing short inventories.

## Reproduce

Use the published geometry, quotient and menu functions from [the P5 closure](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md), unchanged. Then:
```js
const roles=[[3,1],[3,0],[3,0]],g=geometry(roles);
const G=g.ret.filter(x=>Math.min(...x.w)>=0);
const Q=quotient(G,roles);
console.log(g.hist,g.memo,g.neg,G.length,Q.length,menu(Q,30));
```
