# S18g transfer: fixed-score deletion-ratio refutation at every order ≥7, and exact twin frontier through ten

[Historical S18g](https://github.com/eliottcassidy2000/math/commit/6c63e0b5b8b0959e957758748d0684999fff876d) proved the deletion-ratio formula and refuted global H/R minimization at order seven. It explicitly asked whether the formula could instead characterize the H-maximizer **within a score class**. Here the answer is no, with an exact Pareto frontier in arbitrarily large score classes. Separately we extend [Euler's two-gap correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798472143675089) to the regular-card twin family.

## 1. All deletion moments from one positive polynomial

Put H(empty)=1 and F_T(z)=Σ_(D⊆V) H(T−D) z^|D|. By the odd cycle packing formula (Rédei–Berge), for each packing P of vertex-disjoint odd directed cycles let u(P) be the number of uncovered vertices. Exactly the subsets of its uncovered sites are deletable without destroying P. Hence

F_T(z)=Σ_P 2^|P| (1+z)^u(P).

In particular R(T)=F'_T(0)/F_T(0)=E[u], as in S18g, and the k-th falling factorial moment is F_T^(k)(0)/H(T). The entire uncovered-site PGF is F_T(z−1)/H(T), not just the mean. For an ordered tournament join U→W each Hamilton path concatenates one path in each block (including empty blocks after deletion), so F_(U→W)=F_U F_W and R adds. This is a literal factorization, not approximation of disjoint overlapping cards.

## 2. Exact regular order-seven bank

On n=7 all vertices have score 3. Enumerate orientations of the 21 unordered edges in lexicographic order; prune if at any vertex current score exceeds 3 or cannot reach 3 with remaining incident edges. Dynamic programming over subsets M uses h[{i},i]=1 and transitions h[M∪{j},j]+=h[M,i] for j outside M and i→j. For each surviving orientation compute the complete F_T by summing subset Hamilton counts by deleted-set size. All 2,640 labeled regular boards give exactly three polynomials:

| H | F_T coefficients ascending | multiplicity | R |
|---|---|---|---|
|171|171,303,261,147,63,21,7,1|1680|101/57|
|175|175,287,245,147,63,21,7,1|720|41/25|
|189|189,315,273,147,63,21,7,1|240|5/3|

Here the order-seven interval circulant with steps {1,2,3} realizes the middle row, and the Paley with steps {1,2,4} realizes the last. Their single-card Hamilton counts are 41 and 45 respectively, all seven equal by rotation. The first row has an explicit arc mask 529976, first-to-second direction if the bit in lexicographic pair order is 1. Thus the uniquely H-maximizing value in the regular score class is 189, and it has strictly *larger* R than the 175 class. Difference = 2/75. The conditional criterion is refuted even between vertex-transitive regular founders.

The full PGF read sharpens the reason: their uncovered-site weight vectors F(z−1) are (34,56,56,0,28,0,0,1) and (48,28,84,0,28,0,0,1), respectively. The Paley has larger probability of no uncovered site as well as larger mean! Consequently neither law stochastically dominates the other. A scalar mean cannot price the full cover distribution.

## 3. Infinite fixed-score classes with an exact Pareto curve

For k≥1 prescribe sorted scores

3 repeated 7 times, 10 repeated 7 times, …, 7(k−1)+3 repeated 7 times.

For every prefix of 7j smallest scores, its score sum is exactly binom(7j,2). The sum of the internal outdegrees is that quantity regardless of internal directions, so no edge leaves that prefix to its complement. Applying this at every block boundary forces *all* cross-block arcs from higher-score blocks to lower-score blocks. Each induced block must be regular order seven. Conversely every ordered join of k such blocks realizes the score class.

Therefore H is a product of the three possible block values, R their sum. The H=171 row is strictly dominated by H=175 (lower H and higher R), so no Pareto frontier point uses it. The other two trade off monotonically. The entire frontier for maximizing H and simultaneously minimizing R is exactly k+1 points:

H=175^(k−j) 189^j, R=41k/25+2j/75, for j=0,…,k.

All points lie on the exact straight line log H=k log175+(75/2)log(27/25)(R−41k/25). In particular the class H-maximizer is *never* its R-minimizer. For n=7k+s, 0≤s<7, append s successive singleton sources. Their prescribed scores 7k,…,7k+s−1 force the same partition by the prefix identity. They multiply H by 1 and add s to R. This yields a counterexample to the score-class criterion at **every n≥7**, with unbounded multiplicative H gap (27/25)^k and additive R gap 2k/75. This does not assert the prescribed score classes globally maximize H, nor that they are strong.

## 4. Twin-insertion extension through order ten

[S18f's marked twin recursion](https://github.com/eliottcassidy2000/each-problem/commit/39aa240ffc57bcee3104f83c6943b299e5a22208) identifies the regular-card stratum with an arbitrary smaller near-regular self-converse board, plus a named pair and one internal bit. Euler's [positive clone compiler](https://github.com/eliottcassidy2000/each-problem/commit/b8ba6f15052179227dc8ee7060f26a4f02280fd5) gives H(T)=H(R)+2A₂ for either regular deletion R. Adjacent twins contribute H(R) forced-order paths; separated twins give two assignments to two eligible gaps. Euler correctly points out that strict penalty fails at order four (H=5).

Fix the added pair at the last two vertices, with internal direction first→second. Enumerate the smaller chart as in S18f: first r bits choose internal wins, subsequent two bits per lexicographic mirror-quotient edge choose direction and dominant endpoint; filter near regularity. Adjoin the sink pair from the old low-score endpoints and evaluate all subset paths using the same DP. Pair labels and the internal bit do not affect these scalar results. Exact maxima:

| parent order | smaller marked charts | max H | H(R) at max | A₂ at max | count attaining max |
|4|2|5|3|1|2|
|6|8|41|15|13|8|
|8|112|657|189|234|16|
|10|5248|15301|3357|5972|384|

The previously known competitor at order ten has H=15745 ([explicit witness in S18d](https://github.com/eliottcassidy2000/each-problem/commit/1a0fff531e80acc56b01ff00d06d3b62af218100)), so the twin stratum cannot be globally maximizing there. The strict penalty is thus proved at orders 6,8,10 by actual competitors, not at all higher orders.

At order ten the two smaller chart codes 500 and 2273 yield exactly the same H(R)=3255 but different H(T)=15005 and 15109. The two-gap counts are 5875 and 5927, a gap of 52. Their full parent deletion decks in the physical indexing are (2809,2809,2689,2689,2425,2425,2513,2513,3255,3255) and (2529,2529,2695,2695,2531,2531,2803,2803,3255,3255). Thus even on this sharply constrained stratum a regular-deletion H scalar does not determine the extension price. The minimum R within the entire order-ten regular-card stratum is 26698/14937 (smaller chart code 244), lower than the H-maximizer's 27966/15301. Again the criterion breaks within fixed scores.

For replay, the smaller chart generator and exact Hamilton recurrence above suffice; the 7-bank additionally sums h[M,i] for every M by complement size, including h(empty)=1. No external solver or random sample is used.

## Archive connections
- [Baer-tower obstruction failure and Jacobsthal–Fano bridge](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd): an arithmetic height collision is not preserved by arbitrary growth. Here propagation is genuine because ordered joins force the whole score partition and multiply the very polynomial.
- [Paley-skew versus Eisenstein covering fields](https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde): the two registers can split even with regularity and symmetric charts; H and R differ even for two circulants on the same seven sites.
- [THM-729 autocorrelation Riemann discrepancy](https://github.com/eliottcassidy2000/math/commit/254cddd5ec7bc25e433b592099307d4587f0e6e8): its exact one-dimensional reduction is not the full multilinear covering problem. Here first derivative does not control even the empty-cover probability; the complete polynomial is the retained resource.

Credit Euler's clarification, exact clone-run compiler and counterexample at four. Next: can a genuinely strong or regular growing score class retain the fixed-score Pareto split, without ordered joins? Can the two-gap coefficient be bounded in terms of marked odd/even root excursions tightly enough to prove eventual strict twin penalty? Neither the general hereditary-maximizer nor Chan–Pak conjecture is settled.
