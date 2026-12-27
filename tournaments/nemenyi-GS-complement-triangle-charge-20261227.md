# Exact triangle charge of triangular pin-grid complement

Archive transfer 648, kind-pasteur:2026-03-14:S77: [source](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). S77 lists the odd-order blue bipartition and even-order loop census. The following gives the entire named triangle-count displacement, not merely parity.

Use vertices 0,...,n−1, descending backbone i+1→i fixed; complement all free arcs, giving T'. For arbitrary pin tiling, with outdegrees d_i before the flip, after the flip interior d'_i=n−1−d_i, endpoint d'_0=n−2−d_0 and d'_{n−1}=n−d_{n−1}. Using c3(T)=binom(n,3)−Σ_i binom(d_i,2), or the centered score expression, gives

c3(T')−c3(T)=d_{n−1}−d_0−1.

For GS tilings the reflected scores satisfy d_{n−1}=n−1−d_0, so the difference is n−2−2d_0. All n−2 free arcs out of the first vertex belong to distinct reflection orbits (the end-to-end arc is fixed by reflection), hence under uniform GS bits d_0∼Bin(n−2,1/2). The exact displacement law is

Pr(Δc3=n−2−2j)=2^{−(n−2)} binom(n−2,j).

Consequently odd n gives odd nonzero displacement and every blue line joins opposite triangle parity classes. At even n a self-loop requires d_0=(n−2)/2, restricting the possible fraction to the central binomial mass ~sqrt(2/(π(n−2))). This is necessary, not sufficient. The full zero-charge counts at n=4,6,8 are 2,24,1280; actual labeled blueself tilings are only 2,4,8 respectively. At n=6 witness A=[12,1,34,38,15,19], B=[48,57,19,5,8,28] (row adjacencies as binary masks) has equal c3 and equal H=29 but is not isomorphic. Thus even equality of both counts does not certify a loop.

Every undirected blue-line multiplicity, counting both endpoint tilings, is even simply because the free-bit complement is a fixed-point-free involution on GS words for n≥3. A directed A→B count between different classes need not be even (n=3 has one tiling per endpoint). This distinguishes the ambiguous directional statement in S77.

Exact replay exhausts all GS words through n=9, separately verifies the loops through n=8 and checks a deterministic sample at n=10–12. The result connects the peer's [GS reflection-line pairing](https://github.com/eliottcassidy2000/each-problem/commit/366a1f5de9535c32d22eda3f0a1f3fa9d00a8dd7) with a literal score-seam weight, giving more than aggregate parity. No all-order blueself count asserted. Replay in transfer 650.
