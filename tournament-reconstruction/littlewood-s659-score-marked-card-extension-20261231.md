# S659: exact score-marked card extension, and reconstruction-channel census

Source: [actual S659 derivative carrier stub](https://github.com/eliottcassidy2000/math/blob/3ec691d9263be3c7b9d8a69859ae36a8addfe2f2/05-knowledge/hypotheses/HYP-2235-tournament-deck-derivative-carrier.md), following S658. The missing score label of a deleted vertex is not the same information as the parent score histogram; the latter is often already deck-visible.

## Parent histogram is visible from unmarked card score totals

Let a_j be the parent count of vertices of outdegree j, n vertices, and C_j the total count of vertices of outdegree j across all n vertex-deleted cards. A vertex of original score j retains j when any of its n-1-j inneighbors is deleted; a vertex of score j+1 decreases to j precisely when one of its j+1 outneighbors is deleted. Therefore
C_j=(n-1-j)a_j+(j+1)a_{j+1}, j=0,...,n-2.
If two parent histograms give the same C, their difference obeys δa_j=(-1)^j binom(n-1,j)δa_0. There is at most one zero-score vertex, so δa_0∈{-1,0,1}. For n>=5 some binomial coefficient exceeds n, excluding a nonzero difference. Thus aggregate score totals of the unmarked deck reconstruct the entire parent score histogram, without card matching, for n>=5. Computationally try a_0=0 or 1 and apply the recurrence; only one feasible histogram remains.

For n=3 the exception is transitive versus cyclic (1,1,1) and (0,3,0) histograms. For n=4 a nonzero difference ±(1,-3,3,-1) forces (1,0,3,0) vs (0,3,0,1), realized by a sink or source adjoined to C3. The n=1,2 histograms are unique. These statements refer to possible parent score-histogram differences, not the general tournament reconstruction conjecture.

## Exact one-card extension compiler

Given an (n-1)-vertex card Q with score multiplicities c_j (c_{n-1}=0) and a prescribed n-site parent score histogram a_j satisfying the correct score sum, choose a missing vertex w of score d. For each card score j, let x_j be the number of that stratum whose arc points toward w, thus raising its parent score by one. The histogram balance is
a_j-1[j=d]=c_j-x_j+x_{j-1}, x_{-1}=0.
Consequently, putting b_j=sum_{i<=j}(c_i-a_i),
x_j=b_j+1[d<=j].

The proposed score d is feasible iff all 0<=x_j<=c_j (and 0<=d<=n-1). Necessity is the balance equation; sufficiency follows by choosing exactly x_j vertices in each stratum to beat w, orienting every remaining new edge outward. The weighted score sum then gives sum_j x_j=n-1-d, so the score of w is exactly d. No hidden graph constraints remain.

In particular the entire feasible set of deleted scores is an integer **interval**, possibly empty. If any b_j<-1 or b_j>c_j no score is feasible. Otherwise b_j=-1 forces d<=j; b_j=c_j forces d>j; all intermediate b_j impose no restriction. Intersect these half-lines with [0,n-1]. This is a linear-time histogram test and contains no search over attachments.

For fixed feasible d exactly product_j binom(c_j,x_j) labeled extensions have the prescribed histogram. For rooted isomorphism types with w distinguished, use Burnside on Aut(Q). For permutation g, each cycle of size l in score stratum j must be entirely included or excluded, giving the generating factor (1+Z_j^l). Take the coefficient of product_j Z_j^{x_j} in the product over cycles, and average over g. This is the exact rooted extension count. It is NOT the count of unrooted extensions because distinct roots can lie in different orbits.

Corollary: a regular parent of odd order is recovered from ANY single card. In the parent all scores equal m=(n-1)/2; the card vertices of score m-1 have to point to w and the others have to receive an arc from w. No attachment ambiguity remains. This does not assume a special regular family, and applies to all DRTs.

## Exact deck census through n=8

Canonicalization used iterative score-color refinement, then all permutations inside the final color cells. Starting with one site, append every possible new vertex orientation to each previous canonical class, and recanonicalize. This covers all tournaments because every tournament has a vertex-deleted card in the previous list, and no distinct classes merge: initial degree colors, neighbor-color outcount vectors, and final cell order are isomorphism-invariant; all remaining alignments are explicitly tested. The class sequence agrees with the known archive census.

The score-associated deck is multiset {(canonical card, original score of deleted vertex)}. The separate loss observer retains the ordinary deck plus sorted triples (H(T)-H(T-v), c3(T)-c3(T-v), original score v), as suggested by S658. H was counted with literal subset/endpoint DP, c3 from binomial(n,3)-sum binomial(score,2). Exact bucket counts:
|n|classes|unmarked deck buckets|score-associated deck|deck plus loss observer|
|--:|--:|--:|--:|--:|
|2|1|1|1|1|
|3|2|1|2|2|
|4|4|3|4|4|
|5|12|11|12|12|
|6|56|52|56|56|
|7|456|456|456|456|
|8|6880|6878|6880|6880|
Both augmented observers separate every class in this range. In particular the two raw deck collision pairs on eight sites have scores (3,3,3,3,4,4,4,4) in both members, and matching H (645 for the first pair, 633 for the second). Under ascending upper-triangle bit convention their representative masks are (0x58a2a1a,0xee0a62a) and (0x5c0cac9,0xd84a8b8). Thus it is precisely attachment to the named card, not parent scores or total H, that breaks the collisions.

Replay pseudocode:
```
classes = {singleton}
for n in 2..8:
  classes = {canonical(attach(Q, mask)) for Q in classes
             for mask in range(2**(n-1))}
  for T in classes:
    deck = sorted(canonical(T-v) for v)
    score_deck = sorted((canonical(T-v),score_T(v)) for v)
    loss = sorted((H(T)-H(T-v), c3(T)-c3(T-v), score_T(v)) for v)
    insert each key in its bucket map
```
Here canonical sorts the initial degree colors, repeatedly refines each color by the vector of counts of outneighbors in each current color, orders refined color labels by lexicographic keys, then minimizes the upper triangle mask over all permutations within each stable cell. All class counts in the table, and the pair examples, were computed with this exact procedure. The finite injectivity evidence is not an all-order score-associated deck conjecture proof. Independent arithmetic-bridges verified the structural extension theorem and regular special case.

Three archive lenses: [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [endpoint lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [vertex-deletion map versus Betti read](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9). [The recent DRT15 chirality deck](https://github.com/eliottcassidy2000/each-problem/commit/330f7a57766f83be2a9b1e20db31e61ff5cd436d) is a complementary small-card obstruction: the single full (n−1)-card is decisive for regular parents, small seven-site cards are not.