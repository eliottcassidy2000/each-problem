# The staggered Collatz bank has an exact physical weight profile

Follow-up to the [staggered inverse-fiber test](https://github.com/eliottcassidy2000/each-problem/commit/75d1928c8d3c6d1319c00581c2a69cfa8d4058d1). Keep its literal ordinary shortcut T, integer A≥1, anchor U=2^k w and k≥1. A fiber contributes all v with T^k v=w if w≥A2^k and Tw<A2^(k+1). This note counts the physical sites that the bank covers, **not** the outcomes of the tests on a modified rule. Under the cited equal-meeting hypotheses it is the total available weight in which failed tests may be counted.

## One shell and each named word

Write W_k for the eligible w. Its even members occupy [A2^k,4A2^k) and its odd members satisfy A2^k≤w and 3w+1<4A2^k. A length-k forward parity word with j odd steps has affine numerator 3^j v+B. A target w admits this word exactly when 2^k w=B mod 3^j, since the recovered v is integral, positive (B/2^k≤(3/2)^k−1<w), and in the unique input parity class modulo 2^k. Conversely, on that class the affine map has precisely the indicated output. Thus each word accounts for exactly one residue modulo 3^j, not a stochastic assumption.

On either physical interval this congruence and the named terminal parity form a single class modulo 2·3^j. Counting each class on the interval differs from length divided by modulus by at most 1. Hence the weight of a particular word is
```
(5A/3) · 2^k · 3^(−j) + O(1)
```
with an absolute error uniform over all words and levels. Summing over the 2^k words gives
```
N_k = (5A/3)(8/3)^k + O(2^k).
```
The input parity tapes under a uniform choice of a covered label of level k have TV distance O_A((3/4)^k) from k independent Bernoulli(1/4) bits. Indeed the ideal normalized probability of each word is 3^(−j)/(4/3)^k, and the total absolute count error is O(2^k). This holds for the *full* shell, not an adversarial subcollection of failed anchors.

Also log₂ v = 2k − j log₂3 + O_A(1) uniformly by the affine formula. Consequently log₂ v/k tends in probability to 2−log₂(3)/4, and the centered log₂ v divided by sqrt(k) converges in law to a normal of variance (3/16)(log₂3)^2 under the full-shell label weighting. The only probabilistic limit used is the ordinary binomial central limit theorem for the explicitly computed comparison law. This is a different ensemble from uniform anchors and from a survival-conditioned inverse-growth law.

## Physical cutoff, not just its exponent

Put X=A4^K y with 1≤y<4 and K integer. At this X, complete anchor shells have k<K. In the partial shell k=K replace the upper endpoints for even and odd targets by the cap w≤X/2^K, with an O(1) count error per word. The main word mass is scaled by the sum of truncated normalized interval lengths divided by 2:
```
L(y) = [(y−1)+(min(y,4/3)−1)]/2.
```
The full-shell coefficient is restored by L(4)=5/3. Summing the geometric main terms for k<K, and the O(2^k) errors, gives the total number of labels on the anchor cutoff as
```
N(X) = A(8/3)^K [1+L(y)] + O_A(2^K).
```
Here the coefficient 1 is exactly (5/3)/(8/3−1). The transition at y=4/3 is where the odd targets stop contributing. In particular the bank of Θ(sqrt X) tests carries Θ_A(X^(log_4(8/3))) physical labels (exponent about .70752), with a nonconstant phase profile. The monotonicity of T^j(v)/2^j makes its last eligible j unique, so these counts are disjoint over levels. The bound concerns the anchor cutoff X, not a cutoff on v.

At A=64 independently enumerated both the parity-word residues and the literal inverse branches for depths 1 through 9. The resulting shell weights were [284,757,2022,5396,14379,38354,102283,272755,727341]. No theorem about how many of the sites actually move under the alternative rule, or about convergence under ordinary Collatz, follows.

Atlas comparison: [same-address budget](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) retains the parity offset and literal height before projection. Here the added read is the distinction between endpoint parity and root weight on a cut interval, not an averaged extension of the alternative dynamics.
