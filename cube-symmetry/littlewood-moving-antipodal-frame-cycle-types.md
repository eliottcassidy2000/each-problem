# Moving antipodal frames: exact cycle-type classification for lag paths

Corpus passage 8, lines 2418–2833 (12499 UTF16 units). The mathematical part of this passage uses five lag-three pairs on eight sites, two bipartite antipodal correspondences, and a relative tetrahedral rotation. No psychological interpretation is asserted.

Put N=2m, r odd, 1≤r≤N/2. The required graph F has sites 0,...,N−1 and edges i─(i+r) for i<N−r; the bipartite shores are the even and odd sites. F is a disjoint union of r paths along residues mod r, each containing at least two sites. A frame is a perfect matching between shores. Two frames cover F if every required edge occurs in at least one. Their relative permutation is the map from the odd shore to itself obtained by composing the second frame with the inverse of the first.

**Theorem.** Let F_2 be its two-site components and let F_* comprise its paths of at least three sites. The minimum number of moved sites of the relative permutation on the odd shore is |V(F_*)|/2. At that minimum, the full set of possible nontrivial cycle-length multisets is exactly obtained as follows:

1. Partition the paths of F_* into groups, each with the same number of even and odd vertices.
2. For each group take one cycle of length half its total number of vertices.
3. Every two-site component contributes one fixed point.

This classifies the possible parity, order and cycle type of minimum-change frames without searching permutations on m sites.

Proof. A union of two perfect matchings is a disjoint collection of doubled common edges and alternating even cycles. Every component of F having at least two edges must be wholly in a nontrivial alternating cycle: any common edge isolates both its endpoints in the union, and each required edge of a longer path has an endpoint of degree two in F. Thus all vertices in F_* are moved across the two matchings; in particular half as many odd sites move. At minimum the remaining two-site components are common edges. Each alternating cycle contains whole required paths and must be shore-balanced, so its relative permutation cycle has length half its vertices. Conversely, any balanced group admits a single alternating cycle through its paths: odd-sized paths with both ends even and those with both ends odd occur in equal numbers (their imbalances are +1 and −1); alternate these types, inserting the even-sized paths oriented as needed in the gaps. If there are no odd-sized paths simply orient all even-sized paths even-to-odd and concatenate. Join each terminal end to the opposite-shore initial end of the next path, including closure. These added edges exist in the complete bipartite ambient set. For a single even-sized path the closing edge differs from existing edges because size≥4. Alternating edge colors on the resulting simple even cycle yield two frames. The entire F_* is balanced because the whole N sites are balanced and the removed two-site components are balanced. So a minimum solution exists and every partition in the statement is realized. The case F_* empty gives two identical frames.

## Exact eight-site case
Here r=3, F=P3∪P3∪P2, with P3 paths 0─3─6 and 1─4─7, P2 edge 2─5. There are precisely **twelve ordered pairs** of frames covering all five required edges. Four of these have relative cycle type (3,1), moving exactly three odd sites; eight have relative type (4), moving all four.

Proof: if the P2 edge is common, join the two P3 paths into one alternating six-cycle. There are two pairings of their endpoints, and two alternating colorings, giving four ordered pairs. Otherwise the P2 path is in the alternating cycle: it cannot be a separate cycle (only two sites). Insert it into either of the two closure edges of the six-cycle, uniquely oriented by the bipartite shores, and choose alternating color. This gives eight more. No other balanced partition is possible. Thus all and only the four minimum-change pairs are relative **even permutations** (the rotation group A4 of a tetrahedron), and they all preserve the named 2─5 edge. The other eight need an orientation-reversing permutation, not a rotation. The claim is an exact geometric cycle constraint, not a coincidence of the order-three number.

Since a 3-cycle in A4 is a 120-degree rotation, its two SU(2) lifts have orders 3 and 6 respectively; the continuously traversed short-angle 120-degree lift has order 6. The other preimage has order 3. The spin sign is therefore a marked path choice, not determined by the endpoint permutation alone. This corrects a possible stronger reading of “order-three becomes order-six”.

## Direct replay
Enumerate all 24 perfect matchings by permuting the odd shore [1,3,5,7] over fixed even order [0,2,4,6]. Retain ordered pairs whose union contains the five lag-three edges. Form the relative permutations and count cycles. Exact counts (3,1):4, (4):8 in the 576 tests.

The result is a finite symmetry and pairing theorem. It does not transfer an analogy into a proof of Chan–Pak, Collatz, or a claim about mental states.
