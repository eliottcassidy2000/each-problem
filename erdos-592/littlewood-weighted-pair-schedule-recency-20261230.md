# Erdős 592: source status and an all-actor recency law for weighted pair schedules

## Status before any new claim

Erdős 592 asks which countable beta satisfy omega^beta -> (omega^beta,3)^2 (red copy of the entire ordinal, or blue triangle). A complete classification has already been claimed and independently kernel-replayed, though not yet human-refereed. The upstream source [JoaFoschiatti/erdos-592-lean](https://github.com/JoaFoschiatti/erdos-592-lean/tree/b6c438f492801be37ade1e77672deb34932993a9) gives beta<=2 and beta=omega^gamma where expanded Cantor normal form of gamma has at most two terms, or exactly three terms all 1 or epsilon numbers (repetitions counted; gamma=0 is already covered). The [Dec 18 independent verification report](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports two separately written formalizations of the same underlying approach, both freshly kernel-replayed, and still requests human expert reading. We have read the original proof README, [short mathematical cases](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/short.md), [word verification](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/words.md), and [proof map](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f492801be37ade1e77672deb34932993a9/english/proof-map.md). We have not independently replayed the complete Lean kernel or proved the ordinal reduction. The finite three-level uniform cost 15 is their result; four levels already have a word with no coordination. This note identifies a smaller structural bridge to our tournament and automaton work, not a new solution of the original problem.

## New all-actor move-to-front identity

Let r>=2 named actors occur in a finite physical word W of length s, consecutive actors distinct. Each action may carry a height from a finite alphabet. For each unordered pair {a,b} delete all other actors and coalesce maximal same-actor runs, taking the maximum height within each run. Let m_ab denote its number of runs. For each repeat occurrence of actor a let q denote the number of distinct other actors occurring since the previous a.

Then
    sum_{a<b} m_ab = s + r(r-2) + sum_repeat (q-1).
For three actors with equal target m, the source's cost 3m-s-3 is exactly the number of repeat actions which have seen both other actors since their previous occurrence. This is a literal recency cost, not just a nominal number of simultaneous moves.

Proof. Every physical action survives in r-1 pair projections before coalescing, giving (r-1)s occurrences. A repeat of a merges into the previous a-run on exactly r-1-q pairs, namely those whose other actor has not appeared between the two a occurrences. A first occurrence never merges. Summing gives
    sum m_ab=(r-1)s-(r-2)(s-r)+sum(q-1),
as claimed. With all actors seen, retain the permutation of actors in most-recent-use order. The next actor at position j (1-based) has precisely q=j-1 distinct more-recent actors, so it pays j-2 and advances exactly those j-1 pair-run counters corresponding to them. The position-one transition is excluded by the no-consecutive-repeat rule. This gives a finite S_r move-to-front transducer with labelled pair increments; it tracks actual pair identities, not merely the total cost. Before all actors appear use a recency ordered subset; a first occurrence starts or advances all its incident pairs at cost zero.

## Generic exact coordination compiler

For arbitrary target pair tapes of possibly unequal lengths, with prescribed actor order and each run maximum in [1,h] or wildcard, the following exact dynamic program finds whether a physical word exists and, if so, a minimum recency cost. State: recency list of actors already seen; for each pair, index of the currently open target run (or unstarted), current maximum (0..h). The open actor is determined by recency, except for an unstarted pair. For each action choose an actor different from the most recent and a height.

- A pair containing that actor either starts its first run, continues its current run (update maximum), or closes the current run and advances once. The recency order determines which.
- On closing, require exact equality to the target unless wildcard; enforce the next target actor, index bound and upper maximum bound.
- Unaffected pairs stay fixed. At termination require every tape fully consumed and all last maxima legal.
- At least one pair index starts or advances at each action: the pair with the previous actor (or any incident pair at the very first action). Therefore the index sum strictly increases; the state graph is a DAG despite recency permutation cycles.

For fixed r,h, the number of states is at most exp(O(r log r))*(h+1)^binom(r,2)*product_{a<b}(m_ab+1). The action branching factor is at most rh. Store reachability and maximum physical length, or minimum accumulated recency cost; these are equivalent by the theorem. This compiler is O(m³) for three equal-length tapes with fixed height, independently of target shape. Unlike the paper's enormous precomputed universal language cover (which has a linear witness algorithm), it is an elementary per-instance compiler and does not show the uniform three-level cost bound or ordinal transfer. It also accepts asymmetric pair tapes by design, giving the natural generalization toward four/five actor experiments.

## Independent replay

43,954 reduced actor words (all actor counts r=2,3,4 through length9, and r=5 through length7, requiring every actor to occur) compared direct pair projection/run counts against the recency-increment transducer and cost identity. All checks exact.

A separate memoized height compiler, free ends **w** per tape and alternating actors beginning with the smaller, reproduced the paper's short cases:
| internal tape | height cap | maximum physical length | minimum cost |
|---|---:|---:|---:|
| 1 | 1 | 10 | 2 |
| 11211 | 2 | 21 | 3 |
| 12321 | 3 | 20 | 4 |
| 111342231 | 4 | infeasible | infeasible |

The last is the source's four-level counterpattern X=11421,Y=1323 interleaved, and this test is only a finite replay. The DP explored respectively 41,491,903 and2293 states.

## Connections to our work
- [Ternary golden-gap carry and nearest components](https://github.com/eliottcassidy2000/each-problem/commit/870e16093a865f504f6ee7a4b2fc35d476625eba) demonstrates a literal no-adjacent local refinement rather than pattern numerology.
- [Named cycle profiles and suppressed cores](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c) distinguish paths with the same unmarked count, as do the pair increments here.
- [Twin cotangent subdivision](https://github.com/eliottcassidy2000/each-problem/commit/89ea6d8ba28f51f41f7fae4f6b318cdbf87a094e) preserves marked founder data through recursive refinement; the physical schedule has a comparable permutation state instead of a scalar.
- [GLn low-degree rank-pencil collision](https://github.com/eliottcassidy2000/each-problem/commit/106fb8d27aeb1613f28bb516ed48bade4075d683) is another example where all scalar counts forget which named direction is readable. The schedule proof requires the actual pair tape, not its histogram.

This suggests investigating general r-action cost thresholds and their relation to the tournament metagraph and finite automata, without extrapolating a partition-ordinal theorem for blue K_r from the triangle case.
