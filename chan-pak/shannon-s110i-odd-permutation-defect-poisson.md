# S110i: the deficit is an odd-cycle permutation register, with a new Poisson scale
[Actual archived S110i receipt](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) correctly finds the k=3 scalar deficit 4 binom(g+1,3), but attributes it to nonexistent interactions changing the already correct even-path coefficient magnitude. Here is the exact alternative permutation register behind it.

As proved in S110f, S_k(g)=[z^k] exp(2g atanh z) and the true normalized even Walsh energy is S_k(g)/(n)_(2k), g=n-2k. Expand
```
k! S_k(g) = sum_{pi in S_k: every cycle odd} (2g)^#cycles(pi).
```
This follows by partitioning the labeled k letters into cycles: a cycle of length l has (l-1)! orders and the exponential formula gives 2g z^l/l for odd l. In particular at k=3, S_3(g)=(4g^3+2g)/3, so 2g^3-S_3(g)=(2/3)g(g²-1)=4 binom(g+1,3), exactly the source's observed deficit. Generally S_k(g)=sum_j a_j g^(k-2j) with a_j>=0, sum a_j=2 for k>=1. Therefore
```
2g^k-S_k(g)=(g²-1) sum_{j>=1} a_j g^(k-2j) (1+g²+...+g^(2j-2)).
```
This positive-coefficient quotient explains every k without inventing new block-interaction amplitudes.

## Distinct mesoscopic crossover k^3/g^2
Let k,g→∞ with k³/g²→lambda∈[0,infty). Give each odd-cycle permutation of k letters weight (2g)^#cycles and normalize. Then its count of 3-cycles tends in total variation to Poisson(lambda/12), and the probability of ANY cycle of length>=5 tends to zero. In particular
```
k! S_k(g)/(2g)^k -> exp(lambda/12).
```
This is NOT the previous component-deficit Poisson law at k²/g: it is a different exact species representation of the same scalar coefficient.

Proof: divide all weights by the identity permutation weight (2g)^k. For a specification c_l of nontrivial odd cycles (l>=3), let L=sum_l l c_l. Its aggregate relative weight is exactly
```
(k)_L / [(2g)^(sum_l (l-1)c_l) product_l l^c_l c_l!].
```
It is bounded above by product_l theta_l^c_l/c_l!, theta_l=k^l/(l(2g)^(l-1)). Now theta_3→lambda/12; since k/g→0, sum_(l odd >=5) theta_l=O(theta_3*(k/(2g))²)=o(1). Thus all configurations with a cycle>=5 have total relative mass at most exp(theta_3)(exp(sum tail)-1)=o(1). For exactly r three-cycles, relative weight tends to (lambda/12)^r/r!, dominated by a fixed exponential series. Summing gives the normalizer and total variation by dominated convergence. All quantities are finite combinatorial counts. No independence of Hamilton supports is assumed, and no actual permutation-to-tournament bijection is implied by this species identity.

Three roots: [species size versus lcm](https://github.com/eliottcassidy2000/math/commit/c0b9ea7d6305ef895136eda6f3d1daa5f7138f7d), [marked modular occupancy](https://github.com/eliottcassidy2000/math/commit/ea81c64e80d9e9a5d7d9a0952f03bb1b27da5b0e), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). This links the Walsh scalar coefficient with a genuine odd-cycle species while respecting the physical forest/abstract permutation distinction.
