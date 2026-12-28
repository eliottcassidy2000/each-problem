# Error-correcting Ferrers cut tomography via finite-field pair codes

The conversation's complete binary cut deck leaves exactly the cycle-space dimension D=binom(n−1,2) of a labeled tournament. The noiseless optimal completion reads the complement of a spanning tree. We extend it to *one arbitrary wrong additional bit* with an explicit near-information-optimal family of ternary Ferrers queries.

## Model

Assume the original complete binary cut deck is exact. Choose a root 0 and an arbitrary comparison matrix E_0 consistent with that deck. The unknown difference E+E_0, over F₂, is a symmetric zero-diagonal matrix whose support has even vertex degrees. Its D nonroot-edge entries x_ij, 1≤i<j≤m=n−1, are free; the root edge at i equals their incident parity. Each ternary allocation has disjoint sets L,R,C; the difference of its L-to-R comparison parity from the known E_0 reading is Σ_(i∈L,j∈R)x_ij when 0∈C. Thus it is a physical rectangle in the nonroot bits, not an arbitrary abstract row.

**Theorem.** For m≥2, k=ceil(log₂m), one can reconstruct the labeled tournament with one adversarial wrong additional bit using D systematic edge reads and 2k ternary parity reads. This is within two parity bits of the information-theoretic lower bound, and within one when m is a power of two. At the error-free stage the root data are reconstructed by their exact cut-deck vertex parities.

## Explicit construction and proof

Embed the m nonroot labels as distinct elements a_i of F_(2^k). Define P_i=(a_i,a_i³) in F_(2^k)², an additive vector space of dimension 2k. All unordered pair differences P_i+P_j are nonzero and distinct: given first coordinate a≠0, the second coordinate is b, and solving x³+(x+a)³=b is equivalent to (x/a)²+x/a+1=b/a³. Its solutions, if any, are exactly x and x+a, since the kernel of y²+y has two elements. Therefore each unordered pair is determined by its sum.

Choose a binary basis of the ambient vector space that avoids *all* pair differences, even those from the full field:
* each nonzero vertical vector (0,b) avoids the difference set, so choose a basis of the vertical subspace;
* for an F₂-basis a of the first coordinate, choose some b for which Tr(b/a³)≠Tr(1). This is possible since the absolute trace is surjective. Such (a,b) cannot be a pair difference, because the trace of y²+y is zero.

Together these are a basis, since the second collection projects to a basis of the first coordinate. In these coordinates each pair sum is distinct, nonzero, and not a unit vector. 

For each of the 2k coordinates, place root 0 in the center C and put each nonroot vertex i in L or R according to that coordinate of P_i. The difference read is precisely the parity of the nonroot edges with pair-sum coordinate one. In other words the check matrix H has columns P_i+P_j. Read every nonroot edge once, giving a vector x', and the 2k ternary parities y'. The syndrome y'+Hx' equals:
* zero if there was no error;
* a column of H if there was one wrong systematic bit;
* a unit vector if there was one wrong check bit.

These cases are pairwise disjoint, with unique positions. Correct the unique error, then fill the root edges using the original degree parities and undo E_0. This is binary syndrome decoding with a concrete geometric set of allowed observations. The guarantee counts errors among the extra returned query bits. It assumes the original cut deck is exact and makes no assertion that two repeated mathematical functional reads share independent physical noise. Queries are not required to be distinct as functions of x.

## Optimality comparison and the two-error obstruction

Any q-bit binary observation code that distinguishes 2^D states after one adversarial bit error must have disjoint radius-one balls, so 2^D(q+1)≤2^q, i.e. r=q−D satisfies 2^r≥D+r+1. Since m>2^(k−1), D+1>2^(2k−3) for k≥2, requiring r≥2k−2. For m=2^k, D+1>2^(2k−2) and r≥2k−1. This establishes the proximity to the lower bound without assuming it is achievable by ternary cuts.

When m≥3, merely adding arbitrarily many checks with exactly one center (the root) can never correct two adversarial errors: toggling a triangle among the nonroot edges changes three systematic bits and no such check, since every cut crosses an even number of its edges. Hence the resulting observation code has minimum distance exactly three in the construction above. Two errors require a genuinely different kind of read beyond the one-center chart.

For any fixed t≥1, t-error correction is nevertheless possible with D systematic reads and O_t(log n) further ternary queries with unrestricted center. To see this, independently color each nonroot site L,R,C uniformly. For every nonzero difference of systematic weight ≤2t, its support uses at most 4t vertices. Pick one edge, put its endpoints into L,R and every other support vertex in C. That event has probability ≥3^(−4t), and the measurement detects the difference. Across r independent rows, the probability that a fixed such difference produces fewer than 2t+1 nonzero check bits is at most O_t(r^(2t)(1−3^(−4t))^(r−2t)). Union bound over at most O_t(n^(4t)) support differences gives probability <1 for sufficiently large r=O_t(log n). Differences of larger weight are already separated by systematic reads. Hence minimum distance≥2t+1, permitting unique correction. This last extension is existence, not the explicit optimal bank for t≥2.

## Relation to the earlier arithmetic observer

The underlying quadratic reciprocity tournament uses primes 3 mod4. Once its binary cut deck is fixed, the exact reconstruction reduces to the cycle-space variables even without the values of primes themselves. The construction is valid for every labeled tournament, hence does not assume any special arithmetic distribution. It recovers the entire named comparison tensor from finite noisy reads, not the prime factorization of a Fermat number or Gilbreath's deep absolute-difference row.

Archive lenses: [ternary Ferrers reciprocity chart](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md), [Zeckendorf–Ferrers marked norm fiber](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md), [independent CRT pairs](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [primitive signed comparison graph](https://github.com/eliottcassidy2000/each-problem/commit/cca87d6d3c06603b0ebd5adddd3611815e74fb00) similarly retains named contact constraints, while this extension explicitly prices a noisy observation budget.

## Exact field checks

Construct F_(2^k) with binary reduction polynomials encoded by 3,7,11,19,37,67 for k=1..6 respectively. Choose the above vertical basis and one trace-opposite lift of each first-coordinate basis element. Convert each pair sum into basis coordinates and test nonzero, nonunit and pairwise unique. Results:

```json
[{"k":1,"q":2,"verified":1,"expected":1},{"k":2,"q":4,"verified":6,"expected":6},{"k":3,"q":8,"verified":28,"expected":28},{"k":4,"q":16,"verified":120,"expected":120},{"k":5,"q":32,"verified":496,"expected":496},{"k":6,"q":64,"verified":2016,"expected":2016}]
```
