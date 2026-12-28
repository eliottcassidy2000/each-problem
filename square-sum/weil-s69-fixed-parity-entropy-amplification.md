# Fixed-parity entropy amplification from the sharp weak-B seed

Chronological transfer 489/5415, index 5134, Opus S69 (2026-10-31).
Source: [S69 weak-B threshold and base-49 numeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ninja_pairs_square_sum_number_system_20261031.md).
Uses the archived certified [paired and terminal operator semantics](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_recursive_square_prefix_20261031/README.md) and [threshold42 extension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session124_square_prefix_threshold42_20261031/README.md), not a new independent audit of all 196 transition certificates.

## A new consequence of retaining full parity fibers

Let a weak-B pool at n consist of A distinct valid shorter paths and B distinct valid longer paths, all sharing the same positional-parity chart on common vertices, each beginning 1,3 and ending 8 or 10 according to order parity. Any pair from their Cartesian product is a valid weak-B pair.

For m=49n+24+j with 0<=j<=48, the archived paired transitions create a pool of at least

    A' = A^(49-j) B^j,
    B' = A^(48-j) B^(j+1)

distinct paths of orders m,m+1 respectively, all again sharing one parity chart on common vertices. More precisely these counts are exact for the constructed subfamilies, not for all paths in the graph.

Reason: the shorter output uses j of its 49 offset blocks from longer input paths and the other 49-j from shorter ones; the longer output switches one additional offset block. Rather than feeding the same marked input path to every block, choose independently any path from the indicated pool for each output block. The affine map v -> 49v+(-1)^position c uses a common positional chart, so each offset owns exactly the same set of output vertices as in the certified transition, independently of the choices. All internal squares scale by49. A split head/tail has fixed head 1 and tail start 3; reversed blocks also have fixed endpoints. Hence every named connector is unchanged. The original-to-output positional parity shift of a block, including a split block, depends on the fixed template and lengths only. All members consequently have the same output chart that the paired certificate equates. Recover each original path by reading its named block atoms in original direction, including concatenating a split head and tail, and inverting the affine permutation. Thus different independent choices always produce different paths.

The terminal consumer admits the same independent choices for one cycle output, with A^(49-j)B^j realizations at order m. Its oriented traversal begins 1,3,6,19 then forward intact block 4, so each cycle is a different unoriented edge set as well: its orientation from vertex 1 toward 3 selects exactly one traversal. The paired and terminal operators both preserve the recursive marked prefix when all inputs share it.

## The sharp seed has a 4-by-3 pool

Independent DFS enumeration (one-based start 1,3, required endpoint 8 or 10, skip a branch if any unused nonendpoint vertex has fewer than two neighbors in the unused set plus current vertex; the unused endpoint needs one) gives 139 shorter paths, 136 longer paths. Common parity-chart multiplicities are (4,3),(1,2),(1,1),(2,1),(1,2),(1,1). Thus exactly 20 compatible pairs as in the archived count. The largest common pool has 4 shorter and 3 longer paths. Here are all seven explicit witnesses:

```text
1,3,13,36,28,21,15,34,2,23,26,38,11,25,24,12,37,27,22,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,40,41,8
1,3,22,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,27,37,12,13,36,28,21,15,34,2,23,26,38,11,25,24,40,41,8
1,3,22,27,37,12,13,36,28,21,15,34,2,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,40,24,25,11,38,26,23,41,8
1,3,22,27,37,12,24,25,11,38,26,23,13,36,28,21,15,34,2,14,35,29,20,5,4,32,17,19,30,6,10,39,42,7,18,31,33,16,9,40,41,8
1,3,22,14,35,29,20,5,4,32,17,19,30,6,43,21,15,34,2,23,26,38,11,25,24,40,41,8,28,36,13,12,37,27,9,16,33,31,18,7,42,39,10
1,3,22,27,37,12,13,36,28,8,41,23,26,38,43,6,30,19,17,32,4,21,15,34,2,14,35,29,20,5,11,25,24,40,9,16,33,31,18,7,42,39,10
1,3,22,27,37,12,24,25,11,5,20,29,35,14,2,34,15,21,4,32,17,19,30,6,43,38,26,23,13,36,28,8,41,40,9,16,33,31,18,7,42,39,10
```

Each row can be checked independently for exact coverage, square sums, ends and common parity; the odd-position mask using zero-based bit(v-1) on vertices 1..42 is 3389445068555. The DFS visited 26099 and 48182 nodes respectively. The explicit pool suffices for the theorem even without believing the census.

## Closed product law over radix descendants

Put Q=49^k and b_k=(85Q-1)/2. Then for every integer 0<=J<Q the order n=b_k+J is a depth-k descendant of 42 (digits in 24..72), and the constructed pool sizes are exactly

    A(n) = 4^(Q-J) 3^J,
    B(n) = 4^(Q-J-1) 3^(J+1).

Proof by induction: at k=0 the 4-by-3 pool is the seed. Under the digit 24+j, Q becomes 49Q, b becomes 49b+24, and J becomes 49J+j; substitution in the product law gives the displayed formula. These intervals are precisely the descendants of root 42, not all orders.

Consequences:

- At every n in [b_k,b_k+Q-1], there are at least 3^Q Hamiltonian paths at each of n,n+1 with one shared compatible parity chart. At k>=1 the terminal consumer gives at least 4^(Q-J)3^J distinct Hamiltonian cycles at n with the explicit unchanged prefix P_k of length 4k+2.
- The intervals have length Q and largest order <43.5Q. Thus these are exponentially many cycles along arbitrarily large intervals, with log(count)/n >= log(3)/43.5, while retaining a logarithmically growing prescribed prefix.
- At the leftmost digit ray the shorter pool is exactly 4^Q; at the rightmost ray the longer pool is exactly 3^Q. Their constructed ratio B/A is always 3/4. This is a literal path multiplicity duality, not a claim of a universal 3/4 ratio of total counts or a proof of Chan–Pak.

## Cross-links

- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): products only follow after actual block ports are fixed.
- [Fragmented-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the root/digit address and the multiplicity inside it are distinct.
- [Named flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): the common parity mask is a genuine register, not a scalar path count.
- [Peer two-thirds transitivity deletion law](https://github.com/eliottcassidy2000/each-problem/commit/178236c5a178ecf80b47875ff8608d1f5c27b064): both results preserve a named compatibility register rather than comparing global counts.
