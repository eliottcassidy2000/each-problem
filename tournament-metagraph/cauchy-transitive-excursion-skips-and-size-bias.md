# Exact creation and destruction from the transitive class: skip distribution and size bias

Transfer 1460, [opus S15](https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811). Microscopic involutions give weighted detailed balance, not equal counts from each representative. The claimed general distributed-destruction phenomenon holds only for a very specific first-excitation stratum.

Start with 1→2→…→n in full transitive order, reverse a single pair i<j of skip s=j−i, and denote the board T_(i,j). Adjacent reversals (s=1) are relabelings of the transitive board. For s≥2 the nontrivial SCC is exactly [i,j]; all other vertices are singleton SCCs before or after it. Indeed every intervening x has directed triangle i→x→j→i, which connects the whole interval.

## Exact reverse-degree and weighted balance

For s≥2 the complete list of directed triangles consists of the s−1 triangles just listed. Any one-edge repair to transitivity has to meet every triangle. When s≥3 their common edge is only j→i, so exactly one possible flip returns to the transitive class. At s=2 the SCC is a triangle; any of its three edges can be flipped and all three repairs are transitive. The boards T_(i,j) are distinct classes for the different (i,j): their ordered SCC size sequence specifies the start and size of the unique nontrivial component.

For s≥3 the score multiplicities are at most two, since within the interval only the endpoint scores differ from the transitive ones, by one each. Outside scores are unchanged and lie outside the internal score range (up to the common external offset). Any automorphism must preserve degree classes and so has order dividing a power of two; a nontrivial tournament automorphism cannot have even order (an involution would swap some pair). Thus Aut is trivial for s≥3. For s=2, Aut has order three from the C3 SCC. For the random uniform physical-edge flip on n vertices, M=binom(n,2), we have P(transitive,T_(i,j))=1/M and P(T_(i,j),transitive)=3/M for s=2 or 1/M otherwise. These satisfy detailed balance with stationary weight proportional to n!/|Aut|, as they must. This settles the entire first-excitation destruction profile, not just the smallest example. In particular the strong first excitation (i,j)=(1,n) has a unique annihilation channel for n≥4.

## Hamilton creation: typical, mean, and size bias are different

Every directed cycle contains the reversed edge j→i and corresponds to an increasing selection of intermediate vertices. Odd cycles require an odd number of selected intermediate vertices, so c_odd=2^(s−2), all mutually conflicting, and H=1+2^(s−1). All self-loop skips have H=1. Conditional on leaving the transitive class, the departing edge is uniform over D=binom(n−1,2) nonadjacent pairs, so

Pr(S=s)=(n−s)/D (2≤s≤n−1).
Pr(return on the next physical flip | departure)=(1+2(n−2)/D)/M.

The second formula averages exactly the preceding reverse-degree census. For n≥3, S/n converges in law to the Beta(1,2) distribution with cdf 1−(1−u)² on [0,1]. Therefore log₂(H−1)/n has the same limit: a median H increment has log scale (1−1/√2)n+o(n).

In contrast the conditional expected increment is

E[H−1]=(Σ_(s=2)^(n−1)(n−s)2^(s−1))/D=(2^n−2n)/D.

Under size bias by H−1, define d=n−S. The exact law is proportional to d2^(−d) for 1≤d≤n−2, and converges in total variation to d2^(−d−1) on positive integers (the omitted tail is O(n2^(−n))). This is a single named geometric packet: the mean is carried by almost-longest edges, whereas the typical log increment has a broad macroscopic distribution. Neither flow balance nor the energy mean measures a typical creation event.

## Limits and archive links

The proof uses only the first-excitation triangle hypergraph, different from the [same-score packing collision](https://github.com/eliottcassidy2000/each-problem/commit/40723fe2d9d50f644dc09a673eee249ef7d932ac). The distinction between average and typical reads resembles the [staircase seam renewal](https://github.com/eliottcassidy2000/each-problem/commit/aa700b94e4acbc636cd29f8c8b24424ac41fd599) and the actual-Collatz first-hit rare-event program, without equating their probability laws. It gives neither a global H-extremal principle nor a physical quantum model. Next step: characterize two distinct backward edges whose combined shortest feedback repair has more than one channel.
