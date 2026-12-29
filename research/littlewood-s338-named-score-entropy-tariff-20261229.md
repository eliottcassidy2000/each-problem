# S338 — entropy tariff of actual tournament scores; limits of the compression claim

Source [S338 critical audit](https://github.com/eliottcassidy2000/math/commit/fa5dd90d12900f240b8540a3357f6f5670b71550), [program](https://github.com/eliottcassidy2000/math/blob/fa5dd90d12900f240b8540a3357f6f5670b71550/04-computation/devils_advocate_s338.py), [saved results](https://github.com/eliottcassidy2000/math/blob/fa5dd90d12900f240b8540a3357f6f5670b71550/05-knowledge/results/devils_advocate_s338.out).

The original session honestly abandoned the strong benchmark claim. We can now prove the asymptotic information available in *the actual named score vector*, not a row-weight surrogate. All entropies below are in bits.

## Theorem

For a uniform labeled n-vertex tournament T, M=binom(n,2), actual outdegrees D=(D₁,...,Dₙ), n≥2,

    Σ_{k=0}^{n−1} H(Bin(k,1/2)) ≤ H(D)
      ≤ (n−2)/2 log₂(2πe(3n+1)/12) + 1/2 log₂(2πe/3).

Consequently H(D) = (n/2)log₂ n+O(n), and H(T|D) = M−(n/2)log₂ n+O(n).

Proof of lower bound: chain rule writes H(D)=Σ_i H(D_i|D_1,...,D_{i−1}). Expose every arc incident with any of vertices 1,...,i−1. This contains the preceding scores exactly, so conditioning on it only lowers the entropy of the i-th score. Given those arcs, D_i is a known integer plus an independent Bin(n−i,1/2). Sum over i. In particular the score entropy is genuinely n/2 log₂ n up to O(n), because the peak probability of a binomial is O(k^{-1/2}) by the central-binomial Stirling bound, giving entropy at least (1/2) log₂ k−O(1). Sum through n−1 and use Stirling again. (The earlier [S327 binomial entropy expansion](https://github.com/eliottcassidy2000/each-problem/commit/8f79db1a98451e4b689e8c7ab8295709ba9d6e30) gives finer asymptotics for the lower bound.)

For the upper bound, D_n is determined by ΣD_i=M. Let Z be the first n−1 coordinates plus independent uniform jitter on [−1/2,1/2] in each coordinate. The density is constant on disjoint unit cubes (up to measure-zero boundaries), so the continuous differential entropy is exactly H(D). Each score has variance (n−1)/4; every pair has covariance −1/4 from the one shared arc, all other arcs independent. Thus Cov Z=(n/4+1/12)I−J/4 in dimension n−1. Its eigenvalues are (3n+1)/12 with multiplicity n−2 and 1/3 in the constant direction. Comparing its density with a Gaussian of equal mean and covariance by nonnegative relative entropy gives h(Z)≤(1/2)log₂((2πe)^{n−1}det Cov Z). This proves the bound, including n=2 where the first multiplicity is zero.

Finally D is a deterministic function of T and H(T)=M; hence H(T|D)=M−H(D). Even supplying the entire labeled score vector for free does not permit average half-size lossless compression of uniform labeled tournaments: the surviving fraction tends to one. The relative information gain of all scores is (log₂ n)/n+O(1/n), not a constant. This is an average uniform-source claim, not a count of a particular regular score fiber. A nonuniform source may have a smaller entropy and better compression for independent reasons.

## Walsh degree is not source entropy

For each labeled directed Hamilton path P, its indicator is a product of n−1 factors (1±x_e)/2 in independent edge signs x_e. Thus H(T), the number of Hamilton paths, is a polynomial of Walsh degree ≤n−1. Reversing all arcs leaves H unchanged (reverse each path), so odd terms vanish. This global symmetry and degree cutoff describe the observer, not the support of the uniform input distribution. Its integer value lies between 0 and n!, so H(H(T))≤log₂(n!+1), and even that entire observer supplied for free leaves H(T|H(T))≥M−log₂(n!+1)=M−O(n log n). More generally, supplying both the observer and all named scores costs at most their individual entropy sum, again o(M). Low polynomial degree, radial/spectral band constraints on a scalar observable, and source redundancy are different assertions.

All these statements are independent of the existence of an efficient rank codec. In particular the exact count of a score fiber may still be hard; the entropy bound already blocks the claimed universal factor of two under the specified source.

## Source audit

The saved trials use five synthetic arrays, not actual photographs or named standard corpora. The raw 65536-byte pure-noise case expands to 65562 bytes both for gradient+zlib and zlib; labeling the tie a win is a deterministic tie-break, not strict improvement. Gradient+zlib wins strictly only text-on-gradient (171 versus best other 195). It loses high-noise (65562 versus 62700), artifact simulation (36938 versus 30993), and random walk (4715 versus 3956). The artifact simulation casts negative values to uint8 before clipping (the saved warning explicitly records this), so it wraps rather than clamps at zero. Its simulated artifacts are not a validated corpus. The historical gradient predictor and JPEG-LS-style median prediction are distinct: for a=b=100,d=0, clamped gradient=200 whereas the median predictor is 100. In that same valid-range example the Paeth neighbor choice is 100, not gradient. No claim of novelty or general superiority follows.

Three archived connections: [S326 class versus labeled entropy](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af) distinguishes losing vertex names from actual source coding; [S329 Ferrers row/range queries](https://github.com/eliottcassidy2000/each-problem/commit/f1e995a2abf4e42f7d6a10ad579e0158350fc12b) separates known linear constraints from side information; [S337 Farey chambers](https://github.com/eliottcassidy2000/each-problem/commit/3052005c24f64333fb3a284de463441e13917fd0) proves finite parameter complexity without inferring a compression gain. A possible new direction is the relative entropy between physically named prime-gap or Collatz carry distributions and a uniform score-conditioned model, which would require actual arithmetic control rather than an assumed analogy.

Independent review PASS: chain lower bound, jitter entropy identity, covariance eigenvalues, and the Walsh-degree argument were checked independently.
