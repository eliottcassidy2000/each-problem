# All-length Walsh cycle-count amplitudes and covariance

Transfer [opus S35c8 / THM-081](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac). The archived coefficient sum over cycles has a closed contraction formula and exact overlap covariance. Work with directed simple k-cycles counted up to rotation (k>=3) in a uniformly random labeled n-tournament.

If S is a disjoint union of r nontrivial even-edge paths, d=|S|, vertices used d+r<=k and b=k-d>=1, the Walsh amplitude is
```
hat t_k[S] = epsilon_S 2^(r-k) binom(n-d-r,k-d-r)(k-d-1)!.
```
Choose the extra vertices, contract each required path and order the b atoms cyclically, and choose its two orientations independently. Each contributes epsilon_S/2^k. This also covers a single contracted atom closing one even-edge path into an odd cycle. At S empty (r=d=0) the mean is (n)_k/(k 2^k). If S is exactly an undirected k-cycle, it has two directed orientations; they cancel for k odd and give signed 2^(1-k) for k even. Every other support either cannot fit into a simple k-cycle or has an odd-edge path component whose reversal cancels. In the archive's parity explanation the relevant flip is of the |S| selected edges, not all k edges.

For d=2s>0, the number of named supports with r even paths is
```
N(n,d,r)=(n)_(d+r)/(2^r r!) binom(s-1,r-1).
```
This counts ordered compositions of s into r positive half-lengths and ordered disjoint path vertex lists, then divides by 2^r orientations and r! component order. Consequently the exact covariance Cov(t_k,t_l) is the sum over shared admissible (d,r) of N times the product of the displayed amplitudes (common signs square to +1), plus when k=l is even the full-cycle contribution (n)_k/(2k)*2^(2-2k). No shorter full cycle can appear in a longer one.

For normalized counts t_k/E t_k and t_l/E t_l at fixed k,l, the wedge d=2,r=1 term gives exactly 2kl/(n)_3: its amplitude normalized by the mean is 2k/(n)_3, and there are (n)_3/2 wedges. All other even-path terms have d+r>=5 and are O(n^-5), since a normalized path coefficient is O(n^(-d-r)). The full-cycle term gives 2k/(n)_k if k=l even. Thus covariance equals
```
2kl/(n)_3 + 1_[k=l even] 2k/(n)_k + O_{k,l}(n^-5).
```
At length 3 this is exact without remainder, and length 4 has only its wedge and full-cycle contributions. The shared leading fluctuation is the wedge/score-square register, whereas same-length even cycles add an orthogonal cycle-only term. This is a cycle statistic, not a Hamilton-extremal claim. The previously proved weighted OCF contraction sums these paths over cycle collections rather than replacing that collection datum by individual cycle counts.
