# S302: diameter is asymptotically half-scale, radial palindrome fails, and Gaussian distance kernel is not automatically PSD

Source [S302](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135) proposes an approximately 0.4 chart-diameter ratio, a palindromic radial profile, and Gaussian-kernel usage for tournament similarity. The [full-edit quotient theorem](https://github.com/eliottcassidy2000/each-problem/commit/adf6b97bcbc7d6e0eebca39dec028cd965eeb0dc) permits exact correction without assuming general simultaneous-chart equality.

Let N=binom(n,2), m=binom(n−1,2), d the ordinary or converse-merged wiggly shortest-path metric, and f(T)=d(T,transitive), the feedback-arc minimum. For any T,U a random relabeling of U has expected disagreement N/2 with T, since each unordered pair has unbiased orientation; hence d≤floor(N/2). For a uniform random labeled tournament T, and any fixed linear order, its feedback count has Bin(N,1/2) distribution. Union bounding n! possible orders and Hoeffding yields

Pr(f(T)≤N/2−t) ≤ n! e^(−2t²/N).

Taking t=√[(N/2)(log(n!)+1)] establishes existence of a tournament at distance at least N/2−O(n^{3/2}√log n) from transitive. Since f is identical for ordinary or converse-merged classes, both diameters satisfy

diam = N/2 + O(n^{3/2}√log n), diam/m→1/2,

and the transitive eccentricity has the same asymptotic. This proves the worst-case **wiggly graph diameter** scale, not a tight upper bound for simultaneous-chart completion order. In particular the archived finite 0.4 ratio does not extrapolate.

Moreover the radial distance of a uniform ordinary or merged class concentrates near N/2: transfer the labeled event by its class count. There are at most n! (or 2n!) labeled boards per class, hence the uniform class probability is at most 2n! times the labeled probability bound above. Choosing slightly larger t=O(n^{3/2}√log n) still gives exponential decay. A radial shell distribution palindromic across [0,max f] would have median around (max f)/2≈N/4, contradicting concentration at N/2, so palindromicity cannot persist for all large orders. Exact direct chart canonicalization and min Hamming weight replay gives merged radial profile n=4: (1,2), n=5: (1,4,4,1), n=6: (1,6,13,11,3); ordinary n=6: (1,10,22,19,4). The n=5 palindrome already fails at six.

## Explicit Gaussian-kernel obstruction

A genuine metric on classes can define Rips complexes and k-medoids directly, but exp(−t d²) is not automatically a positive semidefinite kernel. The ordinary n=4 classes form a diamond: transitive A and strong C are adjacent; the two distinct H=3 classes B,D are each adjacent to A and C but not each other. All distinct distances one except d(B,D)=2. Put weight +1 on B,D, −1 on A,C. Squared-distance quadratic sum is 2(4+1−4)=2>0. Thus the squared metric is not of negative type, and the Gaussian matrix has quadratic value

4+2e^(−4t)−6e^(−t).

At the explicit positive t=log(10/9) this equals −439/5000. Therefore this is not a valid positive-semidefinite Gaussian kernel for arbitrary bandwidth.

The same obstruction exists in converse-merged n=5. Lexicographic chord order (0,2),(0,3),(0,4),(1,3),(1,4),(2,4); take representative masks (0,2,1,4). The exact minimum chart distance matrix is [[0,1,1,1],[1,0,1,1],[1,1,0,2],[1,1,2,0]] (enumerated all 64 words, canonicalized all 5! permutations with converse, measured each pair's minimum; equality with the graph metric was checked independently in S299). The same weight signs on first two versus last two give exactly the preceding negative Gaussian value. This is a four-item concrete ML failure, not a general claim about all positive kernels. A safe alternative is a kernel on actual labeled chart words, or a positive semidefinite averaged feature kernel across fibers; metric-based clustering need not use a Gaussian kernel.

Three archive lenses: [perspective/class fibers](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6), [radius versus pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [signed covariance mode cancellation](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179). The [peer's named two-coordinate Smith correction](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) distinguishes scalar spectral reads from actual integral marks; positive definiteness is another additional structural requirement. For real labeled leaderboard snapshots where identity of competitors matters, relabeling is not allowed, and one should compare named outcomes rather than unlabeled edit distance. No OEIS submission or unrestricted common-spine result is made.
