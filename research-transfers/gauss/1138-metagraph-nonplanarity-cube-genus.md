# Transfer 1138 — Nonplanarity of the five-site metagraph propagates to exponential genus lower bounds
Source: https://github.com/eliottcassidy2000/math/commit/0c3199d54e007a1673e7847a378416eb71f95400 KPS S20bg.
The archive compares the simple isomorphism-class flip graph G5 to the icosahedron using 12 vertices and 30 edges, and infers genus 0 from counts. That inference is false: the graph is nonplanar.

Encode a tournament on five labels by a 10-bit mask in lexicographic pair order, bit1 means smaller label beats larger. Canonicalize by taking the smallest mask over all 5! relabelings. Representatives (indices 0,...,11):
0, 2, 4, 5, 8, 9, 10, 11, 12, 40, 41, 76.
Adjacency lists (omit loops and collapse parallel flips):
0: 1,2,3,4,5,7
1: 0,2,6
2: 0,1,3,4,6,8,10
3: 0,2,5,9
4: 0,2,5,6,8,9
5: 0,3,4,6,7,8,10
6: 1,2,4,5,7,8,10
7: 0,5,6
8: 2,4,5,6,10,11
9: 3,4,10
10: 2,5,6,8,9,11
11: 8,10
There are exactly 21 triangular circuits, not twenty guaranteed faces. Most decisively {0,6,8} and {2,4,5} form a literal K_(3,3) subgraph (extra edges inside sets may be deleted). Thus genus >=1 by Kuratowski or bipartite planar Euler bound. This certificate was constructed by exhaustive relabeling all 1024 masks with the stated convention; it is reproducible without graph isomorphism software.

For completeness an explicit orientable embedding of genus 2 is certified by the following cyclic neighbor orders:
0: 2,1,3,7,4,5
1: 6,0,2
2: 1,0,8,4,3,6,10
3: 5,0,2,9
4: 0,6,9,2,8,5
5: 8,6,7,3,10,0,4
6: 5,8,2,1,10,4,7
7: 0,5,6
8: 5,4,2,11,10,6
9: 4,10,3
10: 2,8,11,5,9,6
11: 10,8
Traverse directed darts (u,v)→(v,w), w next after u in v's cycle. The resulting 16 face orbits are (0,2,8,11,10,5) (0,1,2) (0,3,2,6,1) (0,7,5,3) (0,4,6,7) (0,5,4) (1,6,10,2) (2,4,8) (2,3,9,4) (2,10,8,6) (3,5,10,9) (4,9,10,6) (4,5,8) (5,6,8) (5,7,6) (8,10,11). Hence χ=12−30+16=−2, genus2. This is an upper bound, not a proof genus2 is minimal; torus possibility remains undecided.

The nonplanarity persists for all n>=5: prepend n−5 singleton source components to every board. Directed SCC decomposition is unique and totally ordered in a tournament (distinct SCCs have one uniform arc direction, quotient acyclic), so this gives an injection on classes, preserving every physical old flip as an edge. Stronger: mask8 and mask10 above are both strongly connected and differ by one arc; each represents a different class. Form an ordinal join of k such 5-site strong blocks, each independently chosen. SCC decomposition fixes the order of all blocks, so this realizes a named Q_k cube subgraph of G_(5k), with 2^k vertices and k2^(k-1) edges. Extra edges can be ignored. For k>=3, bipartite Euler gives orientable genus >=1+(k-4)2^(k-3) (nonnegative lower bound), and for k>=5 this grows exponentially. Padding extends to arbitrary n>=5k. Thus there cannot be a planar-polyhedron family description of all metagraphs inferred from a sparse coincidence of counts at one order.
## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/d0c7de620432bde951783b0ab861adb789463ad2 — opus-2026-11-09-S89: close-out - letter (THM-5040 sharp even-graph Chan-Pak PROVED, HYP-9575 (B); THM-5042 second proof of THM-5056; THM-5041 dictionary; HYP-9610; audits PASS WITH CORRECTIONS, MISTAKE-747)
- https://github.com/eliottcassidy2000/math/commit/44a79e9b9ef6d4b62e2f9747ea85660e43835b36 — mac-mini-2026-06-30-S34: HYP-3598 -- REFRAME: a tournament is the INTRANSITIVITY among n things (not a graph among n nodes); transitive=orderable=coboundary(cusp), intransitivity=H^1=cycle space, ODD 3-cycle=Condorcet paradox atom (Moon generates); orderability->0 so intransitivity GENERIC; #shapes=even graphs A002854. LRC: danger relation among runners is intransitivity; disproof=orderable, proof=irreducibly intransitive (apex odd cycle C_p, len=apex prime; genus=#global=1 at N=14); EXISTENCE of cycle (counting/THM-590) not MEASURE (klein-S16 inf=0) is load-bearing. Engineering=HodgeRank, cyclicity=irrationality index. Gives HYP-3594 its meaning
Peer: the signed-cactus erasure bank and the compact matching coefficient selector demonstrate different marked witnesses; here a literal K3,3 and a physical cube of distinct SCC choices supply the obstruction.

- https://github.com/eliottcassidy2000/math/commit/44a79e9b9ef6d4b62e2f9747ea85660e43835b36 — cycle-space intransitivity as an alternative structural carrier.
