# Tournament isomorphism parameterized by refinement-fiber width

Public source: Arunachalam, Dutt, Schatzki, [Graph Isomorphism in Parameterized Quantum Polynomial Time, arXiv:2612.37693v1](https://arxiv.org/html/2612.37693v1). Reading pass covers the introduction and proof framework, selected preliminaries, Theorem 3.2, Lemmas 4.1–4.2 and the proof of Theorem 4.4, Theorem 5.1 plus the degree/call accounting in §5.6. This is a targeted verified deduction from Theorems 4.4 and 5.1, **not an independent audit of the entire 46-page preprint**. Their bounded-degree theorem concerns undirected graphs; their string-transporter theorem allows arbitrary stated permutation group in Gamma_d. The introduction notes a concurrent classical result of similar asymptotic degree dependence.

## 1. Dense tournament inputs can have small transporter fiber width

Let F(v,T) be any polynomial-time computable, isomorphism-invariant vertex feature vector. For example use (outdegree, directed triangle incidence, directed pentagon incidence), retaining the *joint* vertex marks as in [transfer 886](https://github.com/eliottcassidy2000/each-problem/commit/65f2aa87ccb0fe1c342499c65251b088ca27418c). Partition vertices by their exact feature values. Given T and T', reject different fiber-size multisets keyed by their literal feature values. Otherwise match the lists of fibers, and fix an arbitrary numbering inside each.

**Theorem (deduction from Theorem 5.1).** Writing d for the largest common fiber size, the full tournament transporter is quantum-computable in poly(n,d^{log d}) time, even though the underlying tournament has degree n−1.

Proof: Encode the two adjacency matrices as binary strings on ordered pairs of vertices, length n². The candidate permutation group is the direct product of S_{d_i} over the feature fibers. Its induced faithful action on ordered pairs has explicit generators and composition factors in Gamma_d. Every legitimate tournament isomorphism is in the candidate group, and exact string equality after an induced permutation is exactly the arc-preserving condition. Apply Theorem 5.1 to recover the entire transporter coset. In particular d≤2^{O(sqrt(log n))} implies quantum polynomial running time. This is not a bound on d for all tournaments: regular homogeneous examples can have d=n. Earlier quantum algorithm Theorem 4.4 gives poly(L,P) when the supplied candidate group has composition-factor order ≤P; thus if a solvable candidate group is actually supplied, P≤n for a faithful group of vertex permutations. The fact that the *unknown stabilizer* of a tournament is solvable does not supply such an ambient group.

## 2. Two-site fibers have an exact classical affine decoder

If d≤2, every two-vertex fiber has one swap variable, and singleton fibers have no choice. Each ordered pair of fibers imposes a constraint on at most two swap bits. The allowed assignments are either empty or a coset of the subgroup of local swaps preserving the first block's adjacency data: if one matching assignment exists, all others differ by a local stabilizer. Hence every nonempty local relation is affine over F2. In particular constraints are linear equations on their one or two named bits; no independence assumption between different blocks is needed. Include within-fiber contacts, which can pin that fiber's bit. Construct the affine equations by enumerating at most four local assignments and summing their annihilating linear functionals. Gaussian elimination intersects all constraints simultaneously, returning either empty or one representative and a basis for the homogeneous solution space. This produces all tournament isomorphisms exactly in polynomial time, without any quantum oracle.

Literal small-order census using F=(outdegree,c3,c5), counting directed cyclic orders correctly:
```
n=6: widths 1:31, 2:10, 3:13, 5:2; d≤2 for 41/56 classes.
n=7: widths 1:287, 2:106, 3:55, 4:1, 5:4, 6:1, 7:2; d≤2 for 393/456 classes.
```
On all 434 d≤2 representatives, cyclically relabel vertices, construct every local constraint, and solve the affine system. The number of solutions agrees exactly with n!/orbit_size on every test. The sole order-seven collision of the joint profile (masks 9400,9585) yields an inconsistent system, proving that this contact decoder separates even that converse pair. The census is class-weighted, not a limiting statement.

## 3. A faithful bounded-degree gadget cannot always substitute for refining fibers

Suppose a connected graph encoding of a tournament contains one distinct marked port for each original vertex and every tournament automorphism lifts to an automorphism of the encoded graph, inducing the given permutation on ports. If a tournament automorphism of prime order p fixes one vertex and moves another, the graph must have maximum degree at least p.

Proof: choose a lift; its finite order is divisible by p. Raising it to its prime-to-p part leaves a nontrivial p-power-order permutation of ports and fixes the marked root port. If the graph degree were below p, every orbit of its cyclic p-group on neighbors of the fixed root would have size <p and hence size one. Induct along graph distances: every vertex is fixed, contradiction.

For every odd prime p construct a strong tournament on p+2 sites by substituting the cyclic interval p-tournament for one vertex of a directed triangle, leaving the other two singleton. Translation in the p-module acts as order p, fixes the two singleton ports and moves module ports. Thus a root-connected, symmetry-lifting port gadget needs degree at least p, even for strongly connected inputs. Merely replacing high degree by a binary tree loses this exact automorphism-lifting property. This obstruction is not a theorem against arbitrary many-one reductions that do not preserve automorphism lifts, and not a lower bound on unmarked graph-isomorphism algorithms.

## 4. Mechanism crosswalk and next work

The preprint's normal-subgroup quotient step preserves coherent orbit states across coset actions (Lemmas 4.1–4.2); its consistency reductions retain the transporter rather than isolated accepted blocks. Our partition reduction gives an explicit tournament-side parameter, and the two-site decoder makes the same consistency issue elementary. The port counterexample explains why a naive degree-only encoding would destroy the very action one needs to transport.

- [Odd tournament support corrections](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): independent sorted marginals versus joint marked fibers.
- [Named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md): literal shared endpoints cannot be freely relabeled independently.
- [Two-coordinate fixed read](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): retaining the full joint solution space matters more than the count of scalar tests.
- Peer [signed Walsh orbit quotient](https://github.com/eliottcassidy2000/each-problem/commit/458ae48b3ed5184cebc8b6a82291ffc5af5d3a22) preserves the relabeling action rather than only the number of invariant classes.

Next tests: quantify the worst and typical refinement-fiber width after inexpensive directed triangle/pentagon refinement; analyze the exact semilinear consistency sections 5.2–5.5 on aligned multilayer tournament contacts. Do not claim full preprint audit or unrestricted polynomial tournament GI; no consequence for Chan–Pak or PH noncollapse yet.
