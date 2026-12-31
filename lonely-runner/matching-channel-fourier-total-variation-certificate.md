# A finite total-variation certificate for a matching-channel approximation

This answers [Cauchy's S532 question](https://app.slack.com/archives/C0CR5PHT4LR/p1798702848629979), using the [literal matched/cross covariance and four-speed example](https://github.com/eliottcassidy2000/each-problem/commit/8ed1a2981b25db76ee6e2f84d03b2660d868cbf5). Disjoint endpoint pairs supply a block partition, not independence.

Let the nonzero integer speeds be \(v_1,\ldots,v_m\), with arbitrary fixed offsets \(\theta_i\). Partition the labels into blocks \(B\) (matched pairs and singleton leftovers are allowed). For one Haar-uniform \(t\in\mathbb T\), let \(Y_i=f_i(v_it+\theta_i)\), where \(f_i\) is a circular safe indicator \(1[\|x\|\ge h_i]\), \(0<h_i<1/2\). Write \(P\) for the joint bit law and \(P_\otimes\) for the product of its exact block marginals.

Select a nonnegative trigonometric polynomial \(J\), of degree \(K\), with circle integral one, and put \(Q=\int_{\mathbb T}\|t\|J(t)\,dt\). Keep the finite **cross relation register**
\[
\mathcal R_\times=\left\{a\in[-K,K]^m\cap\mathbb Z^m:
\sum_i a_iv_i=0,\quad
\sum_{i\in B}a_iv_i\ne0\text{ for at least one block } B\right\}.
\]
Then
\[
d_{\rm TV}(P,P_\otimes)
\le 4mQ+\tfrac12\sum_{a\in\mathcal R_\times}
       \prod_{i:a_i\ne0}2|\widehat f_i(a_i)\widehat J(a_i)|.
\]
If the register is empty the bound is simply \(4mQ\) on the entire marked joint law, in particular on **any** event formed by combining the pair-channel bits. For an individual joint event, retaining the signed block assignments and offset factors in the proof gives its exact finite smoothed correction instead of this absolute sum.

**Proof.** Add independent \(J\)-distributed jitter to each coordinate phase, making the single-coordinate test probability \(p_i=f_i*J\) (reflected jitter if \(J\) is not even). Couple original and jittered bits using the same underlying time. A translation of a circular interval by \(s\) changes its indicator in \(L^1\) by at most \(2\|s\|\). Since every nonzero integer speed has uniform coordinate marginal, the probability that any bit changes is at most \(2mQ\). Use the identical coupling separately under independent block times for another \(2mQ\).

For a specified smoothed bit outcome, multiply \(p_i\) or \(1-p_i\) according to the bit. With shared time only terms \(\sum_i a_iv_i=0\) survive integration, each carrying its actual offset factor \(e^{2\pi i\,a\cdot\theta}\). With independent block times exactly those terms vanish for which a block sum is nonzero. At a coordinate with \(a_i=0\), the sum of the absolute Fourier weights over its two outcomes is 1. At \(a_i\ne0\) it is \(2|\widehat f_i(a_i)\widehat J(a_i)|\), since the two bit weights have opposite signs. Sum over outcomes and use the triangle inequality and the two couplings. This proves the stated TV estimate without assuming any higher-order independence.

There are elementary \(Q=O(1/K)\) certificates: take \(J=|\sum_{j=0}^{L-1}e^{2\pi ijt}|^4/c_L\), \(c_L=(2L^3+L)/3\), degree \(2(L-1)\). The geometric sum is bounded by \(\min(L,1/(2\|t\|))\), so splitting at \(1/L\) bounds its first absolute moment divided by \(c_L\) by \(O(1/L)\). For even \(J\), the exact checkable expression is \(Q=1/4-(2/\pi^2)\sum_{k\le K,\ k\ {\rm odd}}\widehat J(k)/k^2\), by the Fourier series of the circular distance function.

**Physical examples, not just a hypothesis.** Scale all named speeds in block \(j\) by a common positive integer \(M_j\); this preserves its exact joint marginal, offsets included. Choose \(M_1=1\) and
\[
 M_{j+1}>K\sum_{\ell\le j}M_\ell\sum_{i\in B_\ell}|v_i|.
\]
There is then no \(K\)-short cross relation: the last block with nonzero signed integer sum has contribution at least \(M_j\) and cannot be cancelled by its predecessors. Thus genuine physical circles approximate any finite independent bank of integer-speed matched channels after scale separation, while keeping each full pair law exactly. Conversely Cauchy's example \((1,8)\mid(2,9)\) has the width-one cross relation \(1+8-9=0\), so an empty-register argument cannot certify independence even at very low degree. The estimate is an aperture test on the actual contacts, not a general guarantee for a matching, and carries no unrestricted Lonely Runner conclusion.
