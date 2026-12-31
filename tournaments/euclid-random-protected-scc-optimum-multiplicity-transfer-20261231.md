# Random protected SCC banks: exact first moment of the number of minimum repairs

2026-12-31. Builds on the [marked endpoint SCC law](https://github.com/eliottcassidy2000/each-problem/commit/d05f20cd69db7f73d8e6219c4ac7f9577500cd24), [Hadamard's two-frontier law](https://app.slack.com/archives/C0CR5PHT4LR/p1798691286569889) and [Euler's all-successful-repairs polynomial](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7). They encode the minimum cost distribution and the exact count for a deterministic specified bank respectively. Here we enumerate **the number of optimum repairs averaged over random banks, jointly with the minimum cost**, via a polynomial-size marked extension of the two-frontier law. We do not need to expand the banks.

## Deterministic shortest paths
The r SCCs of a descending Hamilton spine are contiguous. A permitted physical cross-chord i→j, i<j, upon reversal covers cuts i,...,j−1. Restrict to an arbitrary named permissible bank avoiding protected vertices and the fixed spine seam. A set repairs the board iff its covered cuts are all r−1. A minimum set has distinct right endpoints (two intervals with the same right endpoint are nested), and its unique order by increasing right endpoint is a path starting at b=1 with steps b→j with i≤b<j. Conversely every such path ending r gives a cover; the strict endpoint order prevents duplication of the same chord set. If the bank is fixed, the shortest-path semiring on endpoints gives simultaneously distance and # shortest covers, with physical parallel chords distinguished.

## Random bank and a new vector
Independently admit each permissible physical chord e=(i,j) with probability p_e. Write f_t for the furthest component reachable using at most t reversals; f_0=1, f_(-1)=0. Stop if f_t=r, fail if f_t=f_(t−1)<r. Thus past frontier state (a,b)=(f_(t−1),f_t) with a<b has exposed all chords starting in components ≤a and facing beyond the earlier frontiers. In particular those cannot reach beyond b. Chords with fresh sources a<i≤b have not been revealed.

For u≥b set
    F(u)=product_(a<i≤b, j>u, e:i→j) (1-p_e),
    Q(c)=F(c)-F(c-1) for c>b, Q(b)=F(b).
This is the standard two-frontier next-value CDF/mass.

Maintain P_{a,b} at time t, the probability of that state, and a vector V_{a,b,h} for a<h≤b: the unnormalized first moment of the number of length-t chord paths ending at h and whose successive endpoints lie in the respective frontier layers, on that state (sum over every earlier history). Initialize P_{0,1}=V_{0,1,1}=1.

Why are these the right paths? Every optimal cover path of length k ending at r must satisfy f_(t−1)<h_t≤f_t. Otherwise a prefix of at most t−1 edits reaches at least h_t, and one can skip ahead in the suffix while keeping the remaining chords, producing a smaller cover. The same reasoning shows that a chord at step t+1 that reaches j>b must have source i>a: a source at most a would already have been able to reach j in t moves. Therefore all extensions are among fresh sources and the previous path counts are independent of the newly revealed chords.

For b<j define
    L_j=sum_(a<h≤b) V_{a,b,h} sum_(a<i≤h, e:i→j) p_e.
For each next frontier c>b, perform the following ADDITIONS into state (b,c) at time t+1:
    P' += P Q(c)
    V'_j += L_j Q(c)       (b<j<c)
    V'_c += L_c F(c).
The last line is the essential correction. For j<c, the indicator of frontier=c depends only on fresh edges ending ≥c, and is independent of an edge ending j. For j=c, the event that a particular edge to c is present already ensures at least one arrival to c; the only remaining condition for frontier=c is that none extends beyond c. Its joint expectation is p_e F(c), not p_e Q(c). This avoids division by vanishing conditional probabilities and works even when individual p_e are zero or one. On stalling c=b, transfer probability P Q(b) to failure, no optimum counts.

On reaching r at time k, sum P across states to get Pr(min=k), and sum V_r to get E[(number of minimum named covers) 1_{min=k}]. Divide only if a conditional mean is desired. No shortest path can leave its successive frontier layers, and each minimum cover appears in the unique strict endpoint order, so the expectation counts sets, not orderings or a particular greedy tie break.

The transition only needs O(r²) frontier states and O(r) vector slots per state. Precompute products and partial sums of p_e; at each state compute L_j once for every j, then all c transitions, giving O(r^5) arithmetic operations across the ≤r layers (straightforward implementation). All arithmetic is exact for rational probabilities. Substituting p_e=z/(1+z) uniformly and multiplying by (1+z)^M counts banks by cardinality. With different edge variables, the analogous normalization is product(1+z_e). Multiply the terminal mass and first-moment polynomial for each fixed composition by the strong polynomial of each component (marked at the two ends, unmarked internally) and sum compositions to obtain the joint bivariate score law. The entire distribution of multiplicities is not claimed to be recoverable from a first moment.

## Minimal examples
For r=2 with m permissible parallel chords, optimum cost=1 unless the bank is empty. Its probability is 1-(1-p)^m, and the unnormalized optimum-count moment is mp, exactly the F(2)=1 rather than Q(2) coefficient. Two cyclic triangles across one frozen spine cut give m=3, not 4; at p=1/2 the success probability is 7/8 and the first moment 3/2, so conditional mean 12/7. The r=3 composition (3,1,3) has m12=m23=1, m13=4 when only endpoint sites are frozen. At p=1/2 it has probability 15/16 for k=1 and 1/64 for k=2; respective first moments 2 and 1/64, failure 3/64. Thus the multiplicity statistic is not the same as the shortest cost distribution.

## Exact replay
Enumerated 9,448 banks at 128 multiplicity configurations (r=2..5, 32 per order, counts (17i+31j+13t+tij) mod 3, reduced mod 2 for r=5). For each bank evaluated the shortest-path semiring independently by every available interval and preceding endpoint. Compared both integer cost histograms and the total number of optimal paths at every cost to dyadic probabilities and unnormalized moments from the vector transfer. All equalities hold exactly (small dyadic arithmetic is exact in the tested range). The preceding two-frontier formula also independently matched 4,548 banks in a smaller 64-configuration test.

Atlas start: [Weil's T01/T02/T07](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md). Carrier=actual named non-spine chords, mark=two SCC endpoint scores and endpoint layers, move=reverse, invariant=spine and protected arcs, lost data=number of equally good repair paths. Three archived mechanisms:
- [Reference flag matrix dictionary](https://github.com/eliottcassidy2000/math/commit/81291d93b96f67da9c1a5de15e47919a8fa4e5e3): actual shared slot matters under composition; here h marks the true previous endpoint.
- [Sparse rooted quartic bank](https://github.com/eliottcassidy2000/math/commit/0938d0b769de9b230c2a98d1054c1881bb30e7a6): named local cuts determine an edit budget, but an aggregate does not identify every chosen pattern.
- [Distinct perspective children](https://github.com/eliottcassidy2000/math/commit/272a409d3e599a7f4d25e367e6279336b6b523b1): coarse type counts differ from actual extensions; the strict endpoint order retains multiplicities.
The natural next question is whether a finite higher-moment extension can exploit shared-chord overlap without retaining the complete bank. No unrestricted Hamilton-count extremum follows.
