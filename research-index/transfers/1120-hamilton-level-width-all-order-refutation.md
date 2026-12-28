# Transfer 1120 — the central-binomial Hamilton level-width prediction fails at EVERY order ≥7

Source [Kind-Pasteur S20ck](https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f), chronological index856/raw857. The unfinished n=7 scorecard predicted C(5,2)=10 as maximum Hamilton level width from the agreement at orders 3 through 6. We refute it at every subsequent order, and give a stronger asymptotic scale bound.

## Exact result
Define W_n=max_h #{unlabeled tournaments T on n vertices with H(T)=h}, counting ordinary Hamilton paths. Then
```
W_n = binom(n-2,floor((n-2)/2)) for 3≤n≤6,
W_n > binom(n-2,floor((n-2)/2)) for EVERY n≥7.
```
At n7 the maximum is 15 classes at H=91, not 10. At n8 it is 49 classes at H=345, not 20.

**Proof of all orders.** All tournament Hamilton counts are odd (the classical Rédei parity law; also encoded by the repository's odd-cycle formula). For n=7,8 use exact canonical enumeration below. Independently at n8 even the mere maximum H=661 from the [eight-site extremizer census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) and A_8=6880 imply W8≥ceil(6880/331)=21>20.

At n=9, break every Hamilton ordering into its first five and last four vertices. Every full Hamilton path restricts to a Hamilton path on each block; ignoring the linking edge overcounts. The exact five- and four-site maxima 15 and5 yield H≤C(9,5)*15*5=9450. Since A_9=191536 and the odd values up to9450 number4725, W9≥ceil(191536/4725)=41>35.

For n≥10, partition an ordering into disjoint consecutive pairs (and a singleton if odd). Independently reversing each pair acts freely on orderings and only one orientation of all pairs can satisfy the path directions along every paired edge. Thus H≤n!/2^floor(n/2), an even integer for n≥4. Together with A_n≥2^M/n! from the labeled orbit size bound and odd H, this implies
```
W_n ≥ 2^(M+floor(n/2)+1)/(n!)² = L_n.
```
At n10, L_10>171>70=C(8,4) (integer cross multiplication). The ratio L_(n+1)/L_n is at least 2^n/(n+1)^2>2 for n≥10 and increases thereafter; the proposed central binomial sequence grows by at most two per step. Induction proves the strict inequality for every later order.

## A quantitative asymptotic strengthening
Set μ_n=n!/2^(n-1). The [Hamilton Walsh CLT and variance law](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) and the [uniform class tilt audit](https://github.com/eliottcassidy2000/each-problem/commit/9b43b9bc9c2c11dd53b6a07fd4d12b6b07bd5985) imply that (H/μ_n-1)/sqrt(2/n) converges to N(0,1) under uniform classes. It follows that
```
liminf W_n μ_n / (A_n sqrt(n)) ≥ 1/sqrt(π),
W_n/A_n → 0.
```
Indeed fix a>0. The central interval of half-width a μ_n sqrt(2/n) has limiting class mass 2Φ(a)-1 and contains at most a μ_n sqrt(2/n)+1 odd integers. Some level in that interval has at least its mass divided by this count. Taking the liminf and then a↓0 gives (2Φ(a)-1)/(a sqrt2)→1/sqrtπ. Conversely a sequence of atoms with mass bounded below contradicts tightness and weak convergence to a continuous distribution: extract a convergent subsequence of their normalized centers, then bound their probability by that of any fixed small interval around the limit. Thus the maximal atom vanishes. This is a lower bound of the local-normal scale, **not** a local CLT or an assertion that its constant is exact. In particular the actual level width is superexponentially larger than the old binomial prediction.

## Exact census and scorecard
Enumerate all masks through n7 by full permutation orbits. For independent n7/n8 replay, start singleton and extend every canonical representative by all possible last-vertex contacts, canonicalize by sorting ascending scores and minimizing within equal-score permutations. The orbit size census independently gives A_n. Hamilton paths use subset-last DP. 
|n|classes|distinct H|maximum H|widest H|W_n|
|--:|--:|--:|--:|--:|--:|
|3|2|2|3|1,3|1|
|4|4|3|5|3|2|
|5|12|7|15|3|3|
|6|56|19|45|15|6|
|7|456|77|189|91|15|
|8|6880|320|661|345|49|

The remaining n7 scorecard: 2986 blue, 1100 black gives blue fraction 73.0798%, not the sampled 77%; degree-H correlation +0.1867504 (less, not more, than n6's +0.1968149); H-interval nonconnectivity occurs already at [5,9] with 13 classes, a component of size 10 containing canonical mask4 and a class mask151 outside it (lex minimum permutation mask, bit1 for i→j with i<j). Automorphism-order histogram is 1:399,3:47,5:4,7:1,9:4,21:1. There is exactly ONE class of Aut order7 among the three regular classes, not all three: at n7 a regular vertex-transitive tournament with Aut order21 is possible and a third regular class need not have a 7-cycle symmetry. Reproducing the actual canonical classes is essential; the earlier scorecard treated approximate sampling as exact confirmation.

## Archive lenses
- [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a): a spectral scalar extremum is not the level census.
- [Finite H gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): keep the support and multiplicity separate; here using all admissible odd slots is only a lower bound.
- [Source padding and monotonicity](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76): support inclusion under padding is a different statement from growth of the widest level and does not prove a permanent moat.
- [Eight-site maximizer census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) and Gauss's degree-H covariance supply independent controls.

Next question: prove a uniform local upper bound W_n=O(A_n sqrt(n)/μ_n), or find a persistent high-multiplicity arithmetic fiber violating that scale. No exact all-order Hamilton height coverage is claimed.
