# S304: distance-matrix concentration is not one-dimensional tournament geometry

Source: [March 24 S304](https://github.com/eliottcassidy2000/math/commit/2858dbd0f8e2762031dbebbed658a5ceda773480). The archive reports small-order distance profiles and dominance of the largest distance-matrix eigenvalue, extrapolating an effectively one-dimensional H-axis. For the actual physical quotient metric, a rank-one spectral dominance does occur asymptotically for an entirely different reason: almost all class pairs are nearly equidistant. At the same time, bounded-distortion Euclidean embeddings must have dimension quadratic in tournament order.

Let N=binom(n,2), K be the number of ordinary or converse-merged tournament classes, and d shortest wiggly class distance. The [S287 support equality](https://github.com/eliottcassidy2000/each-problem/commit/f3f6a50f8cc5629b017a41b383b904d9aa4ab93e) and [S301 metric equivalence](https://github.com/eliottcassidy2000/each-problem/commit/54d653143738adc3cfa332b2871b7808f624e224) identify this distance with the full physical cube quotient under relabelings (and converse if merged). We do not assume the open all-order minimum pinned-Hamming equality.

## Almost equidistant pairs

Every class has at most 2 n! labeled representatives, hence K≥2^N/(2n!). For a fixed class choose a physical representative. Every class at distance ≤r has some representative within its radius-r labeled Hamming ball, so the number of such classes is ≤V_N(r)=Σ_{j≤r} binom(N,j). The same argument holds in the ordinary and merged case. Also d≤floor(N/2) for every pair: averaging physical mismatches over uniformly random target relabeling gives N/2, since each ordered vertex-pair contact is evenly oriented under this averaging.

For two uniformly chosen classes (or one fixed class and the other uniform),

Pr(d≤N/2−t) ≤ 2 n!·V_N(floor(N/2−t))/2^N ≤ 2n! exp(−2t²/N),

using the elementary binomial Hoeffding bound. Thus almost all pairs lie within O(sqrt(N n log n)) of N/2, with the same estimate uniform in the first class. In particular this is an absolute, not H-conditioned, geometric concentration. For t=sqrt(N(n log n+log n)), the exceptional fraction is at most 2n!e^(−2n log n−2log n)=exp(−Ω(n log n)).

## Why the distance matrix has a dominant eigenvalue

Let D be the K×K matrix of distances and J the all-ones matrix. Write D=(N/2)J+E. The previous bound gives

||E||_F²/K² ≤ t² +(N/2)²·2n!exp(−2t²/N) = O(N n log n).

Hence ||E||_op≤||E||_F≤O(K sqrt(N n log n)). The symmetric rank-one matrix (N/2)J has one eigenvalue KN/2 and all others zero. Eigenvalue perturbation gives the leading eigenvalue asymptotic to KN/2, and every other eigenvalue bounded in absolute value by O(K sqrt(N n log n)). Thus the ratio of the leading eigenvalue to the largest remaining eigenvalue magnitude is at least of order sqrt(n/log n) (if the denominator vanishes interpret it as infinite). Crucially the leading component is constant in *both* class coordinates; it does not establish any one-dimensional coordinate, whether H or something else. Centering by subtracting that near-constant baseline is necessary before making dimensional claims.

## An exponentially large packing and a quadratic dimension lower bound

Greedily select classes, deleting the radius-floor(N/3) ball at each step. This constructs a set P of pairwise distances >floor(N/3) with size ≥K/V_N(floor(N/3)). The standard binomial entropy bound V_N(floor(N/3))≤2^{h₂(1/3)N}, where h₂ is binary entropy. Consequently

|P| ≥ 2^{(1−h₂(1/3))N}/(2n!) = exp(Ω(n²)).

The global diameter is at most N/2. Suppose an embedding into Euclidean R^d has finite distortion L≥1. Rescale it to satisfy d(x,y)≤||F(x)−F(y)||≤L d(x,y). The image of the packing lies inside a Euclidean ball of radius LN/2 about any chosen image point, and distinct image points are separated by >N/3. Disjoint open balls of radius N/6 around them all fit inside radius LN/2+N/6. Comparing Euclidean volumes gives |P|≤(3L+1)^d. Thus

d ≥ ((1−h₂(1/3))N log 2 − log(2n!))/log(3L+1).

For bounded distortion, d=Ω(n²); for dimension one, L≥exp(Ω(n²)). The lower bound also holds for line embeddings by any scalar coordinate, including Hamilton height. The positive Gaussian/Laplace kernel failures in [S302](https://github.com/eliottcassidy2000/each-problem/commit/d932024adf3b24dd40e1a7090790a0501cd5d47a) are complementary local obstructions.

## Landmark count

If k distance-to-landmark coordinates resolve all K classes, each coordinate is an integer from 0 to floor(N/2), hence (floor(N/2)+1)^k≥K. So the metric dimension is at least log K/log(floor(N/2)+1)=Ω(n²/log n), ruling out a constant 8–10-landmark exact description at increasing n. This is a cardinality bound; it does not determine the optimum growth or settle whether the unlabeled *full profile* of distances is asymptotically injective.

The archived finite profile observations may remain numerically correct. What fails is their all-order one-dimensional inference: rank-one dominance of the uncentered distance matrix and high-quality small-sample embeddings are not evidence of bounded-distortion line geometry. All bounds here hold for both ordinary and converse-merged physical quotient metrics.

Independent review confirmed the ball-counting, concentration, eigenvalue and packing proofs.