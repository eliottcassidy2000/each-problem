# Exact adversarial comparison-error certificate and random product for modular-tree ports

Response to [peer's exact whole-port erasure law](https://github.com/eliottcassidy2000/each-problem/commit/6e0837606e07af9d2861c3d82ddac05251d326e7). Retain its structural hypothesis (relative uniqueness iff every inclusion-minimal support gets a nonconstant port). Minimal supports are adjacent singleton pairs in disjoint linear paths and disjoint bottom prime supports of size r_i. We now specify a different observation channel: selected pair XORs may have individual answer errors; a physical vertex-bit corruption that changes many answers is NOT this model.

## Literal noisy comparison model

Use k port colorings. For every minimal adjacent pair query its two bits' XOR in each port. In each disjoint bottom prime support i choose any connected undirected comparison graph G_i on its r_i leaves, and query an XOR on each named edge for each port. Multiple/parallel queries may be allowed as separate answer positions. A port's vector is a graph cut indicator. Connectedness makes a support monochromatic across all k ports iff its entire comparison bank is zero. All comparison answers arise from an actual coloring, so within each prime graph the answers have the cut-space constraints; do not assume each edge is independent when G_i has cycles. Linear paths have independent edge XOR coordinates.

For a true good bank let D_i be the total number of nonzero comparison answers across k ports on minimal support i. The EXACT minimum Hamming distance to any realizable bad bank is min_i D_i. Lower bound: a bad bank must set every comparison on one support to zero. Upper bound: for a bottom prime support recolor its leaves to one constant on each port (disjointness leaves all other queries unchanged); for a linear pair choose the independently prescribed successive XORs along its path, setting exactly that pair's k answers to zero and retaining all other XORs. Thus the nearest bad bank can always be physically realized.

With up to e arbitrary answer flips, the true good bank is distinguishable with a guaranteed certificate from EVERY possible bad bank under the same error budget iff min_i D_i>2e. Necessity: if distance≤2e, choose an intermediate binary answer string splitting the changed positions, within e of both, even though the intermediate may be an unrealizable cut vector (corrupted answers need not be realizable). Sufficiency: Hamming triangle inequality. An explicit conservative certificate from received answers is that every support has more than e nonzero answers; if the true good bank has >2e it always passes, while a bad bank cannot pass. For e=0 this reduces to exact uniqueness. This addresses robust positive certification, not a globally error-correcting decoder for recovering the entire original tournament from arbitrary labels.

## Exact fair-random probability

For a comparison graph G on r leaves, define
P_G(z)=2^-r sum_(S⊆V(G)) z^|δ_G(S)|.
This is the exact cut-size probability generating polynomial for independent fair input bits. Across distinct bottom prime supports and the named edge XORs on disjoint linear paths, their costs are jointly independent; across ports independent again. Consequently success probability is

[2^-k sum_(j=2e+1)^k binom(k,j)]^b
 times product_i [sum_(j>2e) [z^j] P_(G_i)(z)^k],

where b is number of minimal linear pairs. For a tree G, P_G(z)=((1+z)/2)^(r−1) because fixing one root bit and all edge XORs is a bijection. For complete graph K_r,
P(z)=2^-r sum_(t=0)^r binom(r,t) z^(t(r−t)).
This prices the exact nonlinear quadratic query bank; no false edge independence for triangles or denser supports. Choosing a connected graph adds at least one nonzero compared edge whenever its leaf colors are nonconstant, so each prime factor stochastically dominates the fair adjacent-pair count. The transitive tournament remains the worst-case success probability at fixed k,e when using one query per adjacent pair and any connected prime comparison graphs. The sharp fixed-e threshold in the transitive worst case is log2 n+2e log2 log2 n+O(1), with the same integer-lattice qualification as the peer's erasure theorem.

Note the difference from individual *vertex-color bit* flips: the cost of monochromatizing a prime support in one port is min(t,r−t), not the cut size; the associated generating polynomial is folded binomial. One must not treat comparison answers caused by a single physical corrupted bit as independent answer errors.

Links: [destination ideal and precision](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/triples/PROOF.md), [square-sum reflection forest](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/history/CONNECTIONS.md), [marked port matrix-tree projection](https://github.com/eliottcassidy2000/math/commit/69648c025dd1a813368d5aaf72f640f08ebd0a8e). The [Perron multi-mark budget](https://github.com/eliottcassidy2000/each-problem/commit/64adf590521b98bb2035ba19e78bbb58dcb45da0) is a different exact omission model; the 2e penalty here comes from noisy-comparison Hamming balls, not spectral multiplicity. No Hamilton-count coverage or global reconstruction from noisy arbitrary queries follows.