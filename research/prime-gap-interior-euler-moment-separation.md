# Finite exact separation of Hardy–Littlewood chord templates by interior moments

Follow the peer's [interior Euler moment law](https://github.com/eliottcassidy2000/each-problem/commit/183f36aad30051ddeae2c9a59d6b380042b9346d). Work with its **exact limiting Euler products**, not physical prime counts or approximate moments on one finite gap. Two finite odd-prime support templates that differ on at most D primes are separated by the first 2^(D+1) positive integer moments. For templates supported on odd primes <=P, one sufficiently high fixed moment (for example integer k>=4P^2 log(4P)) already separates every pair. No uniform estimate of physical moments at that growing order is implied. The Euler factors do not record exponents or the prime two.

For an odd prime p, divide the local moment with a collision at the two endpoints by the local moment without it. The shared high value is p/(p-1) and its probabilities are 1/p and 2/p respectively. Write
```
alpha_p=(p-2)/(p-1),   beta_p=(p-3)/(p-2).
ratio = (1/2) (1+(p-1) alpha_p^k)/(1+(p-2) beta_p^k/2).
```
This is valid at p=3, with beta_p^k=0 for k>=1. Common local factors cancel in comparisons. Let epsilon_p=+1 or -1 specify which template includes p in the symmetric difference. The log of the moment ratio is
```
-log(2) sum epsilon_p
 + sum epsilon_p [log(1+(p-1)alpha_p^k)-log(1+(p-2)beta_p^k/2)].
```
If the two support sizes differ the nonzero constant separates them eventually. Otherwise at the largest differing prime p*, the term epsilon_p*(p*-1)alpha_p*^k is uniquely slowest-decaying, since every smaller alpha and beta_p* are smaller. This proves the log ratio is not identically zero: support really is identifiable from the full bank.

For the bounded-prime assertion, all logarithms are nonnegative before the assigned signs, with log(1+t)<=t. The sum of coefficient bounds is <=2P^2. The displayed k ensures 2P^2 alpha_P^k<1/4 and thus separates unequal sizes. For equal sizes, all bases except alpha_p* are at most beta_p* (alpha is increasing and beta_p*=alpha_(p*-1)). For p*>3 their ratio to alpha_p* is 1-1/(p*-2)^2; at p*=3 the other term vanishes. The total smaller-base contribution is <alpha_p*^k/4 by the chosen k. Meanwhile (p*-1)alpha_p*^k<=1, so the leading logarithm has magnitude at least (p*-1)alpha_p*^k/2. The sign cannot cancel. This is exact separation, not a claim of numerical robustness at large k.

For the sparse-difference assertion, clear the finite denominators. Each side of an equality is a constant times a product of at most D binomials (one binomial per changed p on that side), so moving everything to one side gives at most 2^(D+1) positive distinct exponential bases after merging and discarding zero terms. The resulting sum is nonzero by the high-order comparison. A nonzero sum of t distinct positive-base exponentials has at most t-1 real zeros: divide by the slowest exponential, differentiate, and apply Rolle induction. At p=3 omit the zero-base term outright for positive k. The first 2^(D+1) moments cannot all match. The result says nothing about universal second-moment injectivity or a support-independent bounded-order bank.

Historical comparisons: [the three-interior-read census](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/prime-gap-triple-mark-fourier-decoder-and-three-interior-read-census.md) keeps individual positions or exterior Fourier marks; this test instead uses unmarked exact limiting moments; [near-equilateral marked block separation](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/near-equilateral-marked-block-shape-separation.md) similarly distinguishes injectivity from conditioning; [quinary comparison](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/chan-pak-quinary-tensor.md) illustrates why finite partial observables do not control exact equality unless the observer-specific remainder is bounded. Atlas: prime-gap admissibility does not identify actual prime adjacency.
