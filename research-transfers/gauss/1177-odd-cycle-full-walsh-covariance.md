# Transfer 1177 — exact Walsh covariance of all odd directed-cycle counts
Source: https://github.com/eliottcassidy2000/math/commit/6932c1a23eabe34caf1ad6aa46e739d6beaab133 (S20g).
The source correctly fixes triangle counts but continues to confuse higher-cycle occurrences with support sets. Let C_k be the number of distinct directed simple k-cycles (cyclic rotations identified), k odd, in a uniform labeled tournament. Define U_k=C_k/E C_k, E C_k=(n)_k/(k 2^k) (falling factorial notation). We derive the entire joint Walsh expansion and exact covariance at every odd k,l≤n.

## The path-forest expansion
For a fixed directed cyclic order, its indicator expands as 2^{-k}∏_{arc}(1+ signed orientation variable). Normalizing the sum of indicators gives U_k. A nonempty Walsh support surviving a cyclic-order average is a union of paths, unless it is an entire k-cycle. The entire cycle cancels under reversing its direction because k is odd. Every proper support is a linear forest; choose a direction on each path, then reversing any odd-length path flips the sign independently while preserving the number of cyclic completions. Hence only forests whose path components all have positive even length survive. For e=2j chosen edges and c components the number of occupied vertices is v=2j+c. The coefficient magnitude of a named forest in U_k, for v≤k, is
    B_k(j,c)=2^c k (k−2j−1)_{c−1}/(n)_{2j+c}.
Derivation: include all v marked vertices in the k-cycle with probability (k)_v/(n)_v; after collapsing each component's path to a block, there are (k−2j−1)! oriented cyclic arrangements of the remaining blocks, and 2^c possible path directions. Divide by (k−1)!, yielding the coefficient. Even path lengths make their sign invariant under reversal, so it is a fixed signed product on the named edge set, common across every k. If v>k the coefficient is zero. This includes v=k,c=1 (one spanning path, only the closing unmarked edge remains). No disconnected cycles are allowed in one simple cyclic order.

## Exact quadratic form
The number of such named undirected forests is
    N(j,c)=(n)_{2j+c} binom(j−1,c−1)/(2^c c!).
Choose a composition of j into c positive lengths (each doubled), order all distinct names, then divide by reversal of each component and ordering of the c components. Walsh orthogonality therefore gives
    Cov(U_k,U_l)=∑_{j≥1,c≥1: 2j+c≤min(k,l)}
       2^c k l binom(j−1,c−1)
       (k−2j−1)_{c−1}(l−2j−1)_{c−1}
        /[c! (n)_{2j+c}].
Signs cancel in the product. This is exact for every admissible n, k,l odd, not just a trace approximation. At fixed k,l as n grows leading term 2kl/(n)_3 comes from one two-edge wedge; remaining terms O_{k,l}(n^{-5}) (next single four-edge path and two wedges). In particular fixed odd-cycle counts have normalized correlations→1. On the fixed-score ensemble the wedge is constant, but the higher modes need not be; this is not a conditional variance computation.

The exact leading score projection of U_k−1 is −k/(n)_3 [||s||²−n(n−1)], since the wedge sum is half the centered signed score-square register. For k=3 this is the whole expansion. For k=5 the only higher term is the four-edge path, and hence Cov(U5,U5)=50/(n)_3+50/(n)_5; Cov(U3,U5)=30/(n)_3. Independent exhaustive n=6 replay across all 32768 orientations gives E C3=5,C5=4.5; normalized covariance matrix entries 3/20,1/4,35/72, agreeing exactly with the formula. This is a robust use of the named two-step trace and higher paths, unlike substituting a cycle-support indicator.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7 — opus-2026-03-16-S90eh: 2^10=10^3+24=10^3+4!, helical twist=Bott*structure=8*3, three axes binary/decimal/factorial, log2(10) never closes
- https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e — mac-mini-2026-07-20-S125: THM-1385 — Z/2-index of a free involution on an aspherical space is exactly 1 (torsion-freeness argument); BU collapses to one equation on the resonance k-torus for every k; sharp via explicit zero-free odd map T^k -> R^2; HYP-8220
- https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2 — oracle-2026-06-01-S543: entropy on the tree -- loneliness box-dimension is the order parameter; AP critical at theta_c=1/n (HYP-2038)
Heraclitus's score-sensitive paired alignment and Euler's joint signed-error polynomial likewise separate the named wedge from overlap terms. The exact cycle covariance does not address Hamilton maximizers or simple adjacency.
