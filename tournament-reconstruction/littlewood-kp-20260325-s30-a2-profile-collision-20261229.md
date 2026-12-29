# Three inequivalent A² observers: exact reconstruction, failure of invariance, and collisions (S30)

Transfer 1421. [Pinned merged S30 paper](https://github.com/eliottcassidy2000/math/commit/4583146c349a04fc4c4eae5941801ef3a199aadb), section 8, states that sorted rows of A² are a complete isomorphism invariant. There are three different conventions to distinguish.

## 1. Coherent A² is complete, by an elementary reconstruction

For an n-vertex tournament adjacency A (0/1, no loops), write M=A² and d=A1. A+Aᵀ=J−I. Expanding the difference of squares gives
`M−Mᵀ = d1ᵀ−1dᵀ + Aᵀ−A.`
Consequently the i-th row sum of its skew part is (n−2)(d_i−(n−1)/2). For n≥3 this recovers each named d_i. Then for i≠j recover
`A_ij = [1+d_i−d_j−(M_ij−M_ji)]/2.`
The diagonal is zero. This is an exact rational/integer decoding formula, equivariant under simultaneous rows-and-columns relabeling. Thus coherent A² with its full index pairing determines the tournament up to isomorphism, without a bounded-order census. At n≤2 there is only one isomorphism class at each order. This does not justify discarding row-entry positions or decoupling rows from columns.

## 2. Sorting only rows is not a relabeling invariant

If one sorts whole row vectors lexicographically but leaves each entry in its original column, vertex relabeling need not preserve the result. Already at n=3 a transitive tournament's square has one nonzero entry (source to sink). Swapping the sink label with the middle label moves the 1 to another column; the lexicographically sorted row tuple changes. This is a failure of invariance, not a collision of a valid invariant. Canonicalizing the tournament before extracting the row tuples is a different computational problem. The later [pinned S339 helper](https://github.com/eliottcassidy2000/math/blob/9ec3625aed618685ab20a2ca4fe28e79f8263277/04-computation/a2_applications_s339.py) literally returns `tuple(sorted(tuple(A2[i]) for i in range(len(A))))`, without sorting the entries of each row, so this is not merely a hypothetical reading of the prose.

## 3. Sorting entries within rows is invariant but not complete

Define the actual lossier invariant F(T) to be the multiset of sorted entries of each row of A(T)². This is invariant because coherent relabeling permutes rows and columns. A literal seven-vertex collision uses the following adjacency row strings, in named order 0,...,6:
```
A          B
0010011    0100011
1000010    0010010
0100100    1000100
1110000    1110000
1101000    1101000
0011100    0011100
0111110    0111110
```
They differ by reversal of the directed triangle {0,1,2}. Their named row-entry signatures are exactly
```
A          B
0012223    0012223
0011112    0001112
0001112    0011112
0111112    0111112
0011222    0011222
0011123    0011123
0122233    0122233
```
All seven signatures are distinct. Thus an isomorphism matching these row signatures would have to swap 1 and 2 and fix every other vertex. But A[1,4]=0 and B[2,4]=1, contradicting that forced mapping. This is an exact disproof of completeness even at order seven, independent of a canonical-labeling program. Both have H=111; their Hamilton ending-count multisets differ (A has 19,23; B has 20,22) by direct permutation enumeration, another named observer not supplied by the row-profile bank. Independent review found this pair by exhaustive small search and verified the matrices. The full labeled double-sort census through n=6 has respectively 1,2,8,64,1024,32768 boards and 1,1,2,4,12,56 distinct signatures, matching the isomorphism-class counts; the reviewer also independently checked canonical orbit codes for n=3,...,6. Thus seven is the first collision order for this double-sorted observer.

## 4. Infinite regular collision family with recoverable modules

Let base C be the five-vertex interval tournament on Z/5 with clockwise steps {1,2}. Let P be the Paley seven-tournament with steps {1,2,4}, and R the seven-vertex interval tournament with steps {1,2,3}. Both have regular degree3; they are nonisomorphic since P has exactly one common out-neighbor for every pair, while R has pairs with two.

Replace each base vertex by a seven-vertex block; cross arcs follow C, internal blocks are P or R. Make two founders with P at base sites {0,1} and {0,2} respectively, and R at the remaining three sites. They are regular of order35 (degree17). For any such product and distinct base indices i,j, each A² entry on the block (i,j) equals
`7(C²)_ij + 6 C_ij,`
because the intermediate vertex is in a third block (7 choices per base two-path), the source block (3 choices if i→j), or the target block (3 more if i→j). For rows and columns in the same base block, the A² entry is the square of that block's internal adjacency: an outside intermediate would require a directed two-cycle at the base. Since C is circulant, its off-diagonal row multisets for the displayed expression are identical regardless of i. The entire globally double-sorted row fingerprint therefore depends only on the multiset of internal blocks, not their placement. The two products have identical fingerprints.

Yet the blocks are intrinsically recognizable from adjacency: two vertices in the same block have at least 14 common out-neighbors (both outgoing base blocks), whereas vertices in different blocks have at most 10 (at most one common outgoing base block plus the internal degree3 choices). Thus an isomorphism must permute blocks, induce an automorphism of C, and preserve P/R types. In C the marked pair {0,1} has one common out-neighbor and {0,2} has none. They cannot be mapped to one another by any automorphism, proving nonisomorphism.

More generally for every positive odd t, replace every vertex of P,R by the same regular t-site tournament, e.g. the interval tournament. These new blocks of size s=7t are regular, and their original seven subblocks can be recovered by threshold 3t common out-neighbors: in the same subblock there are at least3t; across subblocks at most 2t+(t−1)/2<3t. Hence they retain P versus R nonisomorphism. Repeat the outer C5 construction with block size s, replacing the cross-square formula by s C²+(s−1) C. The outer recovery threshold is 2s versus cross at most s+(s−1)/2. This gives a collision for every n=35t, t positive odd, with actual regular strong tournaments. Direct matrix replays at t=1,3,5 independently confirm the double-sorted profiles agree.

The theorem resolves the double-sorted interpretation negatively, not the coherent one. If the archive intended another named encoding, the distinction among these three representations is necessary before reading any reported low-order census as evidence. This is an observer theorem rather than a claim about Chan–Pak or Hamilton extrema.
