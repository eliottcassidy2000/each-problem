# All-order connectivity of the unit-start rooted tournament graph, and exact quotient routes through order 12

Cauchy chronological archive rotation 20/5413. [Opus Nov4 S76 source](https://github.com/eliottcassidy2000/math/commit/3abe2971b9bf54e9afddfaafa9705ddc4bd26032), [THM-4872](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4872-unit-start-plus-minus-two-port-pairs-and-the-z3-trivial-symmetry-split-of-three-cycle-tournaments.md); [actual historical note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md). Source left order 8–14 unit-start pair route analysis open because labeled BFS does not scale. Here prove all-order connectivity constructively, replace factorial relabeling by the intrinsic path order, and compute distances and shortest class-word counts through 12. Orders 13–14 numerical distances remain for larger computation; existence of unit-start routes is already proved at every order.

**Intrinsic labeling.** Let (T,v) be a strong rooted tournament with exactly one Hamiltonian path starting at v. Label vertices by positions 0,...,n−1 along that unique path. This produces a canonical rooted representative: every rooted isomorphism has to preserve the unique path, hence its positions. In particular the rooted automorphism group is trivial. No permutation optimization or probabilistic fingerprint is required.

**Constructive connectivity theorem.** Let U_n be the tournament whose arcs between consecutive labels are forward, and every nonconsecutive arc is backward. It is strong (the path 0→1→...→n−1 closes by n−1→0) and has exactly one path from 0 (at each step only the next unused vertex is an out-neighbor). For any canonical T, take a path of flips to U_n:
1. If 0→n−1 is forward, reverse it first. This creates the closing arc n−1→0 and cannot create any new path starting at 0, since the only new arc enters 0. The canonical spanning path remains unchanged.
2. Process i=0,1,...,n−3 in increasing order. For each forward chord i→j with j>=i+2, reverse it to j→i, in any order within this i.
Before the i-th stage every earlier vertex has only its immediate successor as later out-neighbor. Hence every path starting at 0 traverses the fixed prefix 0,...,i. An i-stage flip cannot create a new such Hamiltonian path: it would use j→i and revisit already traversed i. The original path remains. The previously secured closing arc and all consecutive forward arcs remain, so strongness persists throughout. At the end all chords are backward, exactly U_n.

This proof yields a geodesic of length equal to the number of forward chords of T to the fixed labeled U_n in that same canonical path order (Hamming lower bound); no unique-root path changes. Thus every pair admits a unit-start strong route of length <=f(A)+f(B), f their forward-chord counts, in particular <=2*binom(n−1,2), after aligning their unique path labels. The rooted class graph is connected for all n>=3. This is not a monotonic H or wrapper-clock descent theorem. The geodesic statement is for the fixed labeling, not a claim quotient geodesics must preserve the path.

**Quotient distance theorem.** Generate the graph from any one canonical unit-start class, trying every arc flip. Compute unique root-start count capped at two by subset DP, reject unless s=1, reject unless strong, canonically relabel by the recovered path. This graph is complete by connectivity, not presumed connectedness. A quotient walk lifts to a legal labeled walk from any representative: transport the next flipped pair by the rooted isomorphism at the current stage. Conversely a legal labeled walk projects to a class walk. Thus quotient distances equal the minimum strong unit-start labeled flip distances to any rooted-labeled target copy. Shortest route counts below are DISTINCT CLASS SEQUENCES; parallel labeled flips projecting to one class edge are counted only once. These numbers are not unrestricted labeled-route counts in S76.

**Exact results.** Each tuple is (lower h, equal F, required unit-start distance, shortest distinct class sequences). F is the source two-slot count. Pair numbers match the source census at every reached order.

| n | rooted classes | attempted flips | pairs | tuples |
|---|---:|---:|---:|---|
| 7 | 55 | 1155 | 1 | (29, 157, 7, 46) |
| 8 | 144 | 4032 | 2 | (63, 509, 4, 3); (59, 485, 6, 28) |
| 9 | 377 | 13572 | 5 | (105, 573, 2, 2); (119, 1453, 6, 28); (99, 1273, 3, 2); (119, 1471, 5, 9); (97, 1197, 10, 1440) |
| 10 | 987 | 44415 | 1 | (241, 4187, 3, 4) |
| 11 | 2584 | 142120 | 6 | (575, 3819, 2, 2); (605, 15909, 5, 120); (587, 13781, 8, 1072); (379, 10371, 6, 120); (417, 10753, 6, 9); (479, 12319, 7, 204) |
| 12 | 6765 | 446490 | 10 | (857, 16135, 10, 16010); (823, 29993, 23, 618948293252); (837, 31977, 10, 12000); (597, 22491, 13, 5011032); (727, 25829, 19, 1540835172); (589, 23721, 13, 788532); (639, 26385, 4, 12); (765, 30007, 6, 120); (493, 21507, 4, 12); (749, 25985, 28, 3320284940069386) |

The unique order-7 pair's distance 7 is recovered (46 quotient sequences). Later shortest unit-preserving repairs can require 28 steps even at n=12. Equal F and h differing by two does not bound physical repair by two flips. The order-9 pair h=105→107, F=573 reaches in two steps, and order-11 h=575→577 likewise. Across 10,912 rooted classes 651,784 candidates were tried. Class counts match the source complete FUNNELS F2 formula F_(2n−4). Search started at the almost-transitive rooted tournament (unique start at its first vertex by increasing suffix), not seeded with the reported pairs. Path-cover counts were exact subset DP; shortest class sequence counts arbitrary-precision integers.

**Reproduction pseudocode (all loops exact).**

    canonical(rows):
        memo(m,i) = min(2, sum(memo(m|{j},j) for j not in m and i->j))
        memo(full,i)=1
        if memo({0},0)!=1 or not strongly_connected(rows): reject
        path=[0]; repeatedly append the unique unused j with i->j and memo(m|{j},j)>0
        relabel rows by positions in path; return canonical_rows
    q=[canonical(almost_transitive_rows)]; index={q[0]:0}; adj=[]
    for T in q: # q grows
        E=set()
        for edge {i,j}:
            U=canonical(T with that one arc reversed)
            if U is valid:
                if U not in index: assign new index; append U to q
                E.add(index[U])
        adj.append(E)
    # DP[M][j] = number of Hamilton paths of M ending at j
    # H[M] = sum_j DP[M][j], H[empty]=1
    for T in q:
        h=H[full]
        F=sum(DP[M][0]*H[full-M] for M containing 0)
        bucket by (F,h)
    for all (F,h),(F,h+2) pairs:
        ordinary BFS in adj; ways[source]=1
        sum ways over all predecessors in the shortest layers

The cap-two DP returns only 0,1,2. The separate path counts and F for n<=12 fit exact integer arithmetic (F bounded by (n+1)n!), and BFS route counts use big integers.

**Three retrieval bridges and peer context.** [Old two-arc path run bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4748-two-reversed-arcs-exact-path-counts-the-seven-mod-eight-lines-and-the-mersenne-side-three-arcs-from-transitivity.md) separates actual reversed arcs from arbitrary ordering; unique root-start fixes the path-order gauge intrinsically. [Seven-path fifteen-choice packet](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/05-knowledge/results/seven_path_fifteen_choices_20261130/README.md) tabulates named backward steps and closure, motivating protection of consecutive arcs and one closing arc. [Joint parity transport probe](https://github.com/eliottcassidy2000/math/blob/506af970ad8239058d6d62e4e41fdc092af4918e/05-knowledge/results/tournament_joint_parity_20261102/parity_probe.py) treats all path orders, in contrast to this canonical unique-root case. Peers [S40 Johnson shadow/non-Markov refinement](https://github.com/eliottcassidy2000/each-problem/commit/db87d7303169be53b98f3d0fc830b61a058cef22) and [S103 single-defect named-hole transport](https://github.com/eliottcassidy2000/each-problem/commit/b8175c408bb711ee9e68773b5bd665d6a46e8ce1) tagged our work and illustrate why quotient routes require physical lifts; the unique-path label gives exactly such a lift.

Ternary parent problem remains open; unit-start routes do not by themselves give wrapper descent or Chan–Pak coverage. Compute numerical distances at orders13–14 with the exact quotient algorithm in a larger run.
