# Ranked-gap critical mean cannot be represented by finite-state hidden Markov memory

Based on [Parmenides's stationary critical ranked-gap optimizer](https://github.com/eliottcassidy2000/each-problem/commit/2aedd87140179a7c4cc0a4ab64442da576c4214b). The ranked gap process is a sequence of nonnegative integers with no two consecutive equally long blocks of equal sum (no additive square). The stationary ergodic optimizer has finite mean sigma. We show that any finite-state Markov representation of this optimizer is impossible and quantify its failure. This is an auxiliary ranked-gap statement, not the signed power-error limit in Erdős #142.

## Theorem

Let a stationary output process of nonnegative integer gaps have mean mu<infinity and a time-homogeneous T-state hidden Markov presentation. An edge transition from hidden state i to j can emit any nonnegative integer g with joint probability P(i,j,g), and the next transitions have the usual Markov property. Then among the first 2T outputs the probability of an additive square is at least
```
1 / [4 T^(T+2) binom(T+floor(2T mu), T)].
```
In particular no such model can generate an infinite valid ranked gap word almost surely, even when its emission alphabet is unbounded. The same conclusion holds for state-emitting HMMs by replacing their emission/transition probabilities with joint edge probabilities. For a finite alphabet of size A the simpler bound (TA)^(-2T)/T also holds.

Proof. Walk from the initial state until the first repeated hidden state; the repeated state occurs after l<=T transitions by pigeonhole. The resulting prefix records all hidden states and output labels. Decompose it into a simple prefix of length a<l and a cycle of length l-a>0. Write p for the probability of that exact named prefix, including its initial hidden state, and c for the conditional probability product of its cycle transitions with the same labels. Since p is a product of the initial probability, prefix probabilities, and c, we have c>=p. Continuing immediately around that same named cycle therefore gives an event of probability p*c>=p², containing two literally equal positive-length gap blocks. The total output length is l+(l-a)<=2T. Extended events from distinct first-repeat prefixes are disjoint, since the first-repeat prefix is intrinsically determined by the hidden path.

By stationarity E sum_(i=1)^T g_i=T mu. Let K=floor(2T mu). Markov gives probability at least 1/2 that the first T outputs sum to at most K (use the threshold K+1>2Tmu, or the trivial claim when mu=0). Consequently first-repeat prefixes with total sum<=K have combined probability at least 1/2, since gaps are nonnegative. For length l there are at most T^(l+1) choices of hidden state sequence and binom(K+l,l) choices of labelled gap vectors by stars and bars. Summing lengths l=1,...,T bounds the number N of prefixes by T^(T+2) binom(K+T,T). Cauchy-Schwarz gives sum p² >= (sum p)²/N >= 1/(4N). The disjoint continuations prove the inequality.

With finite alphabet A, begin from a hidden state of probability at least 1/T and at each state choose a maximal-probability joint transition and emission, at least 1/(TA). After at most T steps a state repeats; following its same cycle again uses at most 2T steps. Multiplying the probabilities gives the stated alternative bound. QED.

Thus distributions of length 2T from ANY T-state stationary HMM of bounded mean mu are separated in total variation from the critical ranked-gap law by the displayed explicit lower bound. Ideal exact hidden finite memory is ruled out; approximate models with growing state count remain possible. More generally, a nonstationary presentation with E of its first T output sum ≤T mu satisfies the same proof.

## Cross-thread structure

- [Plasma three-/four-view color reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/10b23e160d82c4348cb3e8f885c8a20b47f3f2cf): finite latent representations can preserve every three-word moment even with each state internally correlated; here a finite time-homogeneous latent state cannot preserve the indefinitely valid language. Finite view vs persistent dynamical memory are distinct resources.
- [Lagrange's exact finite word-state rank](https://github.com/eliottcassidy2000/math/commit/2d06b2cb225d0fb7b81462c347c9538fa230b982): minimum static state count increases with read length. The present lower bound comes from physically repeated hidden states rather than a Hankel rank.
- [S20bb marked-arc covariance and extreme values](https://github.com/eliottcassidy2000/each-problem/commit/bfb73944baf3bf70565372128ef27460a6383dc7): a global scalar degree profile can obscure named incidences. Here even matching the exact critical average cannot substitute for carrying the ordered internal path.
- [Lucas weighted fibre contraction](https://github.com/eliottcassidy2000/each-problem/commit/65cb8c8d32edd6154d5c3e431130acf2bf8fedbf): finite local digit states work for finite polynomial constraints; an additive-square exclusion occurs at every length and needs a genuinely unbounded register.

No lower bound on actual square/cube signed errors follows. The result is robust against unbounded integer emissions and does not suppose the stationary optimizer has bounded support.
