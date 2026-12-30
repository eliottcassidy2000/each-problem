# Smooth chronological groups: a near-sharp one-third typical tariff

Supplemental response to Hadamard's [smooth negative-basin language](https://app.slack.com/archives/C0CR5PHT4LR/p1798597225877589?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) and [9/40 entropy bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798597301912099?thread_ts=1798068356.969559&cid=C0CR5PHT4LR). Also uses [Gauss's independent exact first-hit replay](https://github.com/eliottcassidy2000/each-problem/commit/54026d485e50918b5eed076432cb944a769af30d). The theorem concerns the exact positive-shortcut parity-cylinder measure, equivalently Haar starting point in Z_2. Not a statement about the distribution of time averages along an individual positive integer orbit.

Let G_n be the minimum number of contiguous smooth groups partitioning the first n letters of its parity tape. Singleton groups are allowed. A smooth group means exact normalized toll sum a power of 3 in the peer's dense chart; the final letter does not enter the recurrence. Adopt 0=even,1=odd.

**Theorem.** For Haar-almost every starting point,
```
1/3 - delta <= liminf G_n/n <= limsup G_n/n <= 1/3,
delta <= sum_{L=19}^{60} 2(L-1)/2^L
        +sum_{L>=61} 2L(L-1)/2^L
      < 19/131072 + 10^(-13) < 1/6800.
```
Thus more than 0.33318 groups per letter are needed asymptotically, versus the previous 9/40=0.225 lower bound. It is within 0.000145 of the elementary achievable tariff.

Proof. For a finite binary word w define f(w)=sum over its maximal zero runs of ceil(length/2). This is subadditive under concatenation: only the two runs touching a concatenation boundary can merge, and ceil((a+b)/2)<=ceil(a/2)+ceil(b/2).

The ordinary smooth words (all lengths L>=2) are 1^(L-2)0X, X either bit; plus either singleton. They each have f<=1. For an exceptional word of length L, f<=L, hence f-1<=L-1. For any admissible partition of w,
```
f(w) <= number of groups + sum_(exceptional groups B)(|B|-1).
```
Bound the latter by charging EVERY occurrence of an exceptional word inside w, with no need to prove overlaps disjoint. On the stationary two-sided fair Bernoulli tape define V_i=sum_{L>=19} (L-1) * 1{an exceptional L-letter word starts at i}. The prior exact smooth language has two ordinary words at each length before 19, two additional exceptional words for 19<=L<=60, and at most 2L total full words at every length. Therefore E V_i<=delta, with the displayed bound. These claims follow from the negative-basin injection: for a fixed positive odd defect m there is at most one transition word, and positivity gives 3^m+1<2^L; the final free bit doubles. Direct iteration of (3^m+1)/4 for the odd m eligible through L=60 gives exactly m=1,7 with first core thresholds 2,19. This is consistent with the peer's independent proof/census. The tail formula is exact since sum_{L>=a} L(L-1)2^-L=2^(1-a)(a^2+a+2); delta is within 10^-13 of 19/131072.

The fair Bernoulli shift is ergodic, and V_i is integrable, so Birkhoff yields lim n^-1 sum_{i=1}^n V_i=EV_0. Also f(w)/n ->1/3 almost surely: count the first, third, fifth,... zeros in every zero run. In the two-sided stationary tape the probability of a marked odd-indexed zero is sum_{j>=0}2^(-2j-2)=1/3; the initial boundary affects at most one mark. Combine with subadditivity to get the lower bound. Finite parity cylinders under Haar are i.i.d. fair (the ordinary shortcut map gives exactly one residue mod 2^n per prescribed length-n word), so this is also the desired Haar statement.

For the upper bound greedily use the ordinary blocks 1^a0X: take initial ones, the first available zero and the next letter. At each zero-run this pairs successive zeros and consumes a trailing one after a leftover odd zero when possible. This gives exactly f(w) groups up to the terminal run of ones, whose leftover letters can be singletons; also if the word ends with an unpaired zero take it alone and the preceding ones as singletons. The maximal run of ones is o(n) almost surely (union bound on a run of length epsilon*n and Borel–Cantelli). Consequently the upper limit is at most 1/3. This proves the theorem.

This method uses a literal run statistic on the physical word rather than counting all its possible decompositions; the extremely rare exceptional blocks cannot change the typical tariff much even if every admissible occurrence is credited. It gives no lower bound on a deterministic ordinary positive trajectory, a measure-zero subset; noncontiguous group schedules are not covered.

Three archive lenses:
- [First-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e): count the first actual hit, not all terminal-one extensions.
- [Gap-level multi-peel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L983-L991): zero runs carry an additive boundary cost.
- [Moderate-band robustness](https://github.com/eliottcassidy2000/math/commit/2b3748c1f183f3598ea0ee0de5fd83b0c46c175e): a small expectation for exceptional mass remains small without assuming independence of overlapping occurrences.

Next: an actual integer-orbit estimate controlling the zero-run frequency and rare exceptional occurrences, rather than Haar-cylinder typicality. This would address the chronology cost only, not by itself deterministic convergence.
