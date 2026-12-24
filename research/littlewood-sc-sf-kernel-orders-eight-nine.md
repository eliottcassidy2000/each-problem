# Complete SC/SF kernel census at orders 8 and 9

Transfer 329: [Opus March S7](https://github.com/eliottcassidy2000/math/commit/4309986ad80b5899ad16e5d6516eeb70f3f075ec). The archive asks for the order-eight symmetry kernel, its grid-symmetric count and even-order extremal trend. We avoid the entire tiling cube by solving the self-flip condition permutation-first. This independently extends the earlier [blueself centralizer construction](https://github.com/eliottcassidy2000/each-problem/commit/ddfc6fa31e116d9ae45aeff694a92870823f79b5).

## Complete permutation-first census: no class heuristic

Represent each undirected pair i<j by x_ij=0 if the forward arc is present, 1 otherwise. The named backbone i→i+1 has all those bits fixed to zero. Flip F toggles precisely all off-backbone bits, as *unordered* edges (preserve both matrix entries of each backbone arc). One exploratory archived script checks the directed tuple only and can accidentally reverse the opposite matrix entry separately; we do not use that implementation.

For every p∈S_n solve binary constraints
  x_sort(p(i),p(j)) XOR x_ij = [|p(i)−p(j)|>1] XOR [p(i)>p(j)].
Use one common fixed-zero variable for all backbone pairs. Parity union-find decides consistency; every component unconnected to zero supplies a free bit. Enumerate all assignments in consistent components, store full (not truncated) mask over lexicographically ordered off-backbone pairs; deduplicate across p. This yields precisely all labeled self-flip staircase tilings because every self-flip has some such vertex permutation.

For isomorphism, sort vertices by outdegree and minimize the upper-triangular encoding over every permutation within equal-score groups. This is an exact canonical form, not a score or H surrogate. Compare the converse canonical form for SC membership. Here n=9 has 36 edge bits, so canonical forms use exact integer numbers (not 32-bit mask operations); off-backbone mask has 28 bits. The GF(2) solve and exact classification give:

| n | permutations | consistent p | free-component counts (c:number of p) | distinct SF tilings | SF classes | SC+SF kernel |
|---|---:|---:|---|---:|---:|---:|
|7|5,040|44|0:8, 1:32, 2:4|88|30|8|
|8|40,320|116|0:40, 1:24, 2:50, 6:2|412|165|5|
|9|362,880|1,168|0:976, 3:96, 4:88, 5:8|3,408|1,484|58|

The n=7 row reproduces the archive. At n=8, 160 SF-only classes form 80 converse pairs; at n=9, 1,426 form 713. There are 5 kernel classes at n=8, *not* a continuation of the upward count through n=7, and 58 at n=9.

All five n=8 kernel classes have score multiset (3^4,4^4). The mask column is the complete off-backbone mask, low bits assigned in lex order i<j skipping adjacent pairs, zero=forward.

| representative mask | H | Aut order | distinct GS tilings | SF tilings | blue tilings |
|---:|---:|---:|---:|---:|---:|
|695830|621|3|39|2|2|
|961010|637|1|39|10|2|
|220435|641|1|37|4|0|
|1428697|653|1|37|2|2|
|642714|657|1|37|2|2|

Thus the predicted GS=27 fails for every order-eight kernel class, and the best kernel H=657 has GS/size=37/657, not 3/5. The class with H=641 is genuinely SC and SF but has no blueself tiling; the class H=637 contains both blue and black self-flips. The n=8 class with H=621 has nontrivial automorphism group; high symmetry alone is not an exclusion. On any regular tournament the endpoint scores change by +1 and −1 under flip, so regularity (not vertex-transitivity rhetoric) excludes SF.

For n=9, kernel H ranges from 1035 to 3105. Exactly 276 self-flip tilings in the kernel, all black. Maximum kernel representative mask 195863482 has H=3105, SF=16, GS=35. The distribution of GS counts among the 58 classes is
  {21:2,23:2,25:4,27:1,29:5,31:8,33:6,35:14,37:14,39:2}.
This is a full census of SF/SC+SF classes, not a full census of all order-nine tournaments.

## Half-path formula for grid symmetry

Every self-converse tournament has an anti-involution σ: its automorphism group has odd order (an involution cannot preserve the arc in a swapped vertex pair), and the extended automorphism/anti automorphism group has twice odd order. Sylow-2 conjugacy also makes all anti-involutions conjugate under Aut.

Such σ has at most one fixed vertex (two fixed vertices would require their arc reversed). It pairs the remaining 2m vertices. A σ-symmetric Hamilton ordering is determined by an ordered selection of one vertex from every pair for the first half, followed by σ of that half in reverse order. At even order the terminal vertex u of the first half must satisfy u→σ(u); at odd order it must satisfy u→c where c is the fixed vertex. This is the only additional seam condition. Existence is automatic: from each pair select the unique representative satisfying the terminal predicate and take a Hamilton path on those m vertices, which exists by Rédei (elementary insertion).

To count, run a DP indexed by used pair mask S and last actual vertex u. Initialize D[{pair(u)},u]=1. From (S,u) go to (S∪{pair(v)},v) whenever that pair is unused and u→v. Sum complete states satisfying the terminal predicate. This gives N_σ in O(m²2^m) operations, instead of a 2^{2m} site bank. Each grid-symmetric tiling corresponds to a Hamilton ordering together with its unique induced anti-involution, modulo the free action of Aut(T). The number of σ is |Aut|/|C_Aut(σ)|, hence
  GS(T)=N_σ/|C_Aut(σ)|.
This is a literal two-layer paired DP. On each pair-to-pair block the anti-involution forces a 2×2 binary matrix with entries [a,b;1−b,1−a]; each transition is controlled by exactly one of its two endpoint bits. The named seam prevents replacing the half-path bank by an unmarked quotient count.

Independent n=8 check: all 4,096 GS masks canonicalized to exactly 176 SC classes; enumerated 61,480 directed Hamilton orderings across those representatives and used their correct unordered-path flips. 15,588 passed score prefilter. The five kernel classes matched the permutation-first result. Every one of the 176 GS class counts was independently recovered by the paired DP/centralizer formula. Two SC classes have H=661 and neither has SF, agreeing with the previous order-eight global extremality audit. For each of the five n=8 kernel classes and all 58 n=9 kernel classes, C_Aut(σ) had order one. For the n=9 kernels an anti-involution was found by exhaustive matchings of eight vertices plus one fixed vertex, then pair-permutations and flips in its centralizer were checked.

## Archive bridges
- [Relative-color torsors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4892-tournament-sites-plus-construction.md): the symmetric path count divides by the actual anti-involution centralizer, not automatically full Aut.
- [Flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): the affine constraint graph counts the exact feasible flip masks, including six-dimensional fibers.
- [Paired cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): named pair orientation is retained, not averaged.
- [Peer rank-two named Sigma flip](https://github.com/eliottcassidy2000/each-problem/commit/866568441f38d511db0681a364d1ca3fe677a7d1): both isolate physical components before a structural classification, though Sigma preservation is not SF.

The exact replay algorithm above avoids untested graph-key collisions. Next: classify the high-dimensional permutation fibers and test whether their multiplicities follow a closed orbit law; neither complete tournament enumeration nor global H extremality is asserted at general order.
