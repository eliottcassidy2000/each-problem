# Transfer 2283: nondegenerate relation coverage has sharp *linear* energy and near-Sidon doubling

Source [codex June19 S26 HYP-2639/T887](https://github.com/eliottcassidy2000/math/commit/6298517c7bfb5102ee717682b0b7ac0c53ed2564), actual [scout](https://github.com/eliottcassidy2000/math/blob/6298517c7bfb5102ee717682b0b7ac0c53ed2564/04-computation/lrc14_relation_covered_gap_scout_codex_s26.py), [output](https://github.com/eliottcassidy2000/math/blob/6298517c7bfb5102ee717682b0b7ac0c53ed2564/05-knowledge/results/lrc14_relation_covered_gap_scout_codex_s26.out), [hypothesis](https://github.com/eliottcassidy2000/math/blob/6298517c7bfb5102ee717682b0b7ac0c53ed2564/05-knowledge/hypotheses/HYP-2639-lrc14-relation-covered-gap-structure.md) and [reflection](https://github.com/eliottcassidy2000/math/blob/6298517c7bfb5102ee717682b0b7ac0c53ed2564/07-reflections/lrc14-relation-covered-gap-structure-codex-s26.md). Source guardrails read. Its main insight that scalar energy loses marked position is correct. We find a literal coverage bug in its scout, repair the mathematical predicate, then give sharp all-order energy and doubling bounds even under genuine coverage, plus a strict visible-fold family.

## 1. The anchor loop is not a relation

In the actual S26 scout, visible_folds enumerates all combinations(row,2) and tests membership of a+b, not excluding a=0. Consequently, in every row containing 0, (0,b,b) is included for EVERY positive b. relation_covered unions all entries of all such triples, so the asserted nonzero coverage test is vacuous for anchored rows. This does not affect the unanchored AP13 and shifted AP13 calibration, and the high-doubling counterexample remains true on at least one actual KPS row.

Define genuine coverage of a finite A={0}∪S of k=N+1 distinct nonnegative integers as: every x∈S occurs in an equality of two distinct unordered pairs (with replacement) a+b=c+d. This allows three-term midpoint relations, nondegenerate folds (0+c=a+b with a,b distinct positive), and four-site collisions. Cancelling a common summand would force the pairs identical, so every such collision is a real relation. The corrected source samples:
- KPS A = (0,3,5,16,28,30,33,35), genuine covered positive set {3,5,28,30,33,35}; 16 is NOT covered. Genuine distinct positive folds are (3,30,33), (5,28,33), (5,30,35), not ten.
- KPS B = (0,4,12,15,20,21,25,31), all seven positives genuinely covered. The only strict positive fold is (4,21,25); its two nontrivial midpoint collisions are 4+20=2·12 and 15+25=2·20; other collisions complete the coverage. Ordered energy excesses still 48 and 32 respectively. Both have |A+A|=31. Thus the failure of automatic small doubling survives removing the spurious anchor loops.

## 2. The exact minimum energy for genuine relation coverage

Let

    E(A)=sum_s r(s)^2,   r(s)=#{(a,b)∈A²:a+b=s},
    X=E(A)−(2k²−k).

The Sidon baseline 2k²−k is the sum of squares of the weights of all unordered pairs, weight 1 for (a,a), 2 otherwise. A distinct unordered equal-sum pair collision contributes 2 times the product of its weights to X. A collision of two diagonals is impossible; a diagonal with an off-diagonal has cost 4 and covers at most three positives; two off-diagonals cost 8 and cover at most four positives. This is an exact pairwise expansion even when a fiber has many representations. Let A_1,B_1 be the respective collision counts. Then

    X=4A_1+8B_1,   N≤3A_1+4B_1≤3(A_1+2B_1).

For every genuinely covered row,

    E(A)≥2k²−k+4 ceil(N/3).

This is sharp for EVERY N≥2 (N=1 impossible, N=0 vacuous). When N=3m, equality is exactly the family whose nontrivial sum equalities consist of m diagonal/off-diagonal collisions on disjoint positive triples partitioning S, with no other collision. This follows because equality throughout the displayed inequalities forces B_1=0, A_1=m and coverage disjoint, every collision covering three positives. Conversely that condition yields the exact energy.

Here are explicit sharp constructions of primitive positive integer rows, all with clearance 1/2 for N≥3. Use private digit positions in base9 for each block, with a distinct tag coordinate x=9^i and positive increments y=2·9^j,z=2·9^l in separate fresh positions. The possible block shapes:
- T (three points): x,x+y,x+2y. Exactly one midpoint collision, cost4.
- R (four points): x,x+y,x+z,x+y+z. Exactly one opposite-corner collision, cost8.
- P (five points): x,x+y,x+2y,x+2y+z,x+2y+2z. Exactly two midpoint collisions, sharing x+2y, cost8. In the y,z coordinate plane these are the two triples on the L-shape (0,0),(1,0),(2,0),(2,1),(2,2). The complete list of pair-sum equalities is 0+2=1+1 on each arm, checked directly: mixed pairs with one strictly horizontal and one strictly vertical endpoint have different first or second coordinate.

Take A={0} plus disjoint blocks. Tags retain the multiset of block identities in every pair sum; private coordinates then determine each element when the tags differ. Pair sums have every digit ≤8, so there is no base9 carry. For same-block pair sums only the listed shape relations remain; sums involving 0 have only one tag and cannot collide with sums of two positive entries. Starting first tag at i=0 and choosing consecutive private coordinates gives gcd1, since the first tag is1 and it is itself present. Every positive number is odd.

If N=3m, take m T blocks. If N≡1 mod3, N≥4, use one R and (N−4)/3 T; if N≡2 mod3, N≥5, use one P and (N−5)/3 T. Their respective costs are 4m,4 ceil(N/3),4 ceil(N/3). For N=2 use {0,1,2}, with its single midpoint equality and cost4. Because every positive speed in the large construction is odd, t=1/2 gives all distances exactly 1/2, the maximum physically possible. N=2 has maximin1/3. Thus being covered by small nondegenerate relations does not force a row to lie anywhere near a difficult lonely-runner instance.

## 3. The sharp tradeoff with the number of summand nodes

Set

    D=binom(k+1,2)−|A+A|,

the duplicate unordered pair counts beyond one per sum. A fiber with f≥2 unordered representations contributes f−1 to D and covers at most 2f≤4(f−1) positives. Hence D≥ceil(N/4). This too is sharp at every N≥2. Use disjoint R blocks of size4; for remainder3 add T; for remainder1 (N≥5), use one P in place of a rectangle plus one; for remainder2 (N≥6), use two T in place of a rectangle plus two. N=2 use the anchored AP. Every block contributes the claimed duplicate count (T and R 1, P 2). This yields |A+A| as large as binom(N+2,2)−ceil(N/4), asymptotically the maximal Sidon node count minus a linear defect. It is far outside the Freiman 3k−4 window for large N.

There is also a sharp two-objective tariff. At a fiber with f≥2, the contribution to positive vertex coverage is at most 2(f−1)+X_f/4, where X_f is its exact contribution to energy excess. For f=2 this is the diagonal or off-diagonal bound already proved; for f≥3, X_f/4≥2, which suffices because at most 2f vertices occur. Summing gives

    X ≥ 4(N−2D),   X ≥ 4 ceil(N/3),   D ≥ ceil(N/4).

For EVERY integer D with ceil(N/4)≤D≤floor(N/3), the first bound is tight: take exactly 4D−N blocks T and N−3D blocks R. These counts are nonnegative; their total vertex count is N, duplicate count is D, and energy is 4(N−2D). All have maximin1/2. Thus we have an exact tradeoff on the interval between the minimum-deficit and minimum-energy regimes whenever it contains an integer; outside it we make no complete feasible-region claim.

## 4. Even genuine visible fold coverage has a linear sharp family

Demand the stronger condition that every positive element belong to a strict positive fold a+b=c with a,b,c in S and a≠b. With anchor0 each fold gives the offdiag/offdiag collision (a,b) versus (0,c), which costs8. Since a fold covers at most three positives, X≥8 ceil(N/3).

For N=3m this lower bound is attained by independent private base4 blocks {x_i,y_i,x_i+y_i}, x_i=4^(2i), y_i=4^(2i+1), i=0..m−1, together with 0. No carry in pair sums (digits≤2). The only collisions are 0+(x_i+y_i)=x_i+y_i as two unordered pairs, one per block: pair sums within a block have distinct two-coordinate vectors except this equality; an element from each of two different blocks is determined by its private coordinates, and cases with anchor0 are equally distinguished. Each positive is genuinely fold-covered, X=8m and D=m. Full affine Freiman dimension is exactly 2m in this construction: the rank of the complete real equal-sum relation equations on the 3m positive variables after fixing the anchor is m, with independent disjoint equations x_i+y_i=c_i; the private digit vectors realize a dimension 2m affine span. The same dimension occurs for the minimum-energy T family because the only equations are m independent midpoint constraints, and each T has tag plus step coordinates. In both families almost maximal sumset size and unbounded Freiman dimension coexist with complete relation coverage. No statement about cutoff proof for arbitrary high-rank GAPs follows.

The strict-fold family has exact maximin1/3: modulo3 each power of4 is1, so t=1/3 puts x_i,y_i at distance1/3 and x_i+y_i also at distance1/3. Conversely for a+b=c not all three can have distance>1/3, since fractional parts of a t and b t would both lie in (1/3,2/3), whose sum modulo1 is outside that interval. The family is thus uniformly easy despite its genuine observer-coupled folds.

## 5. Exact replay and contextual scope

A direct BigInt ordered-energy computation independently checked all 98 large-shape rows N=3..100 (plus the N=2 proof), and 100 strict-fold rows m=1..100. Separate audit gave the exact cost identity, small shape census, all-order collision enumeration and equality characterization; the two source KPS rows were checked by literal unordered pair-fiber enumeration. Code for replay is the private-coordinate construction above with tags and increments taken in increasing consecutive positions; count ordered pairs by actual integer sum and subtract 2k²−k. No approximation enters the proofs. The relevant graph is an equal-sum collision hypergraph of *genuine* distinct unordered pairs, retaining per-fiber weights and visible 0-node incidence; a graph of runner scores or a binary tournament ranking would lose precisely these distinctions.

Conceptual links: [prior named difference support](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [exact independence by named reflection](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). The correct obstruction is not mere coverage, or even coverage by observer-coupled folds: implementation must first remove anchor tautologies, then require a quantitative relation pattern beyond disjoint small cells, for example a named connected overlap or rank penalty. This strengthens the source's warning, not an unconditional LRC(14) theorem.
