# The simple metagraph is asymptotically regular but not a uniform expander

Transfer 1248 audits the metadata-only [Opus S235b](https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78). Its commit title asserts that the simple metagraph approaches a regular expander; the session diff contains only the start marker. We preserve the valid typical-degree statement and disprove a uniform spectral expansion interpretation.

Let G_n be the converse-merged simple single-arc-reversal graph with loops removed, N=binom(n,2). The normalized Laplacian has first nonzero eigenvalue λ_n. Then
`λ_n ≤ (4+o(1))/N`.
In particular λ_n→0, and the conductance tends to zero at least along the bound O(1/n) by the standard Cheeger inequality. A graph of growing degree can have expanding absolute degree scale in another convention; the statement here is explicitly about normalized spectral expansion. It does not claim a matching lower bound on the simple graph.

## Proof
Under uniform labeled tournament sampling let X count directed triangles. Individual triangle cycle indicators have probability 1/4; distinct triangles are independent pairwise, including when they share an arc (condition on that arc, each independent branch has probability 1/4). Hence E X=binom(n,3)/4 and Var X=3 binom(n,3)/16. Reverse one fixed arc e. For each outside vertex the change in its triangle indicator takes values +1,−1 each with probability1/4 and 0 otherwise. These changes are independent conditional on the old orientation of e, with conditional mean zero and variance1/2. Therefore
`E[(X(T^e)−X(T))²]=(n−2)/2`.
For the physical cube random walk the normalized Rayleigh quotient of X is precisely 4/N.

To transfer to the ordinary simple merged graph, exponential exceptional bounds suffice because X and its single-flip change are polynomially bounded. The partial-permutation separation argument of [Transfer 1227](https://github.com/eliottcassidy2000/each-problem/commit/926c3268747487090030c9472e52f0c0a118ade7), at zero deletion depth, excludes every nonidentity ordinary relabeling with ≤2 mismatches with exponentially high probability. For an anti-alignment with ≤2 mismatches, at most three vertices can be pointwise fixed (four fixed sites would force six reversed edges). Its moved support is at least n−3, so the same disjoint-comparison bound with opposite prescribed signs, union-bounded over ≤n! maps, gives exp(−Ω(n²)). It follows that outside an exponentially small labeled exceptional set, every N physical neighbors of T is a different merged class, distinct also from T, and T is rigid and not self-converse.

The fraction of exceptional UNLABELED classes is exponentially small as well. Indeed the expectation of |Aut(T)|−1 equals the sum of fixed-tournament probabilities over nonidentity ordinary permutations. For moved support k≥2, the disjoint-comparison bound used above is exp(−Ω(kn)); summing over at most n^k permutations gives exp(−Ω(n)). The contribution from a nonrigid class to unweighted class statistics is controlled by this sum because |Aut|≤2(|Aut|−1) for |Aut|>1. Rigid classes have equal labeled multiplicities, and self-converse classes are controlled by the stronger anti-alignment bound. This also reproves that typical simple degree is N.

Now compute the simple-graph Rayleigh quotient
`R=Σ_{unordered uv edge}(X_u−X_v)² / Σ_v deg(v)(X_v−μ_deg)²`,
where μ_deg is degree-weighted mean. On the good classes the degree equals N and the numerator's directed-edge sum coincides exactly with a physical flip sum. Label-to-class averaging agrees there because every good merged class has exactly 2n! labeled representatives. The bad-class contributions and all errors in the mean, variance, and numerator are bounded by exp(−Ω(n)) times polynomials in n (including the score bounds, degrees and possible flip differences). Thus the simple quotient equals (1+o(1)) times the physical Rayleigh quotient, as claimed. This is a valid test function on the merged graph since X is invariant under relabeling and converse.

For contrast the earlier [weighted bottom eigenmode](https://github.com/eliottcassidy2000/each-problem/commit/21c59c21cb0f455c93eae1228c1f5eebff59365f) pertains to a different operator retaining physical multiplicity and loops. We have not silently equated that spectrum with the simple graph; the present Rayleigh upper bound uses exponential control of exceptional orbit weights.

## Exact finite test
The independently enumerated merged graphs through order seven supply the following degree-centered Rayleigh values and scaled N·R:
```json
{"3":{"N":3,"vol":2,"mean":0.5,"E":1,"V":0.5,"R":2,"normalized":6},"4":{"N":6,"vol":6,"mean":1,"E":6,"V":4,"R":1.5,"normalized":9},"5":{"N":10,"vol":42,"mean":2.6666666666666665,"E":46,"V":83.33333333333333,"R":0.552,"normalized":5.5200000000000005},"6":{"N":15,"vol":286,"mean":4.961538461538462,"E":379,"V":1082.5769230769224,"R":0.3500905958006184,"normalized":5.251358937009276},"7":{"N":21,"vol":4246,"mean":8.799105040037682,"E":5901,"V":27955.636599152196,"R":0.21108444370674637,"normalized":4.432773317841674}}
```
At order seven N·R≈4.43277. For replay compute directed-triangle counts at every representative, sum squared differences on all simple edges, then divide by the degree-weighted centered square norm. These values are upper bounds on normalized λ_n, not exact eigenvalues. A sparse typical graph may still have interesting local cube geometry and is not a uniform normalized expander.
