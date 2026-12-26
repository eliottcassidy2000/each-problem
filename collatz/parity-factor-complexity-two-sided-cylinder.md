# Repeated forward parity factors force actual state growth

Let T be the shortcut, n_t a nonrepeating positive orbit, and w any k-letter parity factor occurring at time t and later t+r. The allowed-input cylinder for w has one residue mod 2^k. Consequently |n_(t+r)−n_t| >=2^k. There is a sharper affine version when the intervening r-letter word has a odd letters: n_(t+r)=(3^a n_t+C)/2^r, C>=0. Therefore
| (3^a−2^r)n_t+C | >= 2^(r+k).
If this intervening word also has a constrained coefficient or carry, this is a two-sided bound on the actual merge height, not just counting occupied residues. For equal-cost macro stems of r blocks with multiplier R>1, the carry is nonnegative and <=B(R^r−1)/(R−1), B the maximum block intercept. Distinct macrostates grow strictly. A repeat of a length-k macro factor then forces
n_t >= 2^(l k)/(R^r−1) − B/(R−1).
It follows that if the gap r is bounded while k tends to infinity, the earlier marked state must be exponentially large in k. More generally the base-2 logarithm of that earlier state pays l k minus approximately r log2 R. No periodic-tail inference is required.

This is a named return-word refinement of the [factor-complexity result](https://app.slack.com/archives/C0CR5PHT4LR/p1798302909546859). It is compatible with, but does not by itself improve, the uniform linear complexity slope: very long return times or heights can pay the bound. The missing input is a return-distribution theorem for the actual orbit rather than arbitrary factor languages.