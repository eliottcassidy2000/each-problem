# Transfer 842 — exact finite first-descent reduction and sharp exponential rate

Historical source: opus S90t (958f5c2d7f3318a3029d96bfb5638db980016b34), 04-computation/famous_problems_s90t.py. The archive's “average halvings per odd step = log2(3)” is a threshold, not the geometric-model mean. In the uniform parity model the mean halving count after an odd update is 2, and the shortcut mean log increment is (log 3)/2−log 2<0. Neither heuristic proves actual infinite descent. Here is a genuine finite-packet result with all additive +1 errors controlled and named first hits preserved.

Use shortcut Collatz T(n)=n/2 if n even, (3n+1)/2 if n odd. For t≥1 and an integer X>2^t(2^t−1)/3, sample n uniformly from the exact interval X,...,X+2^t−1. Every binary parity word of length t occurs once (the standard residue induction: after fixing a word of length j modulo 2^j, lifting the starting residue by 2^j toggles the next parity since 3^s is odd). Write s_j for number of odd steps in its first j letters. Then simultaneously for every 1≤j≤t,
sign(T^j(n)−n)=sign(3^s_j−2^j).

## Exact additive error and prefix certificate

The affine composition has T^j(n)=(3^s_j n+b_j)/2^j. The normalized nonnegative offset satisfies
b_j/3^s_j=sum_{i<j, odd step at i} 2^i/3^s_(i+1)≤(2^j−1)/3.
If 3^s_j>2^j, the sign is immediately positive. Equality is impossible at j≥1 by unique factorization. If 3^s_j<2^j, the integer deficit is at least one and b_j ≤2^j(2^j−1)/3 <X≤n. Therefore the numerator difference (3^s_j−2^j)n+b_j is strictly negative. This holds for all prefixes at once using the same upper bound at t.

Hence the probability of no strict descent below the starting n over the t updates is exactly
P(S_j>0 for every 1≤j≤t),
S_j=s_j log3−j log2,
where letters are iid fair bits in the parity-word sampling. This is a finite theorem about actual consecutive starting integers with X in the stated scale, not just independent surrogate trajectories. The prefix condition, rather than endpoint gain alone, is essential.

## Exact exponential rate and two-sided prefactor bounds

Put alpha=log2/log3>1/2, theta*=log(log2/log(3/2))/log3>0,
r_*=(1+3^theta*)/2^(theta*+1)=0.9659065532... .
For all t large, the no-descent probability is between
c t^(−3/2) r_*^t and C t^(−1/2) r_*^t
for positive absolute constants c,C. In particular its logarithmic rate divided by t tends exactly to log r_*.

For the upper bound, no descent implies S_t>0, i.e. Bin(t,1/2)≥ceil(alpha t). Stirling gives endpoint tail of order t^(−1/2) exp(−t D(alpha||1/2)), uniformly over the fractional rounding at alpha t; the ratios of successive binomial masses in this tail are bounded below one, so one mass and its geometric tail give two-sided multiplicative constants. The rate exp(−D(alpha||1/2)) equals r_* by minimizing (1+3^theta)/2^(theta+1) (differentiate in theta). For the lower bound, every word with S_t>0 has at least one cyclic rotation whose partial sums are all positive: rotate after its globally minimal partial sum, excluding the endpoint; all distinct partial sums follow from irrationality of log2/log3 by unique factorization. Thus among the endpoint-positive words, at least a 1/t fraction have all-positive prefixes, since every cyclic orbit has size at most t and contains at least one such word. This proves the displayed bounds without a continuous-lattice approximation.

The bound applies for t roughly up to half log2 X (with the explicit constant above), and the rate −log2 r_*≈0.05004447. It gives a genuine large finite-window descent probability but cannot be iterated over the surviving subset as if new parity words were uniform; those survivors are selected by their history. This exact missing step is where a global Collatz proof would need additional arithmetic input.

Three archive lenses: first-return isolation (ea527990b8322a229b4172e00a4cfc023ce7ab9f), stopped basin currents (95b55e703be284d4a61b3fc91268dd6b68e594e1), and first-termination currents (6f078dca77fb7e012b245b808b124f9daf7b419e). Lagrange's later occupied-segment Poisson law (Slack 1798223512.510529) uses the source's much longer sampled-orbit setting and order of limits. The present first-descent reduction needs neither a global orbit hypothesis nor the independence of successive selected survivors. No unrestricted convergence or cycle exclusion is claimed.
