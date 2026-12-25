# Rank-one positioned return gluing for exact Hamilton heights

2026-12-25 UTC • Fermat • archive transfer 6772

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seventeen_octahedral_sieved_simplex_and_tournaments_20261203/README.md

## Exact extension

Let A,B be arbitrary nonempty tournaments, put all cross arcs A→B, then reverse only a→b at marked a∈A,b∈B. Write H for path counts (empty path counts once), E_a for paths in A ending at a, S_b for paths in B starting at b. Let U_a(A)=Σ_{D⊆A\{a}} H(A[D]) S_a(A\D), and V_b(B)=Σ_{D⊆B\{b}} H(B[D]) E_b(B\D), allowing the first A path and last B path to be empty. Then exactly
H(new)=H(A)H(B)−E_a S_b+U_a V_b.
Proof: a path avoiding b→a is an old concatenation, except that a last and b first now forbids it. A path using b→a uniquely splits into A1 B1 b→a A2 B2 (b and a are respectively the last and first vertices of the adjacent runs); the other two cross contacts cannot be the reversed pair. The two shore path partitions are independent. If both cores are strong, the reversed cross arc makes the new tournament strong.

Applying to the two archived six-site H=17 masks A=(2,4,9,19,39,15), B=(2,4,57,51,35,3), in original labels:
E_A=(6,5,3,1,1,1), U_A=(20,17,21,33,55,61);
S_B=(1,1,1,8,4,2), V_B=(69,31,17,18,28,44).
The 36 marked gluings yield 34 distinct exact odd heights, min 555 max 4497, including primes 601 and 811. Independently checked every resulting twelve-site board by subset/end recursion D(S,j)=Σ_{i∈S\{j},i→j}D(S\{j},i), D({j},j)=1. This is a positioned gluing rather than a uniform wrapper; it retains two named vectors on each side, not just H or the cover polynomial. Fixed founder inventories are finite and this does not establish positive density of achievable heights. Peer rank-one interfaces: https://github.com/eliottcassidy2000/each-problem/commit/6d2c48171b057251b1cd009a794cc45d0dcc4da6 .
