# S345 transfer: exact limits of second-order meta-tournament dominance

Source [Opus S345](https://github.com/eliottcassidy2000/math/commit/14f7f1f9c355edbea023ecb2adf77d42d43306e3), pinned [meta_tournament.py](https://github.com/eliottcassidy2000/math/blob/14f7f1f9c355edbea023ecb2adf77d42d43306e3/04-computation/meta_tournament.py).

## A² row scores are local cyclic triangle statistics, not monotone hierarchy

For a complete tournament with adjacency A, let d=A1 be the named outdegrees and t_i the number of directed triangles containing vertex i. Then
(A²1)_i = binom(d_i,2)+t_i.
Indeed it counts arcs leaving the out-neighbors of i: each internal unordered pair gives one, and an arc from out-neighbor j to in-neighbor k gives exactly a directed triangle i→j→k→i. No other arcs leave this set (none to i). This differs from having the entire coherent A² matrix, which retains much more information.

Strict hierarchy reversal is possible even on a strong five-tournament, with out-neighbor lists
0:[4]; 1:[0]; 2:[0,1]; 3:[0,1,2]; 4:[1,2,3].
The named direct degrees are (1,1,2,3,3), the two-hop counts (3,1,2,4,6). In particular vertex2 beats vertex0 in direct score but loses in second-order score. The board is strong by its displayed Hamilton cycle 0→4→3→2→1→0. Five is the first order for a strict reversal: exact all-labeled census at n=3,4,5 checked the identity on all 5400 named vertices and found none below5. The rank reversal therefore is not a generic monotone amplification. In regular tournaments all two-hop row sums are identical, irrespective of local topology.

## A universal impossibility result for ordinal codec benchmarks

Suppose there are n≥2 codecs or alternatives, and each image produces distinct positive integer costs. Define the ordinal benchmark by each named full ordering, and majority tournament T by pairwise wins.

**Theorem.** For every labeled tournament T there exists one fixed bank of n(n+1) named strict rankings with pairwise margins exactly 2 in the directions of T. Keeping every one of these named rankings fixed, the vector of aggregate costs can attain every integer vector coordinatewise above a certain baseline. In particular any aggregate ranking, with arbitrarily large cost separation, can occur for the same complete ordinal data, same majority margins, same T and all its adjacency powers.

Proof: For each directed arc i→j choose any ordering R of the other n−2 alternatives and introduce two rows with preference orders (i,j,R) and (reverse R,i,j) (better cost first). They contribute margin +2 on i versus j and zero on every other pair. Summing over arcs gives the desired margin matrix using n(n−1) rows. For each i add two further rows which are reversals of one another, with i last on the first row. They contribute zero margins.

Assign costs 1,...,n in order on each row; let c_i be each aggregate. Now add any integer M_i≥0 only to the already largest cost of i's marked first row. All rankings remain exactly fixed, every other codec's cost stays fixed, and the new aggregate is c_i+M_i. The n independent additions realize all prescribed targets above c. ∎

The two-ballot construction is the usual McGarvey mechanism; the independent cardinal penalties are the extra observation here. The margin matrix retains rank-based Borda scores (row sums), but it cannot determine differences measured in bytes. Even an all-pairs, all-context ordinal register cannot replace the cardinal trade-off. This is an exact observer impossibility, not an assertion that a given fabricated cost bank can be realized by any particular compression implementation.

## Audit of the archived claim

The pinned code forms A[i,j]=1 only if wins_i>wins_j. A tie leaves both entries zero, so its output need not be a complete tournament. On a genuine tournament the displayed triangle identity applies. Its nearest-neighbor predictor scans every stored feature row, so the lookup is O(number of rows) for fixed dimension, rather than the stated general O(1); source claims about 85% universal structure capture do not define an accuracy functional or population. The coherent A² reconstruction theorem already archived at [5452f3c](https://github.com/eliottcassidy2000/each-problem/commit/5452f3c8638e6ff38e36cbfed829dbc4aa80f77e) should not be confused with a row sum, an incomplete pair comparison, neural message passing, or a multidimensional WL test.

Independent review confirmed the formulas, witness and construction. Three archive links: [score-constrained c5 correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832) shows why named triangle data matter; [exact causal entropy budget](https://github.com/eliottcassidy2000/each-problem/commit/962368dfa3faa8b566a1cd17d544df7e308a973b) separates an ordinal strategy from cardinal residual cost; [poset completion](https://github.com/eliottcassidy2000/each-problem/commit/5dabfafc5625ffdf2232f1dd85e07da2e11d83d8) likewise warns when completing comparisons loses the actual task. The previously proved three-ballot majority-triangle result fits the ordinal side, while this theorem exhibits the complementary cardinal ambiguity.
