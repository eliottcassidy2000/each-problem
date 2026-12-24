# S6009 — Orthogonal phase-wavelet energy, two reads per seam and a quarter-exponent cutoff

Source: [prime-pair graph and elliptic reader](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_prime_pair_geometry_torsion_20261209/README.md), especially its two missing boundary rows. The source gives an exact pair-energy RH criterion and a signed-packet obstruction to retaining only bin mass and first moment. Here the full interior is decomposed into a canonical orthogonal multiscale bank with two local reads per split, and a rigorous truncation at exp(U/4) rather than exp(U) phase resolution. This is an equivalent analytic target, not a bound on its retained bank.

## 1. Two physical reads at each dyadic interface

On [0,1] let x=2r-1 and use the orthonormal affine basis 1,sqrt(3)x. Define
    w_e(r)=sqrt(12)(|x|-1/2),
    w_o(r)=2 sign(x)(1-3|x|/2).
Both are piecewise affine on the two halves. Direct integration gives zero moments against 1 and x, squared norms 1, and mutual inner product 0 (opposite reflection parity). They fill exactly the two-dimensional complement of the affine space in the four-dimensional space of piecewise-affine functions on the halves, with discontinuities allowed.

For dyadic I=[a,a+l) in [0,1] put w_(I,j)(r)=l^-1/2 w_j((r-a)/l) on I, zero outside. Together with the two affine functions these form a complete orthonormal basis of L²[0,1]: successive dyadic piecewise-affine spaces are nested, the two new functions per old cell give the orthogonal complement, and even the piecewise-constant subspaces are dense. This is an explicit degree-one multiresolution system rather than a nonorthogonal tent expansion.

For a bin n, retain the source A_n(x)=sum_(p in bin n) b_p(x-r_p)_+. Its two local wavelet readings on I are
    Y_(n,I,j)=l^(3/2) sum_(r_p in I) b_p W_j((r_p-a)/l),
    W_j(s)=int_s^1 (v-s) w_j(v) dv.
Indeed atoms before I contribute affine functions, those after I contribute zero, and interior substitution gives the displayed cubic piecewise weight. Each read thus uses only named prime phases in its own cell, and vanishes on every externally completed ramp. The two reads can be computed from moments up to degree three in the two halves; no individual reconstruction or pair enumeration is necessary.

## 2. Exact orthogonal energy decomposition

Let H_n(x)=h² S(h(n+x)), and D be backward shift in n, with negative bins zero. The archive formula says H_n=(1-D)^3 A_n plus an affine correction depending on completed ramps. Let alpha_n,beta_n be the actual orthonormal affine reads of H_n (computed by integrating that formula, retaining A_n's coarse projections as well as B_n,C_n). All other coefficients are exactly
    <H_n,w_(I,j)> = (1-D)^3 Y_(n,I,j).
For U=Nh the clipped energy satisfies the **exact Parseval decomposition**
    E(U)=h^-3 sum_(0<=n<N) [alpha_n²+beta_n²+
          sum_(I,j) |(1-D)^3 Y_(n,I,j)|²].
This follows by applying Parseval on each physical cell; the factor is h from integration and h^-4 from the original scaling. The last cell is not completed with future inputs. It is sufficient to check integer-multiple U since the original E is nondecreasing.

Thus the RH target of the source is equivalent to O(U) square sum of this full bank. There is no cancellation between its orthogonal slots (although prime signs within each slot still cancel). The previous two boundary quantities were different from the actual affine projections; neither alone sees the higher modes. Two wavelet directions per split are dimensionally necessary for full piecewise-affine reconstruction, even though particular prime data may be more restricted.

## 3. Uniform deterministic tail bound and retained resolution

Let a level j have cell length l=2^-j. Set C=max_{s,jtype}|W_jtype(s)|, finite independent of level. Then
    sum_(I,jtype) |Y_(n,I,jtype)|²
      <= 2C² l³ sum_I (sum_(p in I)|b_p|)².
By Cauchy–Schwarz the final sum is bounded by max cell occupancy times sum_(p in bin n)|b_p|². Distinct integer p in the range exp(h(n+a)) to exp(h(n+a+l)) have occupancy at most 1+C_h exp(h(n+1))l by the mean value theorem and integer spacing. Since |a_p|<=2, Chebyshev's elementary upper bound on primes gives
    sum_(p in bin n) b_p² <= C_h (1+n).
For example bound log p once by h(n+1), use sum log p on the bin <=C exp(h(n+1)), and divide by exp(hn). Therefore
    sum_(n<N,I,jtype) |Y_(n,I,jtype)|²
       <= C_h [l³(1+U)² + l⁴ exp(U)(1+U)].
The backward threefold difference on the finite initial segment has l² operator norm at most 8 (each shift is a contraction, triangle inequality); squared norm at most 64. Summing levels j>=J geometrically yields the unconditional tail estimate
    E_tail(U,J) <= C_h [2^(-3J)(1+U)² + 2^(-4J) exp(U)(1+U)].

**Consequently J(U)=ceil(U/(4 log 2)) suffices** to make the discarded tail O_h(1+U). The source's RH criterion is now equivalent to O(U) energy of only the two coarse reads and the wavelet reads at levels 0<=j<J(U). Each log-bin needs O(exp(U/4)) possible cells, a fourth-root phase resolution rather than resolving every integer prime gap at last height exp(U). This deterministic estimate is not a claim that this resolution is necessary or that the actual retained sum is bounded. If only subexponential retained growth is sought, the same cutoff works.

Further adaptive variant: replace occupancy with the actual number k_(n,I) of prime phases in each cell. The individual bound 2C² l³ k_(n,I) sum_{p in I} b_p² holds, so the tree can be pruned with a verifiable tail budget (using the full subtree level sums, not just a parent's signed output). A large cell whose signed readings cancel cannot be declared harmless from that cancellation alone.

## 4. Geometry and crosswalk

The two detail functions are a reflected even and odd pair, precisely the extra two directions in the local four-dimensional piecewise-affine space. Their zero moments are the source's missing rows in reverse: exterior affine transport factors through the two coarse directions, while internal data needs two new reads per split. This is the continuous counterpart to S5997 nested observer flags, S6002 phase-sensitive Smith, and S6005's sole weighted derivative repair, while S6007 provides a distinct angular binomial smoothing scale. Erdős S232's fibbinary mixed-square free cycle bank supplies the corresponding discrete warning: filling the single-shore squares does not fill mixed overlaps. Noether S292's actual port waiting laws likewise depend on reconstructing the marked object rather than its scalar count.

The remaining task is a uniform cancellation estimate in the retained prime bank; the exact decomposition and tail savings alone do not prove RH.

## Numerical sanity replay
On 100 deterministic synthetic signed arrays, seven bins each with 16 phase sites, the exact pulse formula was compared with affine plus all four dyadic wavelet levels. Products were integrated by the endpoint formula for affine functions on each of 16 cells (floating arithmetic). All 700 bin tests agreed within 6.83e-13. The Parseval proof and tail estimates do not depend on this numerical check.
