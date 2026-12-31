# S328 transfer: exact universal triangular code regret and sparse-delta sphere

Actual source [S328](https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c) contains two errors before the performance claims. Both strict triangles of N by N have N(N-1)/2 cells, not unequal counts; its displayed sum is N²-N+1, not N². The actual splitter gets both sizes correct, but it flattens the upper triangle in decreasing row lengths and then re-slices it as increasing lengths, so the estimated upper score blocks are not the original rows. The code measures sums of log2 binom(l,w) and diagonal raw bits; it never writes a lossless bitstream, never transmits the weights, and therefore its reported 1.49x gradient and delta ratios are not demonstrated compression. A genuine repair follows, with sharp resource costs.

## Two different minimax benchmarks: weights supplied or Bernoulli model learned

For a binary block length l and weight w, the conditional enumerative rank cost with weight supplied is log2 C(l,w). If a single prefix code must work with no weight provided, the exact minimum worst-case excess ideal (real lengths satisfying Kraft) above that benchmark is log2(l+1). Indeed summing 2^-log2 C(l,w) over every block gives l+1, each weight contributing one. Adding log2(l+1) to each ideal length makes Kraft an equality, equivalent to encode uniformly distributed weight then uniformly distributed rank. Integer prefix lengths can be achieved within one extra bit per whole message. This proves the cost is unavoidable, not automatically supplied by triangularization.

A better universal reference is the fitted Bernoulli likelihood ℓ_0=l h_2(w/l), using h_2 the binary entropy and 0^0=1. Define
Z_l=sum_(w=0)^l C(l,w)(w/l)^w(1-w/l)^(l-w).
The exact minimum worst-case excess ideal length above ℓ_0 is log2 Z_l. Proof by the same Kraft sum; normalized likelihood P(x)=2^-ell_0(x)/Z_l gives equality. This is the classical normalized maximum-likelihood (Shtarkov) construction specialized here to actual triangular blocks; an existing information-theoretic principle, not a claim of inventing NML. One can encode the weight with probability C(l,w)(w/l)^w(1-w/l)^(l-w)/Z_l, then its uniform rank. This is a real lossless codec (all probabilities rational, bounded arithmetic coding or integer Shannon lengths); no hidden weight, adaptive row order, or external fitted p. Pointwise regret and relative compression are different: under uniform random input expected length is at least l by Kraft and entropy, while biased/sparse data may benefit.

Exact asymptotic:
Z_l=sqrt(pi l/2)+O(1), log2 Z_l=(1/2)log2(pi l/2)+O(l^-1/2).
For 1<=w<l, Stirling gives the summand
(2 pi l x(1-x))^-1/2 [1+O(1/w+1/(l-w))], x=w/l.
The summed error is O(1): on w<=l/2 the leading factor is O(w^-1/2) so the relative error sums like w^-3/2, with the other half by symmetry. The integral of [x(1-x)]^-1/2 over (0,1) is pi; its Riemann sum error is O(l^-1/2) after normalization, by integrating the first/last mesh cells and monotone comparisons on the halves. Two endpoint summands equal 1. This proves the formula.

For an N-square, fix the correct two actual triangle row banks (reverse the upper row order or retain its decreasing lengths) and N diagonal bits. Each length l=1,...,N-1 appears twice. Normalize the product of separately fitted row likelihoods: the minimax ideal excess over the sum of the independently fitted l h_2(w/l) values plus the N raw diagonal bits is EXACTLY 2 sum_l log2 Z_l, since the rectangular product Kraft sum factorizes and diagonal raw bits have total weight one. Thus the sharp regret equals
log2((N-1)!)+(N-1) log2(pi/2)+O(sqrt N).
This is a growing overhead O(N log N) on arbitrary binary squares, o(N²) relative to raw size. It is the price of fitting a separate Bernoulli parameter in every actual row block. It does not mean every matrix compresses, nor removes the labeling complexity. If all rows instead share one Bernoulli parameter, the benchmark changes and only log2 Z_(N²)=log2 N+O(1) overhead is required; the structural tradeoff is shared parameter versus many literal local parameters.

Finite evaluations (numerical, not proof):
1: Z=2.00000000, regret=1.00000000, normalized=1.59576912
2: Z=2.50000000, regret=1.32192809, normalized=1.41047396
4: Z=3.21875000, regret=1.68650053, normalized=1.28409547
8: Z=4.24501801, regret=2.08577067, normalized=1.19749747
16: Z=5.70425825, regret=2.51203930, normalized=1.13783490
32: Z=7.77404548, regret=2.95866555, normalized=1.09650887
64: Z=10.70578125, regret=3.42031817, normalized=1.06774720
128: Z=14.85530068, regret=3.89290590, normalized=1.04765074
256: Z=20.72610590, regret=4.37337718, normalized=1.03356499
512: Z=29.03048656, regret=4.85949685, normalized=1.02366863
1024: Z=40.77595410, regret=5.34964673, normalized=1.01670326

## Sharp sparse-delta resource bound

With a previous P-pixel frame known and each pixel in an alphabet of size Q=2^b, if at most k pixels may change, there are exactly S(P,k,Q)=sum_{j<=k} C(P,j)(Q-1)^j possible next frames. A single code across this sphere needs at least log2 S in worst-case ideal bits by counting; enumerating changed-position subset and new values achieves ceil(log2 S) in a fixed-length code. For k=floor(alpha P), 0<alpha<1-1/Q, the largest term dominates within a polynomial, so
log2 S=P[h_2(alpha)+alpha log2(Q-1)]+O(log P).
The O(log P) follows immediately from Stirling and the at-most P+1 terms. At 5% change and b=8 this is about .6861 bits/pixel, so worst-case ratio relative to the full frame is about 11.66:1, NOT 20:1 guaranteed. If each changed value also has at most 20 possible nonzero offsets, achieved with an interior-valued base frame, replace Q-1 by 20; the limiting worst-case ratio is about 15.94:1. The source's repeated random modifications can accumulate offsets beyond the latter model, so no such sharper radius is automatically assumed for that demo. Images with structural priors can do better in expectation, not universally. This exact packing read counts physical changed locations rather than separately charging their potentially correlated bitplanes.

Three archive lenses: [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [fixed-short observer scan compression](https://github.com/eliottcassidy2000/math/blob/dc1ccb6716a2e28b2be2dc850d78404b0c02d3ff/05-knowledge/results/tic4.out), [adaptive weighted prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). This complements the [exact rank leakage](https://github.com/eliottcassidy2000/each-problem/commit/97814c84446c64d52727887befa9f71c641de936) and [correct square gluing](https://github.com/eliottcassidy2000/each-problem/commit/8277e58aeea74f7865e08a8c699c18e6adc716a9). It is a bounded model-selection/resource theorem, not a universal compression claim and not an assertion of tournament semantics for every binary relation.
