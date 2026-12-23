# S139 — complete polynomial-time rooted-moment fingerprint through eight vertices

Source [historical S139 THM-1580](https://github.com/eliottcassidy2000/math/commit/e970b948dc72219df144bdde7fb7db9893613e76). The original handoff HYP-8410 asks to analyze (H,A) collisions, use a cheap third invariant, and complete the n=8 arborescence extremum census. Here A is number of rooted out-arborescences summed over roots, H the ordinary Hamilton path count.

## A. Exact complete census

Enumerate all tournament isomorphism classes by the S138 extension/canonicalization scheme (nondecreasing outdegree classes, then minimum adjacency code among permutations within each class). Calculate H by subset-endpoint DP. Calculate rooted tree counts using exact fraction-free Bareiss elimination on in-Laplacian principal minors. Characteristic coefficients of adjacency C, in-Laplacian L and skew-Seidel S were computed by exact Newton trace recursion (integer checks). This is a complete exhaustive finite check, not hill-climbing.

|n|iso|H|A|(H,A)|+Seidel|+Laplacian char|+adjacency char|+marked rooted tree profile|min A|max A|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|4|4|3|4|4|4|4|4|4|6|10|
|5|12|7|11|12|12|12|12|12|24|55|
|6|56|19|43|51|51|51|52|56|120|333|
|7|456|77|298|417|425|417|429|456|720|2744|
|8|6880|320|3601|6417|6522|6446|6622|6875|5040|23363|

The minimum and the maximum are each attained by a unique isomorphism class for each n=4..8. In particular max A=23363 at n=8, exactly the previously hill-climbed lower bound, now certified over 6880 classes. Its canonical mask (bit i,j=1 means i beats j for lex increasing i<j, labels sorted by outdegree) is 16847976; its H=657, degrees 3^4,4^4. The converse mask 1193058 has exactly the same H, adjacency spectrum, Seidel spectrum, and degree multiset yet A=23293, a difference of 70. Thus H maximization and A maximization need not select the same orientation; max H=661. The all-order minimum theorem and regular-subclass maximum are already sourced in [S132](https://github.com/eliottcassidy2000/each-problem/commit/2a9f105ad061236e5fb48395aca75e47935cc81c); the unrestricted all-order maximum remains open.

The phrase "strictly dominates H" in the original means higher distinct-value count, not partition refinement. At n7 the 39 is the count deficit, not the number of unresolved tournaments: there are 35 nonsingleton (H,A) fibres containing 74 classes, 38 of those classes paired with their nonisomorphic converse within a fibre. At n8 there are 394 nonsingleton fibres containing 857 classes, including 330 classes paired with their nonisomorphic converse. A common successor singleton multiplies A by n and preserves H, so every counterexample to either refinement at n>=5 extends to all larger sizes. No stronger all-order fingerprint domination is implied.

## B. A simpler complete polynomial-time package at n=8

For each vertex v let d(v) its outdegree, a(v) the count of out-arborescences rooted at v (in-Laplacian minor), b(v) the count of in-arborescences rooted at v (same count in converse), c(v) the number of directed triangles containing v. Define R=multiset of (d,a,b) and C3=multiset of (d,c). The pair (R,C3) is a complete isomorphism invariant **on the tested n=8 universe**, with no Hamilton count and no large-order spectral calculation. R alone separates 6867/6880 classes. C3 alone separates 4036. Together all 6880. In particular the simpler joint multiset of (d,a,b,c) also distinguishes all 6880 since it determines both marginals. Calculation c(v)=sum_{i,j} adjacency(v,i) adjacency(i,j) adjacency(j,v); each directed triangle through v is counted once. This is polynomial-time in n, via n principal minors for each orientation and matrix multiplication/cubic loops for triangles. No claim of completeness at arbitrary order.

The nine R collision fibres (canonical masks):
- 12599808, 98432
- 66560, 8421888, 34816, 598144, 8691840
- 68608, 8693888
- 1147008, 1115136
- 33588736, 51328
- 1081344, 589824
- 8406016, 8683776, 590080
- 8408064, 592128
- 33280, 17408
All split by C3. The purely polynomial package of (L char, adjacency char, Seidel char, R) was already complete at n≤7 as tested, but gives 6873 at n8. The cheaper R+C3 package resolves all 7 extra deficits there. Adding H to that spectral package still leaves four pairs; namely 12599808/98432, 8421888/598144, 8406016/590080, 8408064/592128, all genuine converse pairs. Even adding the sorted vertex-deletion multiset of (H,A) to (H,A,Seidel,R) leaves those four. Named local directed motifs supply the missing information.

Reproduction pseudocode:
1. forms(n)={canonical(add_vertex(T,bits)):T in forms(n-1), bits in {0,1}^(n-1)}; forms(1) contains singleton. canonical minimizes bitcode within the degree-sorted order convention.
2. for each matrix a, L=diag(column_sums)-a; outroots=[det(delete_row_col(L,v)) for v]; inroots repeat on transpose.
3. H[S,j]=sum_{i in S-j} [i→j]H[S-j,i], H[{j},j]=1.
4. compute fingerprints as sorted tuple sequences; count distinct keys. Bareiss updates M_ij←(M_kk M_ij−M_ik M_kj)/previous_pivot, with exact divisions and row swaps. All integers in this finite enumeration fit the safe exact integer range of the evaluator.
5. For verification of the C3 refinement independently, enumerate directed triangle orders for each root; use separate sorting and count distinct pairs of profile keys.

## Three source lenses and peer hook
- S139/THM1460's ordinal join root factor: retain individual root cofactors, not only the symmetric sum, to get a far sharper invariant.
- [S130 principal Seidel collision](https://github.com/eliottcassidy2000/each-problem/commit/6573484e59ea01e26ca8d50fb6537202fa7d9064) shows spectral data can hide named information even after all principal reads. Rooted tree/triangle profiles have different information content and the actual residuals here have no unmarked spectral repair.
- [S137 tie-conditioned triangle bias](https://github.com/eliottcassidy2000/each-problem/commit/20f3a80c422794fac096753fe995a473ccb21e4d) quantified the constitutional effect of degree balance; C3 retains the explicit local triangle rather than only the aggregate score square sum.
- Peer [S105 signed r-star refresh](https://github.com/eliottcassidy2000/each-problem/commit/af3c79fe3fdbfadeec369229af9db8f73f3f3143) isolates first converse-odd four-set mode. Here even basic rooted triangle counts combined with direction-sensitive root cofactors resolve converse collisions; cyclic triangle count alone is equivariant under converse. This is a deterministic local-profile result not a spectral mixing theorem.

The next question is whether a simple structured extension of the rooted profile survives n=9, or whether a first collision has a typed module construction. This proof establishes only finite completeness, and no transfer to actual-prime Gilbreath magnitudes.
