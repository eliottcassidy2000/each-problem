# Exact all-load interpolation for cyclic Steiner decompositions of Paley(7) blowups

Source: [Kaczynski's cyclic tower recursion](https://github.com/eliottcassidy2000/each-problem/commit/adcc53e2bdf0b35275681b1b918276ea1bd979f3), actual proof read. This supplements its general-base lower bound with an explicit mixed-design carrier, not a Hamilton extremizer theorem.

Let T=Paley(7) on Z/7 with arc differences {1,2,4}. Its cyclic triples are exactly two Fano systems P={t+{0,1,3}} and Q={t+{0,2,3}} for t in Z/7: both displayed triples are cyclic, each of the two systems contains each physical pair exactly once by the difference sets, and the full directed triangle count is 14 from regular score 3. Replace each site by a v-vertex tournament admitting a cyclic Steiner decomposition, with equal v. Then every cyclic triangle in the larger board is either internal to a shore or uses three shores on one cyclic base triple (two sites from one shore and one from another is always transitive).

For a cyclic Steiner decomposition of the blowup, let n_L be the number of triples projecting to the base line L. Every base pair has v² cross pairs and belongs to one P and one Q line, so n_P+n_Q=v² on each edge of the bipartite incidence graph. This graph is connected: P_t meets Q_(t+j) on a pair for j=0,1,5. The step P_t—Q_(t+1)—P_(t+1) connects all P's, with every Q adjacent. Thus one integer a determines all load values: n_P=a, n_Q=v²-a. Necessarily 0<=a<=v².

**Every such integer a is realized, for every v admitting the stipulated inner design.** For v=1 trivial. For v>=7 (all allowed v>3 satisfy v≡1,3 mod6, by the elementary STS edge and degree counts), choose any underlying Steiner system on the v labels, obtained from one shore. Its symmetric idempotent quasigroup relation consists of the v ordered triples (i,i,i) and the six permutations of every unordered Steiner triple. Given any pair of labels (ordered by the two named shores), there is a unique third label satisfying this symmetric relation. Assign a selected bank of whole orbits of the relation to P, and the complementary orbits to Q. At each named base triple take exactly the assigned ordered label triples. Every cross pair is covered exactly once: its unique satisfying triple belongs to the same orbit independent of whether its base line is P or Q, and only the assigned one of the two base lines uses that orbit. Each P line receives a= u+6r, where 0<=u<=v and 0<=r<=v(v-1)/6. Because v>=7, the integer intervals [6r,6r+v] overlap and cover every integer from 0 to v². Internally use any chosen cyclic design in each shore.

For v=3 the symmetric relation already gives loads 0,1,2,3,6,7,8,9. The two middle loads 4 and 5 are realized as follows; use the table for load 4 and exchange P and Q for 5 (Paley has a base relabeling exchanging the systems: multiplication by 2 preserves P, multiplication by -1 exchanges them and reverses all base arcs, still preserving directed cyclic triples). For each line, the three digits give the fiber labels at its increasingly sorted base vertices.

```text
P0 013: 000 011 022 101
P1 124: 200 121 010 022
P2 235: 200 212 022 111
P3 346: 112 020 100 201
P4 045: 000 011 022 102
P5 156: 120 021 010 202
P6 026: 000 011 022 120
Q0 023: 100 112 201 210 222
Q1 134: 201 212 100 122 021
Q2 245: 201 112 010 021 120
Q3 356: 022 011 212 101 200
Q4 046: 111 122 210 221 202
Q5 015: 110 121 211 200 222
Q6 126: 210 002 112 101 221
```

Direct exact-cover verification: 63 cross triples, 189 distinct cross pairs, all triples on named cyclic base lines; first seven line counts4, last seven5. Add one internal triangle at each of the seven C3 shores. For load 5 apply vertex map base a->-a, keeping labels: it exchanges P,Q (up to translations), preserves cyclic triples although it reverses the base tournament. For a generic choice of three-site inner boards, internal triples remain cyclic. This proves full interpolation and demonstrates that the simple Latin-square product over a single founder design is strict as soon as v>=3.

The exceptional v=3 table was found by integer exact-cover backtracking: generate 14*27 candidate rows, each covers three of the 21*9 named cross pairs, with quotas 4 or5 according to line family; select the uncovered pair with fewest legal rows, recurse, rejecting used pairs or saturated quota. A witness appeared after 67 DFS nodes. Independent direct verification of every pair in the displayed table as above. No assertion of the total number of mixed decompositions, only exact attainable load levels.

Cross-archive lenses: [Fano marked orbits](https://github.com/eliottcassidy2000/each-problem/commit/479d4e75f5e16d5fc696698375267a3200173905) retains physical cyclic design choices; [difference-set coverage vs homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes coverage from chain groups; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivates the common symmetric label orbit across the two base systems. Compare Ramanujan and Hadamard's exact pair census at AG(2,3). Next: count the mixed allocations at a fixed load, or study base systems whose triangle incidence graph has higher nullity.
