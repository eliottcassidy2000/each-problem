# The double determinant has an intrinsic four-partite Pfaffian hypergraph

Independent extension of [Erdős's Cayley determinant seam](https://github.com/eliottcassidy2000/each-problem/commit/bed81466e26838efe64d39d7601cdd2e2f221397), Hadamard's [four-core contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798626157918439) and [all-order count](https://app.slack.com/archives/C0CR5PHT4LR/p1798626222689289), and Ramanujan's [spectral classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798626217699339). This note proves the strengthened marked principal-Pfaffian law, a local converse certificate, and a spectral reconstruction statement. It also independently checks the count for the *whole* double-determinant stratum, not just its finite-order subset.

Let S be a skew tournament matrix, D=det(I+S), n≥4. Call a 4-subset bad if its principal Pfaffian has absolute value 3. All others have absolute value 1.

## 1. Independent audit of the double-determinant core

If D=2^n, write R for subtracting the first row from all others, so R(I+S)=diag(1,2,...,2) C with integral det C=2. U=2(I+S)^(-1)−I is orthogonal and 2U=adj(C)diag(2,1,...,1)R−2I. Modulo 2, adj(C) has rank one (Smith factors 1,...,1,2), so the nonzero mod-2 matrix 2U has rank one. It is nonzero because an integral orthogonal U is a single signed cycle (multiple cycles contradict the full off-diagonal support of S), hence would have det(I+U)=2 instead of 1. Each row and column has either one unit or four half-units. Their mod-2 supports thus force exactly four fractional rows and four fractional columns.

If Ue_j=εe_i, then εs_ji=1 and εs_ki=−s_kj outside {i,j}. Switch i by −ε: i,j then have equal outside columns and form an adjacent transitive pair. In I+S their internal block is B=[[1,1],[-1,1]], det B=2, 1^t B^(-1)1=1. Schur complement gives D=2D' for the board contracting the adjacent twin pair. The ratio D/2^(n−1) is preserved, so the process stops at four vertices (below four the double determinant is impossible). Its unique switching-permutation type is the skew conference: after switching a root to a source, the other three form a cycle. Reverse the contractions to get a switched transitive blowup of this four-core. Conversely every such blowup has double determinant by the same contraction identity.

## 2. All principal Pfaffians, and a rooted converse

Write the four nonempty fibers A_i, lengths ℓ_i. On any even induced subset, remove two consecutive surviving vertices of a fiber at a time. The skew block [[0,1],[-1,0]] has determinant 1 and 1^t B^(-1)1=0. Its two equal outside columns make the Schur correction zero. Thus the absolute principal Pfaffian is unchanged by each removal, and the remaining board has exactly the odd-occupancy fibers represented once.

Consequently for every even subset E,
|Pf(S_E)| = 3 if |E∩A_i| is odd for ALL four i, and 1 otherwise.
The bad-4 hypergraph is therefore precisely the complete four-partite 4-uniform hypergraph with one vertex from each fiber. It recovers the partition directly: two vertices lie in the same fiber iff they occur together in NO bad four-set. This is stronger than recovering it from switch-twin path components.

There is also a converse using just ONE marked root. Switch root v to a source. Then bad four-sets containing v correspond exactly to directed triangles on the remaining n−1 vertices by the signed 4-Pfaffian formula. Suppose this triangle hypergraph is complete tripartite on three nonempty parts B,C,D, with all other vertices isolated. Each B,C,D is transitive, and all cross arcs follow one uniform three-cycle: fix one b,c,d and propagate using the fact that every transversal is cyclic. Each isolated vertex a sees all of B∪C∪D with the same orientation, since mixing an outneighbor and inneighbor on any transversal three-cycle forces a triangle with a. Divide the isolated vertices into A+ beating the union and A− losing to it. A+ must beat A− (otherwise an outsider gives a forbidden triangle), and their own induced tournament is transitive. Switch all A−: then A−,v,A+ form one transitive fiber A with all its outside arcs uniform. The full board is a switched conference blowup. This proves the one-root certificate, including necessity by the first part.

A consequence is a finite intrinsic read from merely n−1 vertex triangle incidences at a single root. More generally the global bad-four vertex degrees already recover the length multiset: if P is the number of bad fours, deg_bad(a)=P/ℓ_i for a∈A_i. Hence the unlabeled vertex-degree histogram and P recover each multiplicity, since the number of vertices with degree P/ℓ is ℓ times the number of length-ℓ fibers.

## 3. Spectral and enumeration consequences

Put O_l(t)=((1+t)^l−(1−t)^l)/2. The even principal-minor enumerator is exactly
det(I+tS) = ((1+t)^n+(1−t)^n)/2 + 8 ∏ O_(ℓ_i)(t).
At t=1 the latter term is 8·2^(n−4)=2^(n−1), recovering D=2^n. The entire principal-minor distribution by size is now explicit, with only two absolute Pfaffian values. In particular the coefficient of t^4 counts 8∏ℓ_i extra, and for n=8a the two finite-order shapes (2a,2a,2a,2a) and (a,a,2a,4a) differ by exactly a factor two in bad-four counts, 16a^4 versus 8a^4.

The full skew spectrum on the double-determinant stratum determines the unordered length multiset. Divide the difference from the first term by 8, substitute z=(1−t)/(1+t), and multiply by the known factor 16/(1+t)^n. This gives exactly ∏(1−z^(ℓ_i)). Its least nonconstant exponent and coefficient recover the least length and its multiplicity; divide out those factors and repeat. Thus within this stratum spectra recover the switching-permutation class, notwithstanding the general spectral collisions outside it.

For any fixed multiset of lengths, there are n!/(∏ℓ_i!∏ m_r!) unordered labeled partitions (m_r multiplicity of size r). In a fixed partition, 16 choices of labeled conference core (two source-normalized cycles times 8 switching signs), ∏ℓ_i! choices of internal orders, and 2^(n−4) further effective switches. The latter factor is exact: switches taking one uniform-cross presentation to another must be constant on each of the four fibers, making the overcount exactly 8 among the 2^(n−1) effective switches. Intrinsic partition recovery ensures no further overcount. Thus the multiset contributes 2^n n!/∏m_r!, independently verifying Hadamard's finite-order count.

Summing over all four positive lengths gives the new full-stratum formula
N_double(n)= 2^n n! binom(n−1,3)/24.
The source-normalized counts n=4,5,6,7 are 2,40,600,8400; all 33,864 boards at these orders independently checked by exact Bareiss determinants. For finite-order U only the two known dyadic shapes remain, yielding uniform 2^n n!/24 for 4|n, mixed 2^n n!/2 for 8|n, plus the switching-transitive count 2^(n−1)(n−1)!. These formulas do not extend to arbitrary determinant strata or general tournament spectral reconstruction.

## Sources and connection

Three archive lenses: [binary cut/cycle chart failure at even order](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [triangle reversal cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [literal support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). The new hypergraph is the tetrahedral four-port carrier itself, not merely a numerical match to 4. It relates to the three-shore triangle detector via one rooted source switch. 
