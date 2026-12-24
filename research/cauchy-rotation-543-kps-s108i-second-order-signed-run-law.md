# S108i transfer 543 — the second-order signed succession law

Historical source: [S108i](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6). The attempted insertion is not exhaustive: deleting the largest letter can expose a forbidden reverse succession (e.g. 2,3,1 becomes 2,1). The claimed q=1 EGF is also shifted: the EGF for the full n-index with D_0=1 is 1+ integral from 0 to t of exp(-z)/(1-z)^2 dz; its derivative, not itself, is the stated EGF. The preceding exact run-composition transfer [536](https://github.com/eliottcassidy2000/each-problem/commit/6868e5c2065ba8a36ed0057b1a62cd2e6fc8fa2d) gives an ordinary GF. Here is a uniform two-term correction and a direct physical proof.

Let U,V count forward and backward consecutive-value successions of a uniformly random permutation of n sites. Set x=u-1, y=v-1, s=x+y, a_j=x^j+y^j. On every fixed compact complex polydisk,
```
E[u^U v^V] = exp(s) [1 + (a_2-s²-s)/n
 + (s⁴/2+2s³+s²-a_2(s²+3s+1)+a_3+a_2²/2)/n²] + O(n^-3).
```
In particular, D_n(q) = n! E[q^U 0^V] has the uniform expansion
```
D_n(q)/n! = exp(q-2) [1+q/n-(q-2)(q-1)/n²] + O(n^-3).
```
The Hertzsprung specialization q=0 has no first-order term and second-order coefficient -2. The q=2 energy has first correction 2/n and no second-order term. At q=1 the exact identity D_n(1)/n! = sum_{k=0}^{n-1} (-1)^k (1-k/n)/k! implies exponentially small error after 1+1/n. These are statements about permutation weights, not a deterministic Hamilton tail.

## Proof

Select k of the n-1 consecutive-value edges in the expansion of the PGF. Each contiguous selected run of length l must have a uniform direction; contracting its l edges gives exactly (n-k)! permutations. The run weight is a_l. For r nonempty runs of lengths l_1+...+l_r=k, their placements among the n-1 edges number binom(n-k,r). Thus the exact PGF is the empty term 1 plus
```
sum_{k=1}^{n-1} 1/(n)_k sum_{r=1}^{min(k,n-k)}
 binom(n-k,r) sum_{l_i>=1, sum l_i=k} product_i a_{l_i}.
```
Use j=k-r (defect); define binomial coefficients with impossible indices as zero. For j=0 the placement factor is 1/k! times 1-k²/n+k²(k-1)²/(2n²)+O(poly(k)/n³). For j=1 the length weight is (k-1)a_2 s^(k-2), and the placement factor is [1-(k-1)²/n+O(poly(k)/n²)]/[n(k-1)!]. For j=2 the length weight is (k-2)a_3 s^(k-3)+binom(k-2,2)a_2² s^(k-4), retaining only defined terms, and placement factor 1/[n²(k-2)!]+O(poly(k)/[n³(k-2)!]). Summing with the falling-factorial identity sum (k)_b s^k/k!=s^b exp(s) gives the displayed formula. Substitution y=-1 gives the simplified q law.

Uniformity: for |x|,|y|<=M with M>=1, the absolute total of k-selected terms is bounded by (2M)^k/k!, since the number of selections is binom(n-1,k) and every run choice has absolute weight <=(2M)^k. Thus k>log n is o(n^-B) for each fixed B. For k<=log n, the placement factor is <=exp(O(k²/n)) n^-j/(k-j)!, and the compositions number binom(k-1,j). All j>=3 together are bounded by O((2M)^k k^6/(k! n³)), summably. The Taylor errors of j<=2 are also summable by the same factorial domination. This proves the compact uniform bound; Cauchy estimates also give any fixed PGF derivative with O(n^-3) error on smaller disks.

## Replay

For n=1..8 enumerate all permutations, count U and V, and sum u^U v^V; independently enumerate all masks of n-1 edges and contract runs as above. All 64 comparisons at (u,v)=(0,0),(1,0),(2,0),(3,0),(0,2),(2,2),(-1,3),(4,-2) agree exactly in integer arithmetic. The identity is valid at u or v zero with 0^0=1.

## Cross-topic lenses

* [Joint wheel deadline correction](https://github.com/eliottcassidy2000/math/commit/2ff1140da6a6ecc2ee814867d10ee436423cc212): actual competing named holes, not independent-noise fitting; here the second correction likewise retains adjacent marks.
* [Balanced clean-bank adjacent obstruction](https://github.com/eliottcassidy2000/math/commit/2b728d7ec4b730a4a19f4483a4663e96ab9494c2): physical runs distinguish event probabilities before the factorial sum.
* [Receiver-block independent cuts](https://github.com/eliottcassidy2000/math/commit/9cf7a5b9c564539832d32153d846ca47bbc12f1c): decompose actual connected components before multiplying weights. This is a structural parallel, not a proof of the clique conjecture.
* Peer [specified anti-involution even-run expansion](https://github.com/eliottcassidy2000/each-problem/commit/f77f00d5591d69c212ebb28351877f2c2b4b7533) likewise prices the physical runs. For the conditioned Hamilton variance it would need the joint two-path occurrence graph with same-orbit signed coincidences, not just the single-path run count; the present PGF is not that variance.
* Supporting concept [rooted size change](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md): deletion need not transport the same fiber, as the exposed reverse seam demonstrates.

No assertion about Gilbreath, Collatz convergence or a Hamilton extremum.
