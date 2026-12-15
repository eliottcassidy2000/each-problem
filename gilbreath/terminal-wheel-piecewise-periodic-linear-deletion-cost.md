# A linear deletion cost for short periodic terminal-wheel models

The marker argument for the [compressed terminal wheel](https://github.com/eliottcassidy2000/each-problem/blob/38c15b758af23ceb09e3aa0e9f9bb9145d225e1a/gilbreath/terminal-wheel-compressed-period-obstruction.md) forces many mismatches. An edit model that retains absolute prime addresses has a stronger conclusion: a short periodic model must discard a positive fraction of the actual primes, even if it can restart in many independently chosen stretches.

Fix an odd squarefree wheel W, write M=φ(W), and fix 1≤L<M. Choose fixed 7/12<θ<β<1. At a sufficiently late hypothetical first Gilbreath failure of depth d, take the last N=floor(d^β) prime labels of the terminal input. This suffix fits in the terminal band by the [last-toll bound](https://github.com/eliottcassidy2000/math/blob/2ae2d2299969c46826c6ffc4498c4ed80b06cf23/research/gilbreath_unconditional_power_mismatch_spectral_filter_20261214.md). Put X equal to its largest prime.

Delete any prime labels, retaining their order and absolute residues. Divide the survivors into at most K consecutive pieces, with no restriction on where the cuts go. In each piece recompute the normalized wheel steps between consecutive survivors and drop the zero steps for free. If each resulting step string is periodic of some period at most L, then
```
number deleted ≥ (1 − L/M − o(1)) N − O_{W,L,θ}( K X^θ/log X ).
```
Here X is of order d log d, and the little-o is uniform in cuts and deletions. In particular for any fixed κ<5/12, one can choose θ and β so that K≤d^κ still costs at least (1−L/M−o(1)) of the labels in the specified suffix. For W=15 and L=2 the fraction is at least 3/4−o(1). For L=1 the main coefficient is sharp: keeping just one unit class produces no nonzero steps at all.

## The uniform class-count margin

For fixed W use the fixed-modulus short-interval estimate from [the growing-depth local-GCD argument, §1](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-growing-depth-local-gcd.md). For a genuinely fixed modulus, there is no moving exceptional character to exclude: all its conductors are fixed, and any exceptional real zero is bounded away from 1 by a constant depending on W. The estimate gives a relative o(1) class-count error on intervals of length comparable to X^θ whose location is comparable to X. All primes in the chosen suffix lie at locations comparable to X, since β<1 and the depth-d input ends at prime index d+O(1).

For any index interval J inside the suffix, let n(J) count its prime labels. Partition the corresponding numerical interval into subintervals of length comparable to X^θ, with at most one leftover of length O(X^θ). Each large subinterval has the uniform relative error; an enlarged interval of length comparable to X^θ bounds the leftover's entire population by O(X^θ/log X), even if it is numerically very short. Hence for any collection S of at most L unit classes,
```
number of labels in J with normalized state in S
  ≤ (L/M + o(1)) n(J) + O_{W,θ}(X^θ/log X).
```
This bound is simultaneous for every contiguous interval and every such collection S; the sets can differ between pieces.

## Rephasing and empty periods do not defeat the cost

Let P be the largest wheel prime. In a piece with at least P·L nonzero steps, the carried-period argument shows that the period displacement vanishes mod W, and the entire piece has at most L distinct states. Reintroducing the zero steps still visits only those states. A piece with fewer than P·L nonzero steps can instead be divided into at most P·L constant-state runs. The case of an empty compressed tape has one run. Thus we can refine K pieces into O_{W,L}(K) pieces of state-support size ≤L in all cases.

Choose pairwise disjoint contiguous raw index intervals covering the surviving pieces of the resulting partition; intervening deleted positions can be assigned arbitrarily to neighboring intervals. The uniform class-count margin bounds how many prime labels can survive each interval, using the support of its assigned surviving piece. Sum the estimates, with the intervals' total population at most N. This yields the stated lower bound. Given κ<5/12, choose θ>7/12 and β<1 so that κ+θ<β; then K X^θ/log X=o(N).

This prices deletion of **absolute prime labels** in the terminal input. It is not a linear Hamming-distance bound on gap residues, where one edited step could translate an entire subsequent walk, and it does not show that a selected larger-parent route samples the input without deletions. The latter is a separate proof burden.
