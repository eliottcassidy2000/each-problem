# S325: exact absolute support and gap growth of the full 99-offset bank

[Pinned source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session325_absolute_cut_overlap_20261114/README.md).

For each m≥1 the physical bank contains all 99 odd values from L_m=99·2^m+1 to U_m=99·2^m+197. These intervals are disjoint: L_(m+1)−U_m=99·2^m−196≥2. The first two intervals abut in the odd lattice, giving one consecutive run of 198 certified targets, from 199 through 593. Afterwards the gap between m and m+1 has exactly 99·2^(m−1)−99 missing odd values **from this bank**. Those may be attainable by unrelated tournaments.

There is a constant-time conceptual inverse in terms of binary length. On an odd target N≥199 compute m=floor(log₂((N−1)/99)). The target is present exactly when N−99·2^m≤197. For a member this m must be its own scale because U_m<L_(m+1); conversely the computed offset is odd positive and in the physical bank. Use integer bit length and a single comparison instead of numerical logarithms if desired.

The number of distinct outputs through X is 99 log₂ X+O(1): complete scales each contribute 99 and at most one final scale contributes partially. Consecutive runs at all scales thus coexist with logarithmic-size absolute support. The initial overlap is real, but it does not supply later overlaps or shared readiness for moving between scales. This separates physical digit supply from the height and anchoring debts identified in S317 and S322.
