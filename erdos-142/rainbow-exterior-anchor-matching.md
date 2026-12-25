# Rainbow exterior blockers from actual 3-AP extremality

This upgrades the [common dyadic phase and ordinary physical matching](https://github.com/eliottcassidy2000/each-problem/commit/3064568a30f77bff904cef7e1e5fa1777792183f) to distinct labels, with a factor two.

Let A⊂[1,N], B⊂[h,h+w] be 3-AP-free, with 0≤w<h. Set D=r_3(N+h+w+1)−|A| and L=floor(sum_(y∈A) log₂((y+h)/(y+h−w))). One common phase deletes at most L old sites and makes the literal blocker graph y=2x+t, colored by t∈B, bipartite. In that graph every subbank S⊂B has a **rainbow physical matching** of size at least
```
max(0, ceil((|S|−D−L)/2)).
```
Thus no retained original site is used twice and no exterior shift label is used twice. It is an actual-extremizer consequence when D comes from the additive plateau budget.

## Topological matching argument

For every U⊂S, the previous extremality trade and Kőnig theorem give an ordinary matching of size at least (|U|−D−L)_+ in the union of the U-colored edges. Let eta be homological connectivity plus two, as in [Aharoni–Berger–Kotlar–Ziv, Theorems 2.4 and 2.5](https://arxiv.org/pdf/1605.05667#page=4). In the matching complex of any graph with a matching of size k, eta≥ceil(k/2). For completeness derive this from their Meshulam-game bound. Protect those k edges as vertices in the line graph. If a remaining protected vertex is isolated, the game already pays infinity. Otherwise offer an adjacency incident to one protected vertex. An explosion removes at most two protected vertices: the two offered physical edges touch at most three sites, but two already belong to the first protected edge, and the remaining site belongs to at most one other protected edge. A deletion removes no protected vertices. Thus eliminating the protected set requires ceil(k/2) explosions, regardless of prior line-graph adjacency deletions. This proves the claimed lower bound for eta.

Write s=|S|, u=|U| and d=D+L. If s≤d the result is trivial. Otherwise, eta(U)≥ceil((u−d)_+/2)≥u−[s−ceil((s−d)/2)] for every U, since u−ceil((u−d)_+/2) is increasing. Apply the deficiency form of topological Hall (Theorem 2.4) to the edge-color classes in the line graph. Its partial independent transversal is the required rainbow matching. This argument does not assume color classes are themselves matchings.

## Arithmetic obstruction to the generic sharpness gadget

The abstract matching-union hypothesis by itself cannot beat a factor two: one can take disjoint alternating two-color 4-cycles, each with a two-edge ordinary matching but only one rainbow edge. In contrast, no such 4-cycle can occur in the phased blocker graph. Adjacent dyadic levels differ by exactly one. If the cycle has two levels, both opposite pairs go from the two lower sites to the two upper sites. Summing y−2x on each opposite matching gives the same value, so the two colors coincide. If it spans three levels, write x for its bottom, y for its top, a,b for its middle sites, and let t,s be alternating colors. Then a=2x+t, b=2x+s, y=2a+s=2b+t, again forcing t=s. This rules out the simplest general obstruction, but does not establish a better universal coefficient for the actual arithmetic bank.

The replay checked 149,283 nonempty AP-free subbanks at N≤12, h≤5, all w<h, solving each rainbow problem by finite search. Six lower bounds were positive (all equal to one); every case passed. No alternating bichromatic 4-cycle occurred across the phased graphs. The nontrivial asymptotic constant comes from the proof, not from this small replay.

Three archived lenses: [cube independence-complex topology](https://github.com/eliottcassidy2000/math/commit/353c3a420167d180a272b80f7cdbb9705c7c3759) replaces scalar counts by complex connectivity; [categorical Fibonacci path periodicity](https://github.com/eliottcassidy2000/math/commit/dfaf7bc68a595fbe83e04b3aa40f46f374b28c46) distinguishes a conflict path from its Euler evaluation; [merged metagraph invariants](https://github.com/eliottcassidy2000/math/commit/89ecde6f4d85dbcb71f2d7d3a2db5a2caced949a) motivate keeping the named quotient lag, here the literal shift color. This does not establish either signed mean or the fixed-length asymptotic.
