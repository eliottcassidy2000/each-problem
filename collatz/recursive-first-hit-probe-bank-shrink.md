# The first-descent query bank has sharp ballot size and an exact physical gate

This supplies the matching lower bound for [the height-directed first-descent probe bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798357632252539) and a literal sign test for the physical trajectories. It concerns retained nodes of that particular bank, not a lower bound for all orbit-aware codes or an ordinary convergence proof.

Let θ=log₃2 and γ=H₂(θ)=0.9499555271883304…. In the shell [2^j,2^(j+1)), keep x precisely if its shortcut orbit has no strict drop below x by time j. Every retained set has at least

    c · 2^(γj) / j^(3/2)

sites. Together with the tilted-ballot upper bound this makes the bank's count sharp to constants. Moreover, for all sufficiently large j, the actual no-drop test equals **exactly** the prefix condition H_k−θ k>0 for every 1≤k≤j. Here H_k counts odds in the actual first k shortcut steps. In fact, for every fixed λ<1/(1−θ), this exact comparison is valid at every individual k≤λj in a large shell. The distribution of the parity word is uniform through j; no independence beyond j is claimed.

## Elementary matching lower bound

Take all length-j parity words with h=ceil(θj) odds. Their centered total h−θj is strictly positive. At least one cyclic rotation of each word has every partial centered sum positive: start immediately after a minimum of the partial sums at times 0,…,j−1. These sums are distinct because θ is irrational. On the part past the wrap the total positive surplus is added. Thus at least binom(j,h)/j distinct words pass the prefix test, including when a word has a shorter rotation period. Every allowed word occurs exactly once in the dyadic shell by the actual parity-prefix bijection.

A passing word has 3^H_k/2^k>1 at every k. The other term in the positive shortcut affine formula is nonnegative, so the integer really has not dropped below its starting height. Stirling with h=θj+O(1) gives binom(j,h) asymptotic in order to 2^(γj)/sqrt(j); division by j yields the lower bound. This also shows why sharpening the count must change the probe bank itself, not just its upper-tail estimate.

## Exact physical sign comparison

The additive remainder in a k-step word of weight h is bounded above by (3/2)^h−1: a contribution made at an odd branch with r later odds is at most 3^r/2^(r+1), and summing the geometric series gives the bound. If h<θk and x≥2^j, the remainder divided by x is thus at most 2^((1−θ)k−j). On the other hand a standard [nonzero linear-form-in-logarithms bound](https://www.mathnet.ru/eng/im314) applied to h ln 3−k ln 2 gives

    1 − 3^h/2^k ≥ c₀ (k+1)^(−C₀)        (0≤h<θk).

Indeed in the near-zero case apply the logarithmic lower bound and 1−e^(−u)≥u/2 on 0≤u≤1, and outside it the deficit is bounded below by a constant. Nonzero follows from unique factorization, and h=0 is immediate. For k≤λj with fixed λ<1/(1−θ), the additive ratio is at most 2^(−[1−(1−θ)λ]j), uniformly exponentially small compared with the polynomial deficit. Thus h<θk forces a literal drop, while h>θk always forces a rise. This gives a shell-uniform exact gate without estimating the distribution of later parity bits.

For comparison, a simpler recursive terminal-only bank already improves the initial same-time endpoint observer: use j=floor(log₂X), let h run up to θj−O(1) so the deterministic endpoint bound puts all such endpoints in [1,X/2], and recurse on that interval. A single endpoint query suffices even when incoming odd counts differ, since known prefix counts are added back separately. Stirling gives O(X^γ/sqrt(log X)) exceptional queries over the recursive scales. The first-descent bank is stronger by another factor log X, and the rotation argument proves matching order for that stronger bank.

## Three archive parallels

- [Point versus interval witness ladder](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17716-L17723): the physical witness must be distinguished from a scalar statistic. Here the additive remainder is controlled before identifying the two.
- [Gate-escape transversal router](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38914-L38921): keeping named routes turns a small family of probes into a decoding certificate. Here edges are actual strict drops and the retained sites are exactly the failed routes.
- [Baer cyclotomic and mod-two Fibonacci factorization](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63859-L63865): the same combinatorial carrier can be read arithmetically in several charts. The rotation proof counts named parity tapes, while the affine gap bound is a separate arithmetic comparison.
