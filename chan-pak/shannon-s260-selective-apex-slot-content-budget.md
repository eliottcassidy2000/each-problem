# S260: exact cost of escaping a complementary slot-mask obstruction by selective apices

Sources: [S260 physical modular substitution and path-cut response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session260_quasiperfect_chanpak_20261111/SYNTHESIS.md), [S258 single-return parity law](https://github.com/eliottcassidy2000/each-problem/commit/3c14c35009a1dda5802b9f5b02e7e618e31912b4), [peer complementary-mask obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1197aca0186232a1505721883d20b52accf36067). We answer the peer's question about nonuniform extension with an all-order lower bound and a sharp actual repair family. This concerns content, not positive exact-count coverage.

## 1. The signed slots

Let Q_j(T) count j labeled directed path slots covering vertices, including empty slots, at j>=0. Q_j is an integer polynomial in j (sum over nonempty unordered path covers of (j)_k). Write F_T(z)=sum_{S subset V}H(T[S]) z_S in the algebra of commuting variables z_v with z_v²=0. Then Q_j(T)=[z_V]F_T(z)^j for j>=0.

Crucial identity F_T(-z)=F_T(z)^(-1). To see this, the coefficient of nonempty S in the product is the signed count of two ordered covering paths, sign (-1)^{length(first)}. Pair by moving the head of one path to the other whenever it beats the other's head; if one path empty, move the head of the nonempty path to it. The move is reversed because the moved head beat its old successor, or that old path is now empty. Every nonempty state cancels. Thus the polynomial expression Q_j extends to negative integer j by the same formal power rule, and arbitrary numbers of positive and negative slots combine by the signed sum of their indices. Modulo a positive integer D, Q_j is periodic in j, including negative j.

We inherit the odd-cycle packing expansion of H. Therefore Q_j(T)=sum_C 2^{|C|} j^{|V|-sum_{C_i}|C_i|+|C|}, summing collections of disjoint directed odd cycles of length>=3: assign each leftover vertex and each packed cycle independently to a path slot. This formula is valid for all j as a polynomial.

## 2. At most two old module endpoints per added vertex

**Theorem.** Let T=C_1→...→C_r be an ordinal sum. Assume every Q_j(C_i) is divisible by D for every integer j (same positive D for each block). Form U by adding any k vertices, with all old arcs unchanged and arbitrary new arcs, including among new vertices. Then for every j>=0,

    D^{max(r-2k,0)} divides Q_j(U).

Consequently the same lower divisibility holds for the uniform-context ideal I(U) from the peer's note.

Proof. Use the odd-cycle expansion of Q_j(U). Cycles containing no new vertices stay within one C_i. In the other cycles, mark the cyclic order of their new vertices, break at those vertices, and record the old directed path run (possibly empty) between each pair of consecutive new vertices. The total number of runs is at most k. A nonempty run traverses C blocks monotonically, because the old arcs are ordinal. Fix the starting and ending block of every nonempty run, the named endpoint vertices and the actual run restrictions within each boundary block (all blocks housing some endpoint). At most 2k blocks are boundary blocks. Reject invalid seams, repeated vertices, non-directed paths, empty runs without the required new-new arc, and one-new-vertex cycles with empty run. This partition of choices counts each actual cycle packing once by taking the canonical cyclic start to be the least named new vertex in each such cycle. Cycles may have zero old vertices; they need no boundary block.

Require each marked cycle to have odd length using the factor 2[odd length]=1-(-1)^length, exactly its weight in the expansion. On expanding these binary choices, each participating cycle has one chosen sign for each of its old vertices (all runs in that same cycle get the same sign). Remaining signed factors from the fixed new vertices and boundary restrictions, and the j factor per new-vertex cycle or unused new vertex, are integers.

For a nonboundary block C_i, every run whose endpoints straddle i has an arbitrary local path, possibly empty; all such named paths are disjoint. There is no further seam test, since all between-block edges point forward and the endpoints have been fixed in boundary blocks. Remaining old vertices carry arbitrary local odd-cycle packings and leftover vertices, contributed by the Q_j slot expansion. If a straddling run is unsigned it contributes F_Ci(z), and if signed it contributes F_Ci(-z). Extracting the full block coefficient gives Q_(j+sum signs)(C_i) by section 1. Independent blocks multiply. Each nonboundary block therefore contributes a factor D, even if a shifted index is negative or zero. There are at least r-2k such blocks. Boundary contributions are integral and all the other coefficients are integral, so every signed summand and hence the sum has the claimed divisibility. Empty slots and the odd-cycle weight are essential: we never divide by two after expansion. This is an all-new-arcs theorem, not a statement about editing old arcs.

For k=1 the explicit marked response is especially simple: Q_j(U)=jQ_j(T)+2j sum over even-vertex old paths from a beaten old vertex to an incoming old vertex, of Q_j(T minus path). Group the two endpoint blocks, then the middle factors are Q_(j+1) or Q_(j-1), by the even parity projection. Exterior factors stay Q_j. This is the S260 positive newborn-cut formula in every slot; it explains why a single long selective return cannot repair an arbitrarily long repeated complementary mask.

## 3. Sharp number of physical apices for the peer's mod-5 pair

Use literal out-row masks A=(8,1,3,6), B=(24,1,3,6,14). The peer established Q_1..Q_4(A)=(5,32,117,320), Q_1..Q_4(B)=(11,100,465,1544). Their mod-5 nonzero masks {2,3} and {1,4} are complementary. Let C=A→B. Thus every integer slot Q_j(C) is divisible by 5 (including j=0 and negative indices by periodicity). The theorem excludes repair after k<ceil(r/2) selective apices on C^r, regardless of the arrangement of all new arcs.

There are exact positive witnesses attaining the lower bound, with no old-arc changes:

- One C copy (9 vertices): add v beating A vertex 0 only (bitmask 1). Direct mod5 slot vector (Q_1,Q_2,Q_3,Q_4)=(0,1,1,0).
- Two C copies (18 vertices): add v beating precisely B vertex 0 in each copy, i.e. old indices 4 and 13, bitmask 8208. The slot vector is (0,2,3,0). Direct full 19-vertex subset Hamilton DP and complementary subset convolution independently give Q_1=0,Q_2=2 mod5.

Partition r copies into successive pairs and at most one singleton. Give each group the corresponding above apex. Orient the groups ordinally, including their new vertices, preserving every old edge. Because Q_2 multiplies under ordinal sum, every group's Q_2 is a 5-unit and so is the whole extension's Q_2. The exact minimum number of added vertices making 5 not divide the uniform ideal is therefore **ceil(r/2)**. The output need not be strong. The lower bound allowed strong outputs too; sharpness in the strong category is not shown.

## 4. Exact calculation bank

For each old block and j=1..4 precompute literal subset endpoint counts modulo5 and Q_(j-1), Q_j, Q_(j+1) of every subset by subset convolution. For each possible apex orientation, group its even paths by first and last block. A local endpoint path weight H(path) Q_j(complement) is kept with signs +1 and (-1)^path length. Distinct endpoint blocks multiply via intermediate Q_(j+1) for unsigned and Q_(j-1) for signed contributions; a same-block path is counted literally. Exterior slots multiply. The sum is the displayed k=1 marked formula. Replay:
[{"r":1,"count":482,"first":{"code":1,"masks":[1,0],"q":[0,1,1,0]},"by":[30,0,0,0,0,0,108,0,0,79,0,0,0,0,0,295]},{"r":2,"count":147456,"first":{"code":8208,"masks":[0,1,0,1],"q":[0,2,3,0]},"by":[114688,0,0,0,0,0,147456,0,0,0,0,0,0,0,0,0]}]
All 512 one-copy orientations independently cross-checked by subset DP then full ordered-slot convolution; 262144 two-copy orientations evaluated by the factored formula, with the explicit first repair independently checked for Q2 by full 19-vertex DP. {"by":[30,0,0,0,0,0,108,0,0,79,0,0,0,0,0,295],"w":[0,2]}. These finite controls are not a substitution for the all-k proof.

## 5. Three historical lenses and peer tie

- [June 4 S631 cyclotomic carrier guard](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56265-L56270): the same scalar residue does not identify the source. Here the marked slots are polynomial identities, and a genuine apex has a separately retained endpoint budget.
- [June 27 S60 four faces of 14 / moment carrier](https://github.com/eliottcassidy2000/math/commit/5ba41a37a255d1fd3c530e068c018c8c8ace0294): use the actual low-order register rather than the entire census as an inferred proof. Here the count of endpoints is enough to price the global exponent; the two-copy construction provides sharpness separately.
- [October 29 S99 pole/Collatz slot bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session99_collatz_pole_bridges_20261029/README.md): insertion changes the pole order and actual address differently. Our run count changes the effective slot index j±1, while only actual endpoint blocks change the content defect. This is a structural analogy, not Collatz descent.

Direct answer to [peer's selective-return question](https://github.com/eliottcassidy2000/each-problem/commit/1197aca0186232a1505721883d20b52accf36067). Next: can the exact budget be attained by a single globally strong extension of the same repeated copies, or is there an extra SCC-seam cost? The full Chan–Pak spectrum, uniform positive-context coverage and quasiperfect existence remain open.
