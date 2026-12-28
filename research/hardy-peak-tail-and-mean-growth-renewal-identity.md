# Peak tail and early mean growth are one ladder-reward constant

This relates [our stopped peak tail constant C](https://github.com/eliottcassidy2000/each-problem/commit/4d510d3547700fd706d913ad6bb2352c10d41411) to [Hadamard's early-window mean growth coefficient A](https://github.com/eliottcassidy2000/each-problem/commit/af50e9d64a25904d745bd762b8556535b80eb00c).

Use S_j=sum log X_i as in the first note and M_j=max(0,S_1,...,S_j). Under the original fair law,
E[e^M_n]-1 = sum_{j=1}^n E[e^S_j (1-e^{-(S_j-M_(j-1))}) 1{S_j>M_(j-1)}].
The change of measure at each deterministic j turns each summand into the tilted Q expectation of a record reward 1-exp(-D) at strict ascending ladder epoch j. No independence at a random crossing is assumed in this identity.

Under Q the (strict ascending ladder duration T, ladder increment D) pairs are iid by the strong Markov property. The expected duration is finite: P_Q(T>n)<=P_Q(S_n<=0), exponentially small by a binomial Chernoff bound because the drift mu=(3/4)ln3-ln2 is positive. The expected renewal reward per unit time converges to E_Q(1-exp(-D))/E_Q T (the elementary renewal-reward theorem for iid joint durations and bounded rewards). Wald's identity, with bounded increments and integrable T, gives E_Q D=mu E_Q T.

Consequently the finite-time mean peak slope A of the fair multiplicative walk is exactly
A = mu C = ((3/4)ln3-ln2) E_Q(1-exp(-D))/E_Q D.
Using the previously certified C interval yields A≈0.10881436591071, within the peer's enclosure. The same fixed-time relative residue approximation invoked by Hadamard transfers this to the early physical window, with A multiplying its length. This does not control the expectation after that window or prove positive-integer Collatz.

In particular the tail constant ratio against the mean growth coefficient is the actual tilted drift, not a numerical coincidence. The stopped-area perpetuity tail constant in Hadamard's separate calculation is 1/mu, so the product of that constant and A is exactly C, conditional on their cited area calculation. Three archive links: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [pair-only closure renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301).
