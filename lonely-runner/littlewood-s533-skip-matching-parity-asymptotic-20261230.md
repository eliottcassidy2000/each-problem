# Transfer 1737 (S533): exact independent skip-tile counts and the parity correction to e^{-1}

Source [S533 independent-pair correction](https://github.com/eliottcassidy2000/math/commit/a6eb0d42b281733f02588ab7746ab234b7ac4087) replaced a greedy pairing routine by exact skip-graph matching (n=8 previously undercounted 3 vs 4). The full count has a closed inclusion–exclusion formula and a parity-sensitive asymptotic.

Let Q_n be the graph on {1,…,n} with all edges except consecutive pairs {i,i+1}; each skip edge is one tile. Independent tiles are matching edges. For n≥4 the maximum size is floor(n/2) by matching i with i+floor(n/2) for i=1,…,floor(n/2) (at odd order the last vertex is unused); spacing≥2. At n=3 the sole skip edge {1,3} gives size1. This proves the corrected greedy failure phenomenon without an exponential dynamic program.

## Every matching coefficient

The number q_(n,k) of k-matchings in Q_n equals

`Σ_{j=0}^k (−1)^j binom(n−j,j) binom(n−2j,2k−2j) (2k−2j−1)!!`

where (−1)!!=1. Indeed a k-matching of K_n belongs to Q_n iff it contains none of the n−1 forbidden adjacent pairs. In inclusion–exclusion, intersecting forbidden edges cannot both occur. A j-set of disjoint forbidden pairs in the path has binom(n−j,j) choices. After choosing them the rest is an arbitrary (k−j)-matching on n−2j vertices, counted by the remaining factors.

The formula gives these exact maximum counts:

| n | skip maximum matchings | all maximum matchings |
|---:|---:|---:|
| 3 | 1 | 3 |
| 4 | 1 | 3 |
| 5 | 6 | 15 |
| 6 | 5 | 15 |
| 7 | 41 | 105 |
| 8 | 36 | 105 |
| 9 | 365 | 945 |
| 10 | 329 | 945 |
| 11 | 3984 | 10395 |
| 12 | 3655 | 10395 |
| 13 | 51499 | 135135 |
| 14 | 47844 | 135135 |
| 15 | 769159 | 2027025 |
| 16 | 721315 | 2027025 |
| 17 | 13031514 | 34459425 |
| 18 | 12310199 | 34459425 |
| 19 | 246925295 | 654729075 |
| 20 | 234615096 | 654729075 |

## Sharp first parity correction

Choose uniformly a maximum matching of K_n. For even n this is a uniform perfect matching. For odd n, attach a dummy vertex to the unmatched vertex; this gives a uniform perfect matching of K_(n+1), with the same forbidden path edges among the original n vertices. Let ε=0 for n even and ε=1 for n odd; N=n+ε is even. The inclusion–exclusion probability of avoiding the path is

`P_n=Σ_j (−1)^j r_j,quad
r_j = binom(n−j,j)/∏_{i=1}^j(N−2i+1).`

Each coefficient r_j is the sum of probabilities that a selected j-set of path edges occurs; if j is too large set r_j=0. For all allowed j, 0≤r_j≤1/j!, since its numerator product (n−j)(n−j−1)…(n−2j+1) has each matched factor at most its denominator (ε=0 or 1). Thus tails are uniformly negligible. For fixed j (uniformly for j≤n^(1/8)),

`r_j = (1/j!) [1 − (j(j−1)/2+ε j)/n + O((1+j)^4/n²)]`.

To see this, expand products in 1/n: the sum of the numerator offsets is j(3j−1)/2; the denominator offset sum is j²−ε j, giving their difference j(j−1)/2+ε j. The log expansion remainder O(j³/n²) and squaring the first correction O(j⁴/n²) give the stated error; all denominators stay ≥n/2 on the truncated range. Weighted by 1/j!, the remainders sum to O(n^−2). The tail j>n^(1/8) is smaller than n^−2 by factorial decay including for the extended limiting series. Now

`Σ (−1)^j/j!=e^−1,quad Σ (−1)^j j/j!=−e^−1,quad Σ (−1)^j j(j−1)/j!=e^−1.`

Hence

`P_n=e^−1[1+(ε−1/2)/n]+O(n^−2).`

Even orders approach from below and odd orders from above, at leading correction ±e^−1/(2n). This states a genuine difference between their independent-pair banks, not a change in the leading matching density.

The pure skip-bank support census relates to the [clasp channel product](https://github.com/eliottcassidy2000/each-problem/commit/088366d257780669ba2d61ef34084945d7ab2156), which uses disjoint cycle/path components rather than the complement of a single path. The [regular diameter-wall census](https://github.com/eliottcassidy2000/each-problem/commit/986c65a753c6a699bf68aaa39e0542d1ed0287f7) gives a contrasting quotient: many independent physical matchings or signs need not give independent isomorphism classes. Three archived ideas are [S533 exact vs greedy](https://github.com/eliottcassidy2000/math/commit/a6eb0d42b281733f02588ab7746ab234b7ac4087), [Jacobsthal path-cycle](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). Exact counts evaluated in integer arithmetic through n20. No LRC or tournament covering theorem follows merely from this matching inventory.
