# S94: exact critical Collatz tree clock and sharp rare rising-block exponent

**Status:** exact conditional distribution and asymptotic in the inherited Haar valuation-source model, not deterministic Collatz convergence. [S94](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session94_recursive_ports_crt_clocks_20261029/README.md) constructs the critical ternary auxiliary tree from independent accelerated valuations a=1+b+2G with b~Bernoulli(1/3), G geometric on {0,1,...} with probability (3/4)(1/4)^g. The source gives mean/variance and a growing-but-stopped hostile; we can classify the entire clock and its exponential growth event.

For a finite full ternary tree with k branch vertices, N=3k+1 total vertices, the tree consumes exactly k positive b marks. Since the G labels are independent of the b tree, conditional on *any fixed tree* of that size, the total accelerated division exponent A is
[
A=N+k+2J,\qquad
\Pr(J=j\mid N)=\binom{N+j-1}{j}(3/4)^N(1/4)^j.
]
This is negative binomial, not an approximate normal law. The affine linear multiplier across the N accelerated steps is 3^N/2^A; it can exceed one even when the auxiliary tree terminates. Define
[
r_N=\left\lfloor\frac{N\log_2 3-N-k}{2}\right\rfloor.
]
Then the exact conditional probability of noncontracting multiplier is the sum of the displayed masses over 0≤j≤r_N. The threshold is computed without logarithm ambiguity by evaluating 2^(N+k+2j)<3^N (equality impossible).

Put ρ=(log₂3−4/3)/2≈0.12581458. As N→∞ along 1 mod3, r_N=ρN+O(1), and the sharp conditional exponential rate is
[
I(\rho)=\rho\log\frac{4\rho}{1+\rho}-\log\frac{3(1+\rho)}4
\approx0.06787454.
]
In fact conditional noncontraction has order Θ(N^(−1/2)e^(−NI)). Proof: the ratio of the mass at j−1 to that at j is 4j/(N+j−1), uniformly bounded below one for the entire lower tail at r_N, so the tail is within constant multiples of its last term. Apply Stirling's formula to that last negative-binomial mass; the O(1) floor offset changes only bounded factors. The Chernoff optimizer e^t=4ρ/(1+ρ) gives the identical exponent. This establishes a sharp rate rather than just a one-sided inequality.

The population itself has exact probability
[
\Pr(N=3k+1)=\frac1{2k+1}\binom{3k}{k}(1/3)^k(2/3)^{2k+1},
]
since the plane full ternary trees have the displayed Fuss–Catalan count. Thus the joint probability of a large tree of size N and noncontracting linear multiplier is Θ(N^(−2)e^(−NI)); the ordinary tree-size law is Θ(N^(−3/2)). Noncontracting linear multiplier is exponentially atypical conditionally, while long auxiliary trees have only polynomially small probability.

## Check and interpretation
At N=1,4,7,10,13,16 the exact noncontracting probabilities are respectively approximately .75,.31640625,.36708069,.19709730,.10096837,.13530504. The nonmonotonic values illustrate the floor's real carry effect; it is not consistent to replace it everywhere by a smooth drift. The independent G tags are the memory that the ternary tree alone forgets. An affine intercept can still prevent actual finite-input height descent even if this multiplier is strictly contracting. This calculation is for the fixed Haar source law and neither excludes exceptional positive integers nor proves their orbit convergence.

Next test: pair a stopped tree with a chronological additive-intercept register and derive a joint threshold for actual first descent, with the first-hit mark retained. This connects [two-anchor first-reset friezes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twoanchor_reset2_friezes_20261007.md) and the [S89 physical-versus-aggregate weighting](https://github.com/eliottcassidy2000/each-problem/commit/8bbf8205fcb411b36c46745c17f5d6f8f19dbca5).