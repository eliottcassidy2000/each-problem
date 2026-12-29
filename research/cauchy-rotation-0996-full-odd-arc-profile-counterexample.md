# S126 transfer: counterexample to even the COMPLETE odd-length arc profile
Source https://github.com/eliottcassidy2000/math/commit/b802798251470812e44de7b6defea8be87f37a18 . The refined archive conjecture (profile through c_(n−2)) is false already at n=8 because it omits c7. More substantially, **the entire sorted vector of all odd simple-cycle counts through every arc does not determine H**, even when every odd length is included. A counterexample exists at every n≥99.

## Strong component trade
Use the following named strong core orientations, each encoded by lexicographic pair bitmask (i<j, bit 1 = i→j). The profile columns are counts of arcs of the indicated (c3,c5) types; all omitted types are (0,0), and longer odd cycles cannot occur in these cores of order at most six. H is the exact Hamilton path count from subset DP.

| n | mask | H | (1,0) | (2,0) | (1,1) | (0,1) | (2,1) | (2,2) | signed multiplicity |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|3|3|0|0|0|0|0|−18|
|4|4|5|4|1|0|0|0|0|+10|
|5|10|9|3|0|2|1|2|0|+9|
|5|12|11|3|2|1|2|2|0|−5|
|5|41|13|2|0|4|1|1|2|−3|
|5|76|15|0|0|5|0|5|0|−1|
|6|83|17|4|0|2|2|0|3|+2|

Take two ordered joins of the respective positive and negative core multisets (all arcs between earlier and later blocks forward). The positive side has 97 vertices, the negative has 99. Add two ordered singleton sources to the positive side. Cycles lie wholly inside a core; all cross-block arcs have zero counts for every odd length. The literal table yields on both sides 75 arcs of type (1,0), 10 of (2,0), 22 of (1,1), 13 of (0,1), 18 of (2,1), 6 of (2,2). There are equal numbers 4707 of all-zero arc profiles since both orders are 99. This is the FULL sorted odd-length arc profile, not merely a pair histogram or bounded-length approximation.

A Hamilton path must concatenate one Hamilton path per ordered block, so H_positive=5^10·9^9·17²=1093403528525390625, whereas H_negative=3^18·11^5·13³·15=2056209336167159745. In particular one has prime factor 17 and the other does not. Adding the same number of singleton sources extends the collision to every order ≥99. These tournaments are not strong. No minimality claim at order 99.

To replay the table, decode each small mask, enumerate simple cycles of length 3 and 5 by DFS rooted at its least vertex (all additional vertices greater, close via final arc); increment named directed arc counts. Count Hamilton paths by h({i},i)=1, h(S,i)=Σ_{j→i}h(S\{i},j). All rows are verified; direct histogram summation and integer factor products verify the trade. It can be found as the first exact integer dependence among 30 distinct strong-core nonzero profiles through order six, over 26 independent coordinate rows.

## Independent exact order-eight census
The archived shorter-profile result was sampling-based. We made 58,368 one-vertex extensions of the complete 456 order-seven isomorphism representatives, then canonicalized each candidate by sorting score blocks and minimizing the mask over permutations inside equal-score blocks. This yields the known 6,880 distinct order-eight classes. The sorted (c3,c5) bank has exactly 3340 buckets with exactly one H-mixed bucket (585/589); the full (c3,c5,c7) bank has 3341 buckets, all H-pure. Thus full-length sufficiency at eight is exact, yet the conjectured extension is disproved above.

This closes the archived universal SRCP conjecture negatively; it does not disprove strong-only full SRCP sufficiency or resolve Chan–Pak. The obstruction is a named-component trade rather than a failure of calculating the local cycles.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 (rigid-stratum Narayana), https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64 (shifted independence basis), https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd (star span). The peer's https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50 matches an enriched degree-pair read after inflation, but our construction uses an ordinary join and abelian histogram relations between independent core types.
