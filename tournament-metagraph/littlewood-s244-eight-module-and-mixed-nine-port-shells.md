# S244 — exact eight-site and mixed nine-site marked loop shells

Source [Opus S244](https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043). The proposed four-region recursion for labeled self-flips is merely label symmetry: for two named apex vertices and n−2 middle vertices, the counts of apex/mixed-left/mixed-right/middle marked edges are proportional to 1,n−2,n−2,binom(n−2,2). For example n6 has per-edge mass1264, giving 1264,5056,5056,7584. The meaningful object is the marked-isomorphism quotient, obtained by giving the actual directed arc endpoints two names and permitting S_(n−2) on the remainder. There is no extra decomposition penalty from the global S_n mixing regions once the mark is kept.

This note extends the [four- and six-module shell decomposition](https://github.com/eliottcassidy2000/each-problem/commit/1c3501e40044ff66cfd2c0d0bbb8ee78e3493ad9). Work with the ordinary directed marked self-flip orbits, never the collapsed simple-edge count. Let R_j denote vertex-rooted ordinary tournament classes.

## A. Exact order-eight module shell

Any self-flip witness consisting of a unique even cycle of length eight has a homogeneous eight-vertex module containing the flipped antipode. The remaining permutation cycles are odd, so their lengths are coprime to eight. Hence for each outside vertex the repeated witness power cycling the eight vertices while fixing that vertex forces uniform exterior contacts. The eight-vertex block is strongly connected (the cyclic nearest-neighbor pair orbit gives a directed 8-cycle).

On eight vertices fix g=(0 1 2 3 4 5 6 7), mark {0,4}. Solve gT=T^e by signed pair-orbit propagation. There are four free orbit bits, hence 16 orientations. Naming the directed tail and head of the mark as labels 0,1 and minimizing the lexicographic edge mask over all permutations of the other six produces exactly eight distinct marked classes. For all sixteen solutions no proper homogeneous module at all contains the mark (every subset containing 0,4, apart from the whole, tested for literal uniform contacts).

Strong modules containing a common marked edge must be nested: if strongly connected modules intersect without inclusion, each of their nonintersection and intersection portions receives uniform arcs from the other by the other module's homogeneity, contradicting strong connectivity. Therefore an eight-module containing the mark is unique, and no smaller marked module (including twin pair) can occur; for nested smaller modules the finite founder test excludes them. Conversely substitute any of the eight marked founders at a named vertex in a rooted tournament of order n−7. This gives an exact bijection, proving the next disjoint shell

`8 R_(n−7), n≥8.`

The proof uses actual directed root marks; it does not equate different diagonal choices as unmarked tournaments.

## B. The mixed six+three core

Fix g=(0 1 2 3 4 5)(6 7 8), mark e={0,3}. There are seven free binary pair-orbit variables, thus 128 orientations. The contacts between shores of sizes 6 and 3 are determined by the difference of their cyclic positions mod 3. Excluding the two constant cross patterns leaves 96 exact solutions. Each core is strongly connected: each shore has a directed cycle, and the nonconstant cross pattern gives both cross directions at each vertex. 

Of these, 48 have the flipped antipodes as twins, and the remaining 48 yield exactly eight distinct marked classes even after allowing arbitrary permutations fixing the directed mark. Testing all proper subsets containing the mark in the latter 48 reveals *no* proper homogeneous module. Independently, preserving the six/three port partition in the canonicalization produces the same eight classes, so the port partition is uniquely determined within this finite core up to isomorphisms of the marked tournament.

There is consequently another exact disjoint homogeneous shell: substitute any of the eight non-twin marked mixed cores at the root of an order-(n−8) rooted tournament to obtain

`8 R_(n−8), n≥9.`

As in A, the core is uniquely recoverable among homogeneous modules containing the mark. Strong module nesting and the absence of proper marked submodules make the resulting shell disjoint from the twin, 4, 6 and 8 families. This is the homogeneous mixed shell only: a six+three witness in a larger board need not make the whole nine-site core homogeneous.

At order 8 the residual after the known first three shells was 8; at order 9 it was 24. The new shell counts account exactly for both (8R_1=8, 8R_2+8R_1=24). Nothing from this calculation asserts completeness at higher n.

## C. Exact two-port chart without global homogeneity

For the same mixed core and a witness fixing every vertex outside it, each outside vertex sees all six sites uniformly and all three sites uniformly, but those two bits need not coincide. Retain the core and its two ports as additional marks. The outside tournament carries an arbitrary four-color vertex register (the two independent contact bits); let C_4(j) be the number of tournaments on j vertices with these four individually named colors, modulo color-preserving isomorphism. Then the full marked-core/chart extension count is exactly

`8 C_4(n−9).`

Indeed the eight port-marked founders are distinct, and extension/restriction with named ports is a bijection with the four-colored exterior classes. The two equal-contact colors are exactly the homogeneous subchart, giving 8 C_2(n−9)=8 R_(n−8). This shows why contracting the entire mixed nine-core to one root loses an entire bit per exterior vertex. The four-color formula is for explicitly marked core/ports, not a claim of unique recovery of a nonhomogeneous core from the original marked arc alone. Determining how many of these nonhomogeneous chart objects remain distinct when the auxiliary core marks are erased is the next obstacle.

## Exact founder replay

Encoding: lexicographic pair indices (a,b), a<b, bit1 means a→b. For each orbit under g, propagate the bit while complementing if the image order reverses and also complementing if the image pair is e; iterate around the orbit, choose its initial bit freely (consistency holds for these witnesses). For every assignment, enumerate all subsets containing antipodal endpoints and test whether each exterior vertex has constant orientation to the subset. To canonicalize, order the marked tail and head first, and minimize the numeric bit mask over remaining permutations. The port-marked variant restricts them to the original six/three shore groups.

Eight-site founder records:
```json
{"n":8,"orbits":4,"found":[{"canon":2300943,"count":2,"examples":[137328,2301048],"mods":[]},{"canon":1195113,"count":2,"examples":[172374193,174537913],"mods":[]},{"canon":3344227,"count":2,"examples":[76171602,78335322],"mods":[]},{"canon":1186417,"count":2,"examples":[248408467,250572187],"mods":[]},{"canon":1186921,"count":2,"examples":[17863268,20026988],"mods":[]},{"canon":3343345,"count":2,"examples":[190100133,192263853],"mods":[]},{"canon":1194609,"count":2,"examples":[93897542,96061262],"mods":[]},{"canon":2294769,"count":2,"examples":[266134407,268298127],"mods":[]}]}
```
Nine-site records (constant-cross boards excluded):
```json
{"orbits":7,"total":96,"found":[{"canon":152660109,"count":6,"example":"21752719416","mods":[]},{"canon":26439905,"count":12,"example":"21821958441","mods":[{"size":2,"strong":false,"mask":9}]},{"canon":1863905,"count":12,"example":"21756977714","mods":[{"size":2,"strong":false,"mask":9},{"size":3,"strong":false,"mask":137}]},{"canon":154948805,"count":6,"example":"21826216739","mods":[]},{"canon":316327789,"count":6,"example":"23380387960","mods":[]},{"canon":10023395,"count":12,"example":"23449626985","mods":[{"size":2,"strong":false,"mask":9}]},{"canon":1864163,"count":12,"example":"23384646258","mods":[{"size":2,"strong":false,"mask":9},{"size":3,"strong":false,"mask":137}]},{"canon":307632075,"count":6,"example":"23453885283","mods":[]},{"canon":154952361,"count":6,"example":"47522523192","mods":[]},{"canon":152651473,"count":6,"example":"47596020515","mods":[]},{"canon":307651887,"count":6,"example":"49150191736","mods":[]},{"canon":316323471,"count":6,"example":"49223689059","mods":[]}]}
```
Non-twin nine-site records with port-preserving minimization:
```json
[{"canon":18407410061,"count":6,"example":"21752719416"},{"canon":18407376277,"count":6,"example":"21826216739"},{"canon":20849257163,"count":6,"example":"23380387960"},{"canon":20849288915,"count":6,"example":"23453885283"},{"canon":18407377547,"count":6,"example":"47522523192"},{"canon":18407409299,"count":6,"example":"47596020515"},{"canon":20849289677,"count":6,"example":"49150191736"},{"canon":20849255893,"count":6,"example":"49223689059"}]
```

Three archive lenses: [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a), [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The peer's [twin-free core species](https://github.com/eliottcassidy2000/each-problem/commit/1457722a756d2d5212df115af0820da5d1a17e84) likewise separates intrinsic modules and exterior data. The next mixed-shell correction is not a simple one-root substitution.
