# The paired-square CRT correlation law has dimension zero and full support

The parity-dependent limiting model for the prime-square shell correlation is
R=C₂ exp(X), where C₂=∏_(p≥3) p(p−2)/(p−1)² and
X=Σ_(p≥3) B_p log((p−1)/(p−2)).
The B_p are independent with probabilities r_p/p. On the even center n(n+1), r_p=2. On the odd center n²+n+1, r₃=1, r_p=2 for p≡1 mod 3, and zero otherwise. This is a full-primorial model, not a statement about actual twin flanks.

On both parities the law is **nonatomic, has full topological support [C₂,∞), and gives probability one to a set of Hausdorff dimension zero**. Full support does not imply existence of a density. Compare [Erdős's survey of singular totient and divisor-sum laws](https://www.renyi.hu/~p_erdos/1974-19.pdf); the proof below is direct for these two particular CRT products.

## Zero-dimensional full-measure carrier

Let I(Y) be the negative log of the probability of the realized discrete prefix through p≤Y. Its expectation is the sum of the Bernoulli entropies, hence O(Σ_(p≤Y)(log p)/p)=O(log Y) by Chebyshev's prime bound and partial summation. This estimate has an absolute constant on both parities. Fix a constant K large enough that I(Y)≤K log Y has probability ≥1/2 for all large Y.

For any fixed integer A≥2 take Y=2^n. The event that no B_p fires in Y<p≤Y^A has probability bounded below by a positive constant depending only on A: for large Y the negative log of its probability is O(Σ_(Y<p≤Y^A)1/p)=O_A(1), again by Chebyshev and partial summation. The expected weighted tail above Y^A is O(Y^−A), even by bounding the primes by all integers. Thus the event that this tail is ≤D·Y^−A has probability ≥1/2 for one absolute D. These are three independent tests on disjoint prime banks. Their conjunction has probability bounded below over n, so its limsup has positive probability (no independence over n needed).

More formally, restrict to the n with the latter two tests and take the liminf of I(2^n)/log(2^n) along those n, with value +∞ if none occur arbitrarily late. That this liminf is ≤K is a tail event: changing finitely many nondegenerate prime bits changes the prefix information by a bounded constant and does not affect either of the other tests on sufficiently large n. By the zero-one law the event has probability one. Consequently almost every X lies in infinitely many intervals of length D·Y^−A starting at one of the prefix sums with information ≤(K+1)log Y. There are at most Y^(K+1) such prefixes by their probabilities, regardless of numerical coincidences. The sum of s-costs over the dyadic Y converges when As>K+1. Take the intersection of these full-measure carriers over integer A to get dimension zero. Exponentiation preserves the result by restricting to countably many bounded intervals.

## No atoms, and full support

For all p≥5 with r_p>0, realize B_p as a thinning indicator of probability 2r_p/p times an independent fair bit. In a growing finite bank the number of surviving fair bits tends to infinity in probability, since the sum of their thinning probabilities diverges (all odd primes on one rail, primes 1 mod 3 on the other). Condition on the thinning and all outside bits. Any exact weighted sum on the exposed fair bits is an antichain since each weight is strictly positive. Sperner's bound is O(k^−1/2) for k exposed bits. Let the bank grow; every atom has mass zero.

For full support of X on [0,∞), the positive allowed weights tend to zero but have divergent sum. To approximate a prescribed x>0, start beyond a cutoff where each allowed weight is <ε and add sufficiently many allowed weights until crossing x; enforce that finite pattern and enforce other bits through a larger cutoff to be zero. The remaining independent tail has positive probability of being <ε by its vanishing expectation. The same argument with no selected weights works for x=0. The continuous increasing exponential gives the claimed support.

This is a distributional feature of a local sieve carrier. It gives neither prime counts in physical intervals nor Legendre or Gilbreath.
