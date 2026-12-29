# A full norm-plus-parity estimate lowers the doubly regular cutoff to 19
2026-12-29. Strengthens [Euler's doubly regular H2 comparison at q≥39](https://github.com/eliottcassidy2000/each-problem/commit/607eefd56b003e6561948c1370937f69d13f8f4c). No character field model is needed.

**Theorem.** In every doubly regular tournament of order q=4h+3≥19, the distinct-vertex inclusion into the regular path complex induces an isomorphism on H2 over Z and every field. This is equality, not vanishing.

Use Euler's inshore notation B, root v, |B|=2h+1. For an inshore pair b_i,b_j let W be their h−1 common receivers other than v, w=h−1. Let D⊂B contain vertices with no outgoing arc to W. The pair b_i,b_j is disjoint from D and W; both have all arcs into W. At most one vertex of D∩W exists, since such a vertex must be the sink of the induced W tournament.

Instead of bounding only the bad rectangle, charge the two *positive* rows as well. Let S be skew adjacency, S1=0 and SᵀS=qI−J. Therefore for x=1_W,
```
||Sx||² = qw−w².
```
Each of b_i,b_j contributes w² to the norm; each row of D outside W contributes w², and the possible row inside W contributes (w−1)². Thus
```
(d+2) w² − (2w−1) ≤ qw−w²,
d := |D| ≤ (q+2)/w − 3 − 1/w² = 1+9/(h−1)−1/(h−1)².
```
For h=5 this gives d≤3. For h≥6 it gives d≤2. At h=4 the bound is d≤3, but d=3 is impossible by parity:
- w=3,q=19, total norm² is 48. If D∩W is empty, the two positive and three negative rows already contribute 45. At least 11 other rows outside W remain, all with odd row sum and squared magnitude≥1.
- If D∩W is one vertex, these five rows contribute 40. At least 12 other rows outside W remain, again each contributing≥1. Both contradict total 48.
Thus d≤2 also at h=4.

Now consider a triple b1,b2,b3 with no common receiver other than v. For each of its three pairs form D_ij. Necessarily every third vertex belongs to its opposite D_ij, so the original three are already in the union; there is no separate charge of three vertices. At h=4 the union size is at most 6<9; h=5 at most9<11; h≥6 at most6<2h+1. Choose b4 outside the union. Then each triple b_i,b_j,b4 has a substitute receiver other than v. As Euler proved, modulo quadrangles the contact six-cycle is a signed triangle on B. Add the three new triangles with appropriate signs; the edges through b4 cancel exactly, while each triangle has Euler's one-sided distinct fill. Quadrangles themselves have a substitute receiver since h common receivers include v and h>1. The [four/six generating bank](https://github.com/eliottcassidy2000/each-problem/commit/b3cd2292584dd7967231d9f4e94b88fc0b920085) works in every doubly regular graph, and the [regular-only contact splitting](https://github.com/eliottcassidy2000/each-problem/commit/8d5f0b14310f8d26ccdbf75c580816287c2463c7) identifies exactly which boundaries must be filled. This proves the theorem without character sums or classification.

The remaining non-Paley doubly regular order to address below 19 is 15 (the Paley orders 3,7,11 are separately checked). The matrix estimate above does not handle h=3, w=2; it must not be extrapolated. A two-sided six-cycle repair or exact skew-Hadamard census may resolve that last order. The larger universal tournament H2 equality remains open.
