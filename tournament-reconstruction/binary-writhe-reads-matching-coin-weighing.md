# Binary tournaments need only Θ(n²/log n) fixed writhe reads

Answer to the binary version of the [cyclic-writhe and real reconstruction note](https://github.com/eliottcassidy2000/each-problem/commit/8c253efa338ea9602c3da936c973f485cef286e7). The labels of the n vertices are fixed. A read chooses one permutation π and reports W(π)=Σ_{i<j} A_{π_i,π_j}, for a tournament skew matrix A with signs ±1. No feedback, error correction, Hamilton counts or arbitrary weighted edges are needed.

Write m=binom(n,2), k=floor(n/2). Let D(k) be the minimum number of fixed subset-sum queries recovering k unknown bits. The required read count R(n) satisfies
```
m / [ (1/2) log₂(2πe(m/4+1/12)) ] ≤ R(n) ≤ χ'(K_n) (D(k)+1),
```
where χ'(K_n)=n−1 for even n and n for odd n. In particular
```
(1−o(1)) m/log₂ n ≤ R(n) ≤ (2+o(1)) m/log₂ n.
```
The optimal leading constant remains unresolved here. The classical detecting-matrix input D(k)~2k/log₂ k is from [Lindström, pp. 477–478](https://doi.org/10.4153/CMB-1965-034-2) or [Cantor–Mills](https://doi.org/10.4153/CJM-1966-007-2). Only the theorem about binary subset sums is imported.

## Matching blocks realize literal subset-sum reads

Decompose the unordered edges into maximum matchings: use the round-robin 1-factorization of the even complete graph, adjoining one dummy vertex when necessary and removing its incident pairs. For one matching, pick a baseline vertex order π that lays each paired edge (u_j,v_j) as two consecutive vertices, and places the possible unmatched vertex last. For any subset S of blocks, flip the internal order of exactly those blocks to obtain π_S. Every comparison between distinct blocks is unchanged. Thus
```
W(π) − W(π_S) = 2 Σ_{j∈S} A_{u_j,v_j}.
```
With the baseline and D(k) modified orders, subtract the baseline, divide by two, then use (A_{u_j,v_j}+1)/2 to obtain the ordinary binary subset-sum outputs. Decode this matching independently and repeat with the prescribed other matchings. This keeps all physical labels; a vertex order used for one matching is not treated as the same observed object as a vertex order used for another. A normalized binary tournament on n labeled vertices is recovered exactly. For arbitrary real skew matrices the coin-weighing theorem is inapplicable and the real dimension bound cited above still holds.

## Entropy lower bound for *fixed* banks

Under a uniform random labeled tournament, the m independent fair edge signs also appear as independent signs in any one fixed order. Thus each read is a re-encoding of K~Bin(m,1/2) with no entropy change. An injective bank has joint entropy m bits and entropy at most the sum of the R individual entropies. To bound H(K), add an independent uniform variable on [−1/2,1/2]; the unit-width disjoint intervals give differential entropy exactly H(K), now with variance m/4+1/12. The Gaussian maximum-entropy inequality at fixed variance gives the displayed finite lower bound. This also gives the same leading lower bound if the goal is merely to tell isomorphism classes apart, since the random class still has entropy at least m−log₂(n!). No matching upper-bound improvement from forgetting labels is used.

Atlas: [exact versus noisy trace](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) distinguishes the observer from the signal. Here there is a literal adjacent-block subtraction before decoding: the independent binary support is the matching, not the whole line graph or an arbitrary set of edge addresses. The construction complements the [twin correction in the flip quotient](https://github.com/eliottcassidy2000/each-problem/commit/8ea03f075e36711cf085a395b1d53f4d670ec1e7), which likewise retains the physical edge before identifying quotient observations.
