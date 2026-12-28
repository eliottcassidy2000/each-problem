# Transfer 969: exact leading entropy of the labeled score shadow and sharp worst-case leakage
Source [S100](https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01) proposes score-shadow compression and k-anonymity. These claims require a distinction between average entropy, worst-case reconstructability, and a Hamilton regression's explained variance.

Let the M=binom(n,2) arc bits be independent and fair, and D=(d_1,...,d_n) be the named outdegree vector. All logarithms in entropy bounds are base 2.

## Sharp leading score entropy
H(D)=(n/2)log n+O(n).
Upper: by subadditivity H(D)≤n H(Bin(n−1,1/2))≤(n/2)log n+O(n). The standard entropy bound follows by adding independent uniform noise on [−1/2,1/2] to a discrete integer random variable: its differential entropy equals the discrete entropy and the Gaussian maximizes differential entropy at fixed variance (here (n−1)/4+1/12).
Lower: reveal score coordinates sequentially. Conditioning on all arcs incident to the already revealed vertices supplies more information than just their scores. Given those arcs, the i-th score equals a fixed integer plus a binomial Bin(n−i,1/2) from the unrevealed vertices, so
H(D)≥sum_{k=0}^{n−1} H(Bin(k,1/2)).
Stirling or the central binomial mass bound gives H(Bin(k,1/2))≥−log max mass≥(1/2)log k−O(1) for k≥1. The sum is therefore (1/2)log((n−1)!)-O(n)=(n/2)log n−O(n). No multivariate local central limit theorem required.

The exact expected residual entropy of the uniformly random tournament conditional on its named scores is M−H(D), since within any fiber the conditional distribution is uniform. Thus the optimal average encoding cost of the shadow is asymptotically (n/2)log n bits, not n bits; a naive fixed-width encoding costs n ceil(log n). The claim of a fixed factor 500 at n=1000 counts numbers as if they were bits and is not an information-theoretic compression ratio. More importantly, explained variance of H is not exact-reconstruction accuracy of all matchups.

## Uniform score-fiber upper bound and typical lower bound
For every score vector d, P(D=d)≤prod_{k=0}^{n−1} max_j P(Bin(k,1/2)=j): conditional on preceding scores the i-th probability is a mixture, over orientations of arcs incident to preceding vertices, of shifted binomial masses. Hence every fiber size is at most 2^(M−(n/2)log n+O(n)), uniformly in d.

Conversely Hoeffding and a union bound imply that with probability 1−o(1) all named degrees lie within O(sqrt(n log n)) of their mean. The number of such degree vectors is at most (C sqrt(n log n))^n. For any t>0 the total probability of all fibers in this typical box having size smaller than 2^(M−log(number of box vectors)−t) is at most 2^(−t). Hence with probability 1−o(1) the actual fiber size is at least
2^(M−(n/2)log n−(n/2)log log n−O(n)).
This is a genuine typical information bound under the stated uniform prior, not a privacy guarantee for a real-world ranking system or an arbitrary prior.

## Exact worst-case and the first nontrivial fiber
A named transitive score vector has entries 0,...,n−1 each exactly once and determines every arc: remove the unique source and iterate. Conversely any tournament with a directed triangle admits a different tournament of identical named scores by reversing it. Every nontransitive tournament contains such a triple. Thus fiber size one occurs exactly for the n! named transitive orientations. The smallest nontrivial fiber size is exactly two at every n≥3: take an ordinal join of a three-cycle and transitive singleton sites. The sorted tight prefix sums force every cross-block edge, and the remaining three-cycle has exactly two labeled orientations. More generally for a named vector d, a subset S attaining sum_{i∈S} d_i=binom(|S|,2) has all cross-arcs entering S; this follows by counting internal arcs plus outgoing cross-arcs. Such tight prefixes in sorted order force an ordinal decomposition, and the fiber size multiplies across its blocks. Worst-case named score k-anonymity ≥24 is therefore false; n=5 the MAXIMUM named score fiber equals24, not the minimum.

Exact enumeration through n=6:
```json
{"3":{"vectors":7,"entropy":2.75,"min":1,"minNon":2,"max":2,"trans":6},"4":{"vectors":38,"entropy":5,"min":1,"minNon":2,"max":4,"trans":24},"5":{"vectors":291,"entropy":7.562403829889222,"min":1,"minNon":2,"max":24,"trans":120},"6":{"vectors":2932,"entropy":10.328905468346258,"min":1,"minNon":2,"max":132,"trans":720}}
```
All counts come from every labeled arc bitmask, entropy decimal rounded. At n=5 there are 291 distinct named vectors, maximum fiber24, minimum1, minimum nontrivial2. An unmarked sorted degree list contains n! relabelings for the transitive case, but still uniquely identifies its isomorphism class, so those are not distinct structural anonymity. Sorted-list entropy is at most log binom(2n−1,n)=O(n) by weak-composition counting. Different privacy questions require separate mechanisms.

The scope complements [exact score regression](https://github.com/eliottcassidy2000/each-problem/commit/6f338dede468c7cc11161cd4bb2c48cb51cb7706) and [full spectral blindness](https://github.com/eliottcassidy2000/each-problem/commit/0996842007332c300b64905d04fae0a2b1311c6c). No claim on attention quality or statistical privacy of personal data is made.
