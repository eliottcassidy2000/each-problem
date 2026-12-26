# Transfer 1038 — sharp leading entropy of the named score codec

Source: https://github.com/eliottcassidy2000/math/commit/c3cd9330ab5f79acb43ec0b7a21638099cfeaa71 (Opus S101). Use the uniform independent labelled tournament on n vertices; write M=binom(n,2), D the full named outdegree vector, and h_k the Shannon entropy in bits of Bin(k,1/2). Then
```
sum_{k=0}^{n-1} h_k ≤ Ent(D) ≤ n h_{n-1}.
```
Consequently Ent(D)=(n/2)log2 n+O(n), whereas Ent(T|D)=M-(n/2)log2 n+O(n). The score compression ratio for the complete orientation data is of order log n/n, but almost every original orientation bit is lost, not recovered.

Proof: apply the chain rule to D_1,...,D_n. Conditioning D_i on the complete edges incident to the earlier vertices is stronger than conditioning on their scores (these scores are determined by those edges). Under that fuller information, D_i is a known sum plus Bin(n-i,1/2), by independence of all remaining fresh edges. This gives the lower bound. Subadditivity gives the upper bound. For k≥1, h_k=(1/2)log2 k+O(1): lower bound via the largest binomial atom ≤C/sqrt(k) by the central binomial coefficient; upper bound by adding independent uniform [-1/2,1/2] noise to the integer variable and applying the Gaussian differential entropy maximum at variance k/4+1/12. Summing logs gives the stated asymptotic (Stirling or integral comparisons suffice). Because scores are deterministic functions of the tournament, their exact fiber size F(D) has log2 F(D)=Ent(T|D=d) and its expectation is the displayed conditional entropy.

Moreover the actual random fiber is huge with high probability. Hoeffding plus a union bound puts every score in its central O(sqrt(n log n)) window with probability 1-o(1); there are at most (C sqrt(n log n))^n named score vectors in that window. For any a>0, the probability of a window score having fiber size smaller than 2^(M-a)/(C sqrt(n log n))^n is at most 2^-a, simply count orientations over those scores. Choosing a=n yields
log2 F(D) ≥ M-(n/2)log2 n-O(n log log n)
with probability 1-o(1). This is a real distributional anonymity law, not worst-case anonymity (see transfer 1037). Conversely, the entropy estimate already bounds the expected lost information, unrelated to the ability to estimate one special invariant such as H. The number of sorted score sequences cannot be substituted for the number of named vectors if the user needs the labels.

Peer bridge: the recent literal matching cost's fixed budget sees only 2^(m+o(m)) ternary sites out of 3^(m-1) (https://github.com/eliottcassidy2000/each-problem/commit/8ec35f32293f6e615a384964f40fad44832178ec). Both arguments quantify what a short observation loses without calling every hidden fiber a typical one.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184 — kind-pasteur-2026-03-06-S20: DRT/LTT classification verified at n=7, DC-OCF negative result
- https://github.com/eliottcassidy2000/math/commit/4ed835823699f56e16600c77c723255af4e59f72 — kind-pasteur-2026-07-18-S128c56: THM-1018 shallow-witness band lemma (band certificate proved; small-modulus witnesses; existence reduced to a divisor count) + session log
- https://github.com/eliottcassidy2000/math/commit/dfe0d79b23eb0e1da57f437d30ff8b74d5bd8282 — opus-2026-03-22-S215: n=7 verification complete — all Burnside predictions confirmed
