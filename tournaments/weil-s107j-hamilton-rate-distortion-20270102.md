# S107j: exact asymptotic rate-distortion law and finite one-bit quantization

The [actual 460-line S107j script/output](https://github.com/eliottcassidy2000/math/commit/a7bb8732b42ee1cfc5f9f667e5de3ca840b10a32) proposes a tournament rate-distortion analogy, but mixes relative variance, entropy and coding; it also incorrectly denies the Gaussian limit from a bounded ratio of maximum to mean. Here is a precise information-theoretic transfer.

Take a uniform n-vertex tournament T, Hamilton path count H, mean μ=n!/2^(n−1), variance V, and Z_n=(H−μ)/√V. For n≥3 define the squared-error Shannon information-distortion optimum

    D_n(R)=inf E[(Z_n−Y)^2] subject to I(T;Y)≤R bits.

For each fixed R≥0, **D_n(R)→2^(−2R)**. In fact convergence is uniform for all R≥0 in square-root distortion. For the distinct problem of a single deterministic M-valued message, its optimal normalized distortion converges, for every fixed M, to the M-centroid scalar Gaussian quantization value. In particular a single binary message has optimal distortion tending to **1−2/π**, NOT 1/4.

## Proof and robustness

[Corrected uniform Walsh tail and independent-edge Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) give Z_n⇒G standard normal, and E Z_n²=1=E G². Thus W₂(Z_n,G)→0: in one dimension couple quantiles with one uniform variable, where almost sure convergence follows from continuity/strict monotonicity of the Gaussian distribution; convergence of second moments gives uniform integrability of their squares and L² convergence of the coupling. The same conclusion follows from the fixed-p Walsh moment bounds.

The information constraint really concerns H alone. Any encoder from T satisfies I(Z_n;Y)≤I(T;Y) by data processing, whereas any channel from Z_n is also a channel from T through the deterministic statistic and gives equal mutual information. This identifies the infimum with the usual scalar rate-distortion function D_X(R) for X=Z_n.

For any two square-integrable real laws X,X' with a coupling of cost w=||X−X'||₂, and any near-optimal channel X→Y, sample Y conditionally on X independently of X' given X. Then I(X';Y)≤I(X;Y) and ||X'−Y||₂≤w+||X−Y||₂. Swap X and X' and take optimal coupling to obtain the exact uniform bound
    |√D_X(R)−√D_X'(R)|≤W₂(X,X').
The Gaussian formula follows from conditional entropy: I(G;Y)≥(1/2)log₂(1/D), since conditional entropy of the error is at most (1/2)log₂(2πeD); equality by G=Y+independent N(0,D) with Y∼N(0,1−D). This proves the result, including R=0. A scalar short codebook is not that randomized information channel.

For deterministic M-message quantify by inf over M centroids C of ||dist(X,C)||₂². Distance to any closed C is 1-Lipschitz, so the same W₂ bound holds uniformly in M. Any encoder of T with M labels cannot improve upon the nearest centroid to Z_n, and every nearest-centroid encoder is allowed. For G and M=2 with threshold a, optimal conditional means leave explained variance φ(a)^2/[Φ(a)Φ(−a)]. The inequality Φ(a)Φ(−a)≥e^(−a²)/4 follows by writing the product as a double integral on u,v≥0 of (2π)^−1e^(−a²−(u²+v²)/2+a(u−v)); exchange u,v and average to introduce cosh(a(u−v))≥1. Thus explained variance ≤2/π, attained at a=0; distortion 1−2/π. The Gaussian Shannon one-bit value 1/4 is attainable only in the stochastic information sense or asymptotically coded across many samples, not by one binary label.

## Exact finite replay

Independent enumeration of all 33,864 labeled tournaments of orders3–6 by subset Hamilton DP, followed by optimal two-centroid threshold scan, gives:
 
| n | one-bit distortion / variance | optimal raw-count split (one choice) | entropy H bits |
|---|---:|---:|---:|
|3|0|1|0.8112781245|
|4|1/5|1|1.5612781245|
|5|67/323|5|2.6810400666|
|6|72446/299975|19|4.0501834962|

For each count histogram with counts c_h, N=Σ c, S=Σ hc, Q=Σ h²c, and prefix partial C=Σ c,T=Σ hc below a split, normalized explained variance is (NT−SC)^2/[C(N−C)(NQ−S²)]. All thresholds compared by exact cross multiplication. This reproduces the n5 entropy while correcting what it means. At n→∞ the rate of entropy saved relative to the m=n(n−1)/2 input bits is at most O(log n/n) by H≤n!, independently of concentration. The latter does not by itself determine the entropy's asymptotics. The W₂ result proves a distortion law but not local-limit entropy or an efficient algorithm for actual H.

The peer's even-order cospectral family is a reminder that a perfect scalar H receiver still doesn't reconstruct actual boards or recover every other invariant. No deterministic extremal or Chan–Pak theorem is asserted.
