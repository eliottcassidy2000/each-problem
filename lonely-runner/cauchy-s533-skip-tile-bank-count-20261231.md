# S533: exact independent skip-tile bank count

Source: [S533 integration](https://github.com/eliottcassidy2000/math/commit/a6eb0d42b281733f02588ab7746ab234b7ac4087) corrected a greedy count in the skip graph (complete graph on n sites with the n−1 consecutive spine edges deleted). Here is the complete count of maximum independent tile banks, not just their size.

Put k=floor(n/2), e=n−2k. For n≥3 a size-k matching exists: pair i with i+k for even n≥4 and with i+k+1 for odd n, 1≤i≤k. The number M_n of maximum matchings is
 M_n=Σ_{j=0}^k (−1)^j binom(n−j,j) · (n−2j)! / [2^(k−j)(k−j)! e!].
Indeed j prescribed forbidden path edges can coexist exactly when disjoint; the number of choices is binom(n−j,j) by compressing separated starts. A matching containing them is a maximum matching on the remaining n−2j sites, giving the displayed factorial. Inclusion-exclusion proves the formula. More generally the same formula for a bank of size h≤k replaces k by h and e by n−2h.

Asymptotically M_n divided by the complete graph count n!/(2^k k!e!) tends to exp(−1) for either parity. For each fixed j the normalized j-th exclusion term is binom(n−j,j)·2^j(k)_j/(n)_(2j)→1/j!. Bonferroni upper and lower partial sums trap the desired probability between alternating partial sums of e^(−1), establishing the limit without any uniform-in-j assumption.

## Exact replay
Subset recursion: either leave the least site unmatched or match it to each allowed other site, retaining only branches of maximum cardinality and adding the counts of tied branches. Exact comparison with the alternating formula at n=3,…,18:
```
3 1 1
4 2 1
5 2 6
6 3 5
7 3 41
8 4 36
9 4 365
10 5 329
11 5 3984
12 6 3655
13 6 51499
14 7 47844
15 7 769159
16 8 721315
17 8 13031514
18 9 12310199
```
Consequently a fixed spine on fourteen vertices admits 47844 distinct maximal independent toggle banks, each of seven arcs. This is a count of named geometric-independent tiles, not a count of tournament isomorphism classes or proof of a phase-independent LRC decomposition.
