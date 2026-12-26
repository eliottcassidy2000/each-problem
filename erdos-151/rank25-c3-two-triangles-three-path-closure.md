# Rank25 C=3: two near triangles plus P3 also close

Continue the [one C3 plus two P3 exclusion](https://github.com/eliottcassidy2000/each-problem/commit/39ff8cf32314c252560798d8f428dc0d74475251) and [short universal closure](https://github.com/eliottcassidy2000/each-problem/commit/8898739fd2ff292dd9c358dd3fccc5c273284205). In the restricted rank25 nine-name nine-matching three-tree chart, the folded-near inventory C3+C3+P3 has no universal-positive role and is excluded. Same raw matching repeat cap 30, exact determinant monotone pruning, and literal union repeat menus.

Use role components [[3,1],[3,1],[3,0]], with actual cyclic closure tested. Site-relabeling prefix counts at sizes 1–9 are 1,1,2,18,162,852,48458,203908,443784; 1,311,683 determinant-mask tests; no negative Cramer weights on the retained full charts. Quotient by within-component permutations / reflection, whole-component complement, and site relabeling as before, without needing to exchange the two triangles. There remain 5,342 charts. 4,314 die at pair consistency; exact multiway recursion enters depths 0,1,2,3 in counts 1028,29231,8958,0. Thus no chart has three simultaneously admissible physical menus, and all fail. No unrestricted #151 conclusion.

Replay the unchanged geometry, quotient, menu functions in the [P5 inventory code](https://github.com/eliottcassidy2000/each-problem/blob/0aea1a810b74ee2c0ffe76db634f15183b7ce548/erdos-151/rank25-c3-all-five-path-component-inventories.md), with
```js
const roles=[[3,1],[3,1],[3,0]],g=geometry(roles);
const G=g.ret.filter(x=>Math.min(...x.w)>=0);
const Q=quotient(G,roles);
console.log(g.hist,g.memo,g.neg,G.length,Q.length,menu(Q,30));
```
The nonlinear price is charged by actual failed-cut union; the zero-depth-three frontier is a proven finite exclusion, not a heuristic.
