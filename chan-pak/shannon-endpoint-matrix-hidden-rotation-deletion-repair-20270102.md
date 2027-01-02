# Named endpoint reconstruction fails at six
Continuation of [the five-site section](https://github.com/eliottcassidy2000/each-problem/commit/524d614273dc2bc4ea5dfcf020de0fea7d08735e).

Use core 0,1,2,3,4 with outgoing lists {1},{2,4},{0},{0,1,2},{0,2,3}. Adjoin a transitive chain s_1→…→s_k, all chain-to-core arcs except 0→s_1. Both core and enlarged board are strong. The three pullbacks by σ=(1 3 4) have distinct labels but identical full ordered Hamilton endpoint matrices.

Let P count core Hamilton paths by ends and Q count ordered two-run covers, first run starting i and ending 0, second ending j, both nonempty. Enumerating 120 core orders and the break after 0 gives:
```
P=[[0,0,1,0,0],[1,0,0,0,0],[0,0,0,1,0],[1,0,1,0,1],[1,1,1,0,0]]
Q=[[0,0,3,0,0],[0,0,2,2,0],[0,1,0,1,1],[0,0,2,0,2],[0,2,2,0,0]]
```
P column 0, row 0 and column sums are σ-invariant; Q is invariant under simultaneous permutation. A path avoiding 0→s_1 traverses the chain then core, reading column sums of P minus row 0 if k=1. A path using the seam has optional initial chain subset B⊆{s_2,…,s_k}, a core run ending 0, remaining chain starting s_1, and optional final core run. For each B its core records are P column 0 or Q, summing the start index if B nonempty. Thus all endpoint counts agree. H=29 at k=1, and 9+21·2^(k−1) otherwise. Named scores differ as core triple scores 2,3,3 rotate. This is not a collision of ordinary isomorphism types.

For k≥2, delete 1 and read s_1→2 count. Starting s_1 forces full chain before the core. The original-chart deleted vertex is 1,3,4 respectively, and paths ending 2 are none, {0142,4012}, {3012}. The scalar gives 0,2,1. At k=1, all 120 single deletion-endpoint probes have at most two distinct values, but deleting 1 and reading 3→2 and 4→2 gives (1,2),(1,1),(0,1). Thus the extra probe minimum on this family is two at six, one at every larger order. Subset DP independently checked n=6…10; exhaustive permutation test checked the 120 probes at six.

## Seven-site balance section
Scan 2^21 labeled masks by permutation orbit (bit 1 = lower label beats higher); 456 representatives. At each, enumerate 7! orders and count starts and ends. Exactly two balanced types: masks 17976 and 85298, orbit sizes 720 and 240, 25 and 27 paths per start/end, respectively the interval and Paley boards. Thus 960/32768=15/512 switching classes admit a balanced representative. Every one is unique: on odd order a proper nonempty cut cannot take a regular board to another regular board, since balance across the cut requires both shore sizes even. Independent root gauge (switch to all root arcs outward) gives 960 distinct gauges. No nonregular board is balanced at seven. This contrasts with all 64 classes at five.

Replay: generate each permutation p's six required edge bits and mask, test (board & mask)==bits. Mark simultaneous label-permutation orbits in a boolean array; keep orbits exactly when all 14 endpoint marginal counts equal. For n=6 probes, loop all distinct d,i,j, enumerate 5! orders after d deletion on each pullback, and count paths from i to j.

Archive provenance: [two-run positive seam](https://github.com/eliottcassidy2000/each-problem/commit/2ed45c8423bf7c5f16b56df98a10513a69df33c9), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0). Observer symmetry differs from physical symmetry. The deletion test repairs only this family; no universal reconstruction, geometric coloring or Chan–Pak theorem follows.
