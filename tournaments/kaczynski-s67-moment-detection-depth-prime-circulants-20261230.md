# Transfer S67: moment detection depth cannot be uniform

Source [opus S67](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5). Prime circulant spectra do determine the isomorphism class, as proved in [S63 transfer](https://github.com/eliottcassidy2000/each-problem/commit/3b74d0bbf34a48163ba429d60cb5f872cd546fe7), so the existence of a finite polynomial fit for H in higher spectral moments is unsurprising; it does not imply a low-degree formula or monotone Walsh ratio.

Let p=2m+1 prime. For a skew halfset D, let S be its skew adjacency and M_k=(-1)^k (S^{2k})_{00}=(-1)^k tr(S^{2k})/p. It is a nonnegative integer (normal skew matrix) and M_1=p−1. It is at most (p−1)^{2k−1}, since a closed walk of length 2k has at most (p−1) choices at each of the first 2k−1 steps and the last step is uniquely fixed by return; sum of signs cannot exceed absolute count. For each k≥2 the moment has at most (p−1)^{2k−1}+1≤p^{2k−1} possibilities.

There are at least 2^m/(p−1) multiplier orbits of skew halfsets, since each orbit has size at most p−1; different orbits have different skew spectra. Thus if the first K even traces distinguish ALL these orbits, necessarily

    p^(K²−1) ≥ 2^m/(p−1),
    K ≥ sqrt(1 + [m log 2 − log(p−1)]/log p).

In particular *no bounded moment bank can classify all prime circulant tournaments*. The required depth grows at least as sqrt(p/log p), even for these maximally symmetric boards. Conversely K=m suffices by Newton identities on the m squared skew frequencies and prime-field irreducibility. If the common eigenvalue multiplicity d (odd stabilizer order) is separately supplied, the first m/d moments suffice by dividing power sums by d and using Newton on the distinct magnitudes. These bounds classify the whole board, not merely Hamilton counts; the lower bound does not prove all same-moment collision classes differ in H.

## Exact first separating grade through p=31

Enumerate halfsets modulo multiplier action. For each representative with signed word s, form the cyclic convolution b=s*s, and successively b^(*k) at zero by integer convolution. Bucket prefix vectors of moments. The table lists p, number of full orbits, and [number of buckets, maximum bucket size] after each successive k:
[[3,1,[[1,1]]],[5,1,[[1,1]]],[7,2,[[1,2],[2,1]]],[11,4,[[1,4],[4,1]]],[13,6,[[1,6],[5,2],[5,2],[6,1]]],[17,16,[[1,16],[9,3],[16,1]]],[19,30,[[1,30],[14,5],[26,2],[30,1]]],[23,94,[[1,94],[28,9],[89,2],[94,1]]],[29,586,[[1,586],[60,39],[522,5],[585,2],[586,1]]],[31,1096,[[1,1096],[75,63],[934,5],[1094,2],[1096,1]]]]

For p=13, traces through sixth still leave one pair, and eighth separates. At p=29 and31 traces through eighth still leave a collision, and tenth separates. This is an exact signed-walk replay (integer BigInt convolution, no numerical eigenvalues). It gives the first degeneracy length concretely in each tested prime order, with complete spectra serving as an independent injectivity theorem.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) shows a genuinely finite count read can invert a truncated grammar; [injective motif reduction](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) shows why non-circulant Hamilton data need more than spectra; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) supplies the precise analogy: detection depth increases with complexity, not just span. Peer bridge: native S3 closure yields marked elliptic components even when the discriminant degree alone does not read them. No theorem of monotone degree-four/degree-two variance, nor general Hamilton extremum.
