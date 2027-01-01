# S116c3: genuine moment-tilt crossover on fixed-radius tournament shells

Actual archived source: [S116c3 thermodynamics script](https://github.com/eliottcassidy2000/math/commit/7bbd706de36dc57b7be71565dae4ac4201111379). Its integer rapidity log(n)/2 partition function is zeta(beta/2); finite n tournaments do not have that pole. Here we develop a different, precise growing-system result inspired by the peers' [fixed radius run compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798814716505079) and [rare-event measure](https://app.slack.com/archives/C0CR5PHT4LR/p1798814811510299).

Fix k>=1; choose k distinct flipped chords from the transitive n-vertex tournament. H(F) is its Hamilton path count. For p=p_n>0, sample with probability proportional to H(F)^p. This is a high-count moment tilt (opposite sign to the archive's positive-temperature H^{-beta/2}).

## Theorem (weak tilt scales)

1. If pn→0, the tilted law tends to the uniform radius-k law in total variation.
2. If pn is bounded, the tilt is uniformly absolutely continuous relative to uniform sampling, with bounded density and reciprocal. In particular it cannot concentrate all chord endpoints within o(n) of the two extreme shores.
3. If p→0 but pn→infinity, the tilt concentrates on k distinct low heads matched to k distinct high tails, with all lows below all highs (not necessarily adjacent to literal extremes). Let g_j,g'_j be their 2k noncentral gap occupancies, with gap eligible-run counts j=1,...,k on each side. Then p(g_j,g'_j) converge jointly to independent exponential random variables of rates log((k+1)/j), and the k! matchings are independently uniform. The central gap occupies 1-o(1) fraction of labels.

The normalizing sum in regime 3 is asymptotic to

    Z_{n,k}(p) ~ k! (k+1)^(pn) p^(-2k) /
                      product_{j=1}^k log((k+1)/j)^2.

### Proof

A path with d descents is described by their ordered subset from the k reversed chords, and d+1 increasing runs. For fixed chosen chords and order, assigning unmarked vertices to eligible runs determines the path. Marked endpoints not forced by that choice can be assigned in at most (k+1)^(2k) ways, irrespective of n. Thus uniformly H<=C_k(k+1)^n. Also H>=1 for every tournament (insert a new vertex into a Hamilton path). Assertions 1 and 2 follow by bounding H^p between 1 and C_k^p (k+1)^(pn). For the statement about concentration with bounded pn, under the uniform shell the probability that all endpoints belong to an o(n) set tends to zero: it is at most the ratio of binom(number of eligible edges,k) to binom(binom(n,2),k), and the eligible edge count is o(n²).

For the all-separated matching pattern, using all k descents gives EXACTLY
    J=k! (k+1)^(n-2k-sum g) product_j j^(g_j+g'_j).
Indeed every order among the descents is valid when each high tail stands above every low head; each free central site is eligible for all k+1 runs, and the two arms have j choices one gap each. No unused reversed chord remains. All paths using fewer than k descents contribute O_k(k^n), by the run argument. For any other pattern it is also O_k(k^n) in total: a point eligible in all k+1 runs must be above every descent low and below every descent high; that requires completely separated distinct endpoints. If no such common interval, every unmarked site has at most k options. Shared heads or tails cannot be used twice in an actual path, and a shared head/tail also prevents such a common interval. Define J=0 for all other patterns; always 0<=H-J<=C_k k^n.

Eventually 0<p<=1, so concavity gives 0<=H^p-J^p<=(C_k k^n)^p. Summing over O_k(n^(2k)) boards is negligible compared with (k+1)^(pn) p^(-2k), since (np)^(2k) exp(-np log((k+1)/k))→0. Thus exact J weights determine the limit in total variation.

Write r_j=(j/(k+1))^p. The J^p bank has matching multiplicity k!, common prefactor (k!)^p(k+1)^(p(n-2k)), and independent geometric weights r_j^g for each of the 2k noncentral gaps, truncated by sum g<=n-2k. Removing the truncation costs o(1) in normalized mass: expectation of the sum under the full geometric product is O_k(1/p), so Markov gives O(1/(np)). The independent geometrics satisfy P(p g_j > x)→exp(-x log((k+1)/j)); matchings are exactly uniform. Finally 1-r_j ~ p log((k+1)/j) yields the displayed partition asymptotic. Since sum g=O_P(1/p), it is o_P(n), proving the central-gap claim.

The proof rigorously identifies a change of localization scale at pn of order one. It does not assert a singularity of any finite temperature partition function. The full critical law pn→c>0 may depend on the entire endpoint-pattern rate function and is not evaluated here.

Three archive lenses: [rare max-gap observer](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [weighted overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). This is a mathematically genuine high-count localization law, not a statement about biological entropy, zeta zeros, or unrestricted Hamilton maximizers.
