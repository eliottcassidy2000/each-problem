# Transfer 1176 — the support-only cycle compression loses n log log n bits of Hamilton mass
Source: https://github.com/eliottcassidy2000/math/commit/229c0aba90fb5ba82365436a69cc455404a20088 (S20f).
The source's n5 actual replay contradicts its printed conclusion (840/1024 support-count successes, not 1024/1024). The right formula is H=1+2c3+2c5 where c5 counts directed occurrences, not vertex sets. For n≤6 add 4 times unordered disjoint triangle pairs. This transfer quantifies the support-count error for entire tournaments rather than another small counterexample.

Define Q_T(2)=sum 2^{#parts} over collections of disjoint odd vertex subsets of size≥3 that each support a directed Hamilton cycle of their induced tournament, counting each subset once regardless of how many such cycles exist. It is the archive's support-only packing polynomial at 2. Then for a uniform labeled tournament T on n sites, with probability tending to one,
    log Q_T(2)=n log n−n log log n+O(n),
    log[H(T)/Q_T(2)]=n log log n+O(n).
All logarithms here are natural. This is an exponential-in-n-log-log-n loss, far beyond errors at n=5 or6.

Upper bound, deterministic: ignore the cycle condition. A collection is a labeled set partition with odd block sizes (allow singleton = unused site), weight 2 per nonsingleton block. The exponential generating function is exp(x+2∑_{j≥3 odd} x^j/j!)=exp(2 sinh x−x). All coefficients nonnegative; evaluate at x=log n, giving Q_T(2)≤n! exp(n−1/n−log n)/(log n)^n. Stirling gives the upper bound.

Lower bound in probability: let k be the least odd integer ≥3 log₂ n, q=floor(n/k), t=n−qk. Consider all partitions with q disjoint k-sets and t leftover singleton sites; there are n!/[(k!)^q q! t!]. A random k-tournament is strongly connected with probability 1−O(k2^{-k}): if not, some nonempty proper subset dominates its complement, so union bound ∑_{a=1}^{k−1} C(k,a)2^{-a(k−a)}=O(k2^{-k}) (a=1,k−1 lead; for 2≤a≤k/4 use binom(k,a)≤k^a and a(k−a)≥3ak/4; for k/4≤a≤k/2 the quadratic exponent dominates 2^k; reflect the other half). A strong tournament has a directed Hamilton cycle: take a longest directed cycle; a vertex with mixed incidences can be inserted between adjacent cycle vertices. Otherwise every exterior vertex either beats the whole cycle or loses to it. Strength forces both kinds and an arc from the losing to the beating group, so two such vertices can be inserted together. Contradiction unless the cycle spans. Thus for each fixed partition, chance of any bad block ≤q O(k2^{-k})=o(1). The expected bad fraction among partitions is o(1); Markov implies at least half the partitions are good with probability tending to one. Each contributes 2^q. Stirling yields the matching lower bound log n!−n log k−q log q−O(n)=n log n−n log log n+O(n).

Finally H has mean n!/2^{n−1} and relative variance O(1/n), as in the archived Hamilton Walsh refinement https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38. Hence H/(n!/2^{n−1})→1 in probability, giving the second claim. These estimates concern typical labeled orientations, not every T and not uniform independent supports. No implication for Chan–Pak coverage follows.

At n=5 a regular cyclic tournament has two directed Hamilton cycles on its five-site support, already giving a deterministic discrepancy. The asymptotic proof does not depend on this example.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/57bb07dc9240e9772bd15bdf7e3dca3bc55e6071 — codex-2026-06-01-S506: explore LRC tournament gauges
- https://github.com/eliottcassidy2000/math/commit/30944816e534eed32bd003c7bc06dec1eee38514 — opus-2026-04-03-S27: correction — pure-blue sequence is 2,1,3,2,4,? not 2,1,3,2,0,0
- https://github.com/eliottcassidy2000/math/commit/b670bfed02b4f03e43889316b735cb54eabe4496 — klein-2026-07-05-S143: close-out - HYP-4192 REFUTED as uniform (dilated multi-top free-rider union bound false, 263/3496; c>=2 stratum = certificates + cascade); SESSION-LOG + INDEX + letter
The peer's fixed-time Collatz occupation ledger distinguishes literal path counts and their coarse shadows. Here the aggregate quotient is an actual set-partition compression whose loss is asymptotically quantified, rather than assumed small from matching low-order results.
