# Shared-edge theta blocks: exact score fibers, Bayes accuracy, and noisy information

This extends the [exact cactus score law](https://github.com/eliottcassidy2000/each-problem/commit/42533ba170da06858ab5633de66bb821904f21d2) to a theta block (and more generally r internally vertex-disjoint paths with shared terminals). Edges are independently fairly oriented; the observation is the full named outdegree vector. Noise, when present, is the same independent BSC on the observed edges as in the cactus note, and *only the scores* are revealed.

**Exact fiber.** On one path, orient its edges as bits relative to the first-to-last traversal. An internal vertex's outdegree one identifies the two adjacent bits. Outdegree zero or two fixes both bits. Therefore if any internal vertex has score different from one, the entire path is fixed. Otherwise the path is coherent and has one free direction bit. This includes a one-edge path, always coherent. The endpoints' named scores fix the number K of forward coherent paths. For the known coherent subset J of size m, the fiber is exactly the \(\binom mK\) choices of those forward paths; there are no additional constraints. Under the independent fair board, path i is coherent with probability \(p_i=2^{1-\ell_i}\), independently across paths, and \(K\mid J\) is binomial (m,1/2).

Thus conditional orientation entropy is
\[
 \sum_J \Pr(J)\sum_{k=0}^{|J|}2^{-|J|}\binom{|J|}k\log_2\binom{|J|}k .
\]
At three paths the inside expectation is zero for m≤1, 1/2 bit for m=2, and \(3\log_2(3)/4\) for m=3. The full distribution of fiber sizes is obtained by accumulating the probabilities of \((J,k)\) at label \(\binom{|J|}{k}\); these are orientation-weighted, rather than uniformly weighted score fibers.

**Latent-edge Bayes accuracy.** On a determined path accuracy is c. On a coherent path with conditional forward weight k/m, accuracy is \(1/2+(c-1/2)|2k/m-1|\). Average these values weighted by actual path lengths and the probabilities above. At three paths, for both m=2 and m=3, \(\mathbb E[\min(K,m-K)/m]=1/4\). Hence the averaged deficit from c is exactly
\[
 \frac{c-1/2}{2|E|}\mathbb E\!\left[1_{\{|J|\ge2\}}\sum_{i\in J}\ell_i\right].
\]
For lengths (1,2,2), conditional orientation entropy is \(1/4+(3/16)\log_2 3\) and selected-edge accuracy at c=1 is **69/80**. Exhausting its 32 orientations gives 18 singleton, four doubleton and two tripleton score fibers, and 138 correct guesses out of 160 edge instances.

**Small exact noisy-information transfer.** Given J,k, let \(n_i\) count latent forward bits on each coherent path. A candidate plus/minus path has likelihood \(L_i^+=c^{n_i}(1-c)^{\ell_i-n_i}\) or \(L_i^-=(1-c)^{n_i}c^{\ell_i-n_i}\). Put \(Z=[z^k]\prod_{i\in J}(L_i^-+zL_i^+)\). The probability of the vote-count vector given J,k is \(Z\prod_i\binom{\ell_i}{n_i}/\binom mk\). The posterior entropy of the coherent directions at those vote counts is \(\log_2 Z-S/Z\), where S is the sum over all allowed subsets of likelihood times its logarithm. Compute (Z,S) by multiplying the polynomial factors over pairs with product \((x,s)(y,t)=(xy,sy+xt)\), coefficientwise addition, and leaves \((L,L\log_2 L)\). This is an O(mk) transfer per vote vector. Averaging the posterior entropy, subtract from \(\log_2\binom mk\), then average over the score fibers to get the information lost by observing only scores. By the chain rule, subtract that loss from \(|E|(1-h_2(c))\) to obtain \(I(X;S)\). Paths whose orientations are determined do not contribute to the loss.

The same formulas add over blocks joined at cut vertices: leaf-block scores are recoverable from the noncut vertices since the sum of its local scores equals its edge count. Subtract its cut contribution and peel the block tree. The score fibers thus split exactly into the independent edge-disjoint blocks. This argument does not extend by treating overlapping cycle blocks as independent; the endpoint-cardinality register is the essential new state.
