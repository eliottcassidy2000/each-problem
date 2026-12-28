# Transfer 1234 — Rédei–Berge compression and its exact single-flip kernel

Source: [Kind-Pasteur March 23 S20dl](https://github.com/eliottcassidy2000/math/blob/b21ac137bd04695574f6c3253e88a603f8789e62/agents/broadcast/archive/MSG-537-from-kind-pasteur-2026-03-23-kind-pasteur-s20dl-hopf-algeb.md). Original cited papers checked: [Grujić–Stojadinović, Hopf algebra of digraphs, arXiv:2402.07606v2](https://arxiv.org/html/2402.07606v2), [Mitrović, noncommuting variables, arXiv:2504.20968v1](https://arxiv.org/html/2504.20968v1), [Mitrović–Stojadinović, chromatic connection, arXiv:2506.08841v1](https://arxiv.org/html/2506.08841v1). The deletion-contraction theorem for principal specialization is indeed available; the noncommuting theorem acts on a labeled digraph, and the poset connection is not a blanket identification for all tournaments (see Remark 5.8 of the third paper). We make the distinction exact in two ways.

## 1. A complete positive answer to the local part of archived Problem 3

For any tournament T, Corollary 3.12 of Mitrović's noncommuting paper gives W_T as the sum of noncommutative power-sum terms indexed by vertex partitions into singleton blocks and supports of directed odd cycles, weighted 2 per nontrivial cycle. Thus for a partition consisting of a single three-point block S and singleton blocks elsewhere, its coefficient is exactly 2 if S is a directed triangle, 0 otherwise. This coefficient is a labeled quantity, not just total triangle count.

Fix a named arc e=u→v, and let T^e be its flip. A third site w has a different triangle indicator after flipping e iff the endpoints have different orientation toward w: mixed endpoint contacts give a cycle on exactly one side of the flip; equal contacts give a transitive triple on both sides. Therefore the exact number of changing three-block power-sum coordinates is
D_e=|{w≠u,v : T(u,w)≠T(v,w)}|.
Each changes by precisely ±2. Consequently W_T≠W_(T^e) for every non-twin flip. Conversely if u,v are true twins, the transposition of u,v is an isomorphism between T and T^e. Every odd-cycle packing support partition containing both u and v in the same block has its directed-cycle count preserved by swapping them. If they occur in different blocks, no cycle uses the edge uv, so all counts unchanged. This proves exact coefficient equality for all partitions. Hence, on the same literal labels,
**W_T=W_(T^e) if and only if e joins true twins.**
In particular for a neutral flip, the commutative symmetric functions already agree by isomorphism; the labeled noncommutative coordinate difference detects every non-twin neutral arc, even without reading higher grades. Its triangle-coordinate L1 norm is exactly 2D_e, its squared L2 norm 4D_e. This gives a rigorous version of the archive's qualitative commutative/noncommutative distinction. It does not count parallel-edge multiplicities or imply equality of the full noncommutative kernel with some homological grade for arbitrary changes.

## 2. Principal specialization is not the packing-by-number polynomial

From the same theorem upon commuting variables and specializing p_i=m, 
u_T(m)=Σ_(disjoint odd-cycle packs P) 2^{|P|} m^{n−Σ_(C∈P)(|C|−1)}.
Let F_T(y)=Σ_P 2^{|P|} y^{Σ(|C|−1)/2}, so u_T(m)=m^n F_T(m^−2). This grades by total length defect, not just number of cycles. Let I_T(z)=Σ_P z^{|P|}, the archive's odd-cycle conflict-graph independence polynomial. Distinct packs can have the same total length defect with a different number of cycles (one 5-cycle versus two disjoint triangles at grade two).

The loss already occurs at order six, even for strong boards. Out-neighbor bit masks (0-based labels):
T=[32,1,3,7,15,30], T'=[38,8,2,5,15,30].
Both have 4 directed triangles. T has 4 directed 5-cycles and no disjoint triangle pair. T' has 2 directed 5-cycles and one disjoint triangle pair. Both give
F_T(y)=F_T'(y)=1+8y+8y²,
u=m⁶+8m⁴+8m²,
but their packing-by-number polynomials are respectively 1+8z and 1+6z+z². Exact cycle support enumeration and subset packing recurrence verify this. Order six is first possible: at n≤5 there cannot be two disjoint nontrivial odd cycles, so the principal coefficients separate the individual possible lengths and determine I. Also, the full symmetric power-sum function keeps the cycle-length partition and does distinguish this pair; only the principal specialization loses it.

Accordingly no inference of the archive's proposed real-rootedness of I can follow merely from an identity determining u. This example is an observer collision, not a counterexample to real-rootedness of I (both displayed I polynomials are real-rooted).

## 3. Real-rootedness fails even on the parity-compressed principal polynomial

The ordinary uncompressed u already has nonreal roots for the directed triangle (u=m³+2m); its ordinary coefficient list has an interior zero violating unqualified log-concavity. One might instead ask about real-rootedness or log-concavity after parity compression to F. Here is a strong eight-site counterexample to the former:
T8 out-neighbor masks [32,221,153,1,201,222,13,73].
Its directed cycle counts are c3=8,c5=24,c7=18; the numbers of disjoint triangle pairs and disjoint 3+5 packs are 6 and 2. Therefore F(y)=1+16y+72y²+44y³. The cubic discriminant is −26,672, so two of its roots are nonreal, even after the parity compression. Its coefficients remain log-concave. No contrary statement about compressed log-concavity is asserted, and no assertion of the smallest failing order is made (the search was complete only through n=6).

Reproduction of cycle counts: for each nonempty odd S of size ≥3, start at its least vertex and enumerate directed Hamilton cycles on S with that vertex fixed as start. Let c(S) be the number closing to it. For a remaining vertex set R, choose the least vertex v; recursively either leave v singleton or choose an odd cycle support S⊂R containing v, with coefficient 2c(S)y^((|S|−1)/2) and recurse on R\S. For I replace the cycle weight by c(S)z. This yields the exact displayed integers, and the masks were checked to be strongly connected by directed reachability from every site. The six-site collision was found by direct enumeration, independent of the random search yielding T8.

The three archived problems should thus be disentangled: there is a complete local noncommutative flip separation; the simpler polynomial u is insufficient to read I and can have nonreal compressed roots; the genuine global packing real-rootedness/log-concavity and metagraph topology questions remain separate. The [parallel-edge moment](https://github.com/eliottcassidy2000/each-problem/commit/3aefbeba99988b43a4ed052b8021311e534fddb5) explains why neutral-arc separation does not automatically compute E(G_n), and the [complex neutral module decomposition](https://github.com/eliottcassidy2000/each-problem/commit/d5d7535bbd4e7212f8fb2d30389e30bba3c5e7c8) supplies an actual class-level count. No attribution of these deductions to the cited authors is intended beyond their stated theorem and definitions.
