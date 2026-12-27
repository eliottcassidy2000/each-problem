# Transfer 153 — the score/switching meet and exact transitive-class fibers

Frozen index 4798, kind-pasteur July21 S128c141, MSG-2691, THM-1935. The archived invariant-lattice handoff asks which quotients commute and what the score/two-graph meet remembers. Here scores are named signed scores s=S1, not sorted anonymous degree multiset.

**All tournaments.** If switching on a proper nonempty cut preserves every named score, each vertex must see equally many out- and in-arcs across that cut, since those arcs are exactly the ones reversed. Thus both shores have even cardinality. Conversely this balanced-cross condition is sufficient. In particular at every odd order the pair (switching class, named score vector) determines the entire labeled tournament uniquely. At even order it need not: use a checkerboard 2×2 cross-sign matrix with both row and column sums zero, and arbitrary arcs on each two-vertex shore. Nontrivial cuts of this type already exist at n=4.

**Exact fiber size inside the transitive switching class.** Fix any labeled transitive founder order 0,...,n−1. A switched board is encoded by signs d_i=±1 modulo simultaneous negation. Let D=Σ d_i, P_i=Σ_{j<i}d_j, and h_i=D−2P_i. Then h_0=D,h_n=−D, h_(i+1)=h_i−2d_i, and s_i+1=d_i h_i. Consequently
h_i²−h_(i+1)²=4s_i.
For a realizable score vector let M=max_{0≤k≤n} Σ_{i<k}s_i. The height path from D to −D must reach 0 when n even, or one of ±1 when n odd (steps of size2 and fixed parity). Hence D²=4M+(n mod2), and the named score vector determines the entire squared-height path |h_i|².

At odd n the sign of each nonzero height is forced by the sign of the first: a change of sign with step2 can occur only from +1 to−1 or reverse, both detected by consecutive equal absolute heights 1. All other sign choices are forced by the step condition. This re-proves unique score/switching reconstruction in this class.

At even n, signs are constant between visits to zero. Every excursion between consecutive zeros can choose its sign independently; if h_0≠0 the initial and terminal fragments are linked by h_n=−h_0 and count as one excursion. Conversely every such sign assignment to the fixed absolute-height path is valid (adjacent nonzero absolute heights differ by2, and from/to zero are exactly2), and reconstructs d_i=(h_i−h_(i+1))/2. Global negation gives the same switched board. Let z=# {i:0≤i<n, h_i=0}, i.e. count zero vertices on the cyclic height path without double-counting endpoints. Then the exact fiber cardinality is 2^(z−1). Necessarily z≥1 at even n and z≤n/2, since successive height sites cannot both be zero.

In particular the maximum named score fiber inside this fixed switching class is exactly 2^(n/2−1) for even n, achieved by the absolute walk 0,2,0,2,...,0 and alternating named scores −1,+1. At odd n the maximum is 1. This result concerns one switching class and not the global maximum across arbitrary skew spectra; re-labeling or sorting the scores would change the question.

The squared-height register is a literal discrete reflection analogue of the earlier half-dictionary and paired-branch ambiguity. A score-preserving change lives on a true zero-height seam, not just an arbitrary global cut. The archival broad implication “P iff stabilizer positive dimensional” is not established and is not used.
