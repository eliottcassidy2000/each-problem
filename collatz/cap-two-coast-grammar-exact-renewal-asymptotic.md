# Exact cap-two coast count and the last-reset valuation

Input: the [cap-two grammar, traffic and pressure certificate](https://github.com/eliottcassidy2000/each-problem/commit/46741d0e7b4fe6abbf50c4d584c3573bdce55ccb), extending [Plasma L312](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/value_floors/L312_mean_lag_floor/_proof.md). These are finite parity-tape and segment arithmetic results, not exclusion of a positive divergent orbit.

## Distinct tapes, not marked parses

Let the alphabet consist of the chain 0 and all nonchains with start 001 or 00011 followed by any number of tokens 01, 011, 0011, truncating each segment at length 30. Write L and O for length and odds, and \(\theta=\log_3 2\).

Parse each consecutive zero-run followed by its odd-run. If the odd-run is 1, zero-run length 1 means token 01 and length at least 2 means start 001 with preceding chains. If the odd-run is 11, zero-run lengths 1 or 2 mean tokens 011 or 0011, and length at least 3 means start 00011 with preceding chains. Trailing zeros are chains. This recovers the unique segmentation on the language; in particular the renewal count is a count of actual bitstrings. Under the ordinary shortcut parity bijection these are distinct residue cylinders modulo \(2^N\). We count completed strings, with final multiplicative growth nonnegative; there is no prefix growth constraint.

## Exact prefactor

Let \(W(z,t)=\sum_{\text{segments}}z^L t^O\). There are 50,897 words in 76 cells. Let \(z,t>0\) be the solution
\[
 W(z,t)=1,\qquad \sum z^L t^O(O-\theta L)=0.
\]
The weights \(p=z^Lt^O\) define a probability law on individual segments. Set \(\mu=\mathbb E L\), \(\sigma^2=\mathbb E[(O-\theta L)^2]/\mu\), \(B=z^{-1}t^{-\theta}\), and \(\Delta_N=\lceil\theta N\rceil-\theta N\). Then the number of completed tapes of length \(N\) and at least \(\theta N\) odds is
\[
 A_N=\frac{B^N}{\mu\sqrt{2\pi\sigma^2N}}
       \left(\frac{t^{-\Delta_N}}{1-t^{-1}}+o(1)\right).
\]
In particular the exponent is the peer's optimized pressure, but the polynomial and irrational phase do not follow from the pressure bound. Numerically \(t\approx471784.2052\), \(B\approx1.04621207918\), \(\log_2 B\approx0.06517533205\), \(\mu\approx28.74660215\), \(\sigma^2\approx0.000602580636\). The normalization has no limit: its phase approaches the two sides of the ceiling separately, with asymptotic amplitude ratio \(t\). For numerical reproduction, put \(d=2L-3O\), solve \(\sum r^L y^d=1\) for \(r\) at each \(y\), then bisect \(y\) to hit \(\mathbb E d/\mathbb E L=2-3\theta\). Values are \(r\approx1.52455236068\), \(y\approx0.01284553512\), \(t=y^{-3}\), \(z=ry^2\).

Proof: the positive root \(z(t)\) exists uniquely for every \(t>0\). Its slope ratio \(\mathbb E O/\mathbb E L\) as a function of \(\log t\) has derivative \(\mathbb E[(O-(\mathbb EO/\mathbb EL)L)^2]/\mu>0\); the limits are the smallest and largest segment ratios, by dominance in the finite exponential sum. They straddle \(\theta\). At \(t=1\) the ratio is below \(\theta\): alternatively certify the positive root in the displayed numerical bracket by direct bisection. In the tilted probability kernel, the bivariate renewal generating function is
\[
 \frac1{1-\sum p\,s^L e^{iuO}}.
\]
On \(|s|=1,-\pi\le u\le\pi\), a pole must have every term aligned at phase zero. The cells (1,0) and (3,1) force \(s=1,u=0\). Compactness gives a radius greater than one for \(u\) bounded away from zero. Near zero the simple pole \(s(u)\) has \(\log s(u)=-i\theta u+\sigma^2 u^2/2+O(u^3)\), by implicitly differentiating the denominator, and coefficient amplitude \(1/\mu+O(u)\). Fourier inversion gives \(1/(\mu\sqrt{2\pi\sigma^2N})(1+o(1))\) for the probability of reaching \((N,k)\), uniformly for \(k-\theta N=O(\log N)\). Each tilted word of that displacement has probability \(B^{-N}t^{-(k-\theta N)}\). Sum the geometric tail to obtain the formula: the contribution beyond a sufficiently large multiple of \(\log N\) is negligible even using total tilted renewal mass at length \(N\) at most one.

The same argument and a union bound over possible segment counts imply concentration of the empirical segment law near \(p\): among these tapes a fixed deviation from the tilted frequencies costs an additional exponential factor. Indeed each composition has probability given by identical tilting, and the iid bounded-segment Chernoff bound over \(N/30\) to \(N\) segments applies before imposing the terminal event. The latter has tilted probability of order \(N^{-1/2}\) even when only the least allowed odds are kept, and the terminal de-tilt factor is bounded above by one. For example the unique high cell \((L,O)=(30,19)\) has limiting segment frequency about \(0.66150\) in this formal counting ensemble. It is not an estimate of high-cell frequency on any given orbit.

## Last-reset rule for integer endpoints

Use \(Y=x+10\) and suppose \(27\mid Y\) on entry. The chain sends \(Y\mapsto(Y+10)/2\). The starts \(001,00011\) send \(Y\) respectively to \(3(Y+18)/8\) and \(9(Y+30)/32\), both of ternary valuation 3. During the nonchain the three token maps are
\[
 01:\ 3(Y+4)/4,\qquad 011:\ 9Y/8,\qquad
 0011:\ 9(Y+10)/16.
\]
Once \(3\mid Y\), the first resets its valuation to 1, the second adds 2, and the third resets it to 2. Thus at the end one reads the **last reset plus twice the number of trailing 011 tokens**. This only assumes the actual input follows the named bitstring and is already on the ternary register; it does not assume consecutive dirty segments stay in that register. A nonchain ending at valuation at least 3 does return to the register.

A dirty segment using 01 as its last reset has valuation at most \(1+2\lfloor(30-5)/3\rfloor=17\). With 0011 as its last reset it has valuation at most \(2+2\lfloor(30-7)/3\rfloor=16\). The exceptional dirty start 00011 with only 011 thereafter can reach valuation 19, uniquely at length 29. Therefore valuation 21 **alone** certifies the unique high clean cell in this alphabet, whereas valuation 19 can mean either the 27-step clean word or the 29-step dirty word. In general a clean valuation \(2k+3\) has unique shortest nonchain \(001(011)^k\), of length \(3(k+1)\): the dirty start uses two more steps and a last 01 reset requires at least \(5+3(k+1)\) steps for the same odd valuation. Consequently the pair (length, valuation) detects every clean cell exactly. This identifies which dirty cells are invisible to the valuation-only observer; it is not a global deconvolution of actual traces.

Archive comparisons: [level versus curve in the runner moduli test](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12286-L12296) separates the exponent from the phase-bearing object; [Hamilton-value spectrum generator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43586-L43592) distinguishes generated values from duplicate marked realizations; [three deletion windows recover hidden cycle span](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67258-L67271) offers a parallel to adding the one lost observer coordinate. The [atlas residue-tree ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) distinguishes subtree size from extra-bit ordering; here the last reset determines exactly when adding the length restores the word class.
