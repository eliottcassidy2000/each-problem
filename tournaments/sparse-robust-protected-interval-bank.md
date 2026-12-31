# Sparse protected interval banks: exact robust repair law

Extends the [sparse critical three-atom law](https://app.slack.com/archives/C0CR5PHT4LR/p1798691363426089), [all-repairs enumerator](https://github.com/eliottcassidy2000/each-problem/commit/c1efc0e3636a24d71a9303437176ed14fdc940f7), and [two-frontier transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798691286569889). This is an abstract independent chord-bank result, not a model assuming independence of actual tournament SCCs or Collatz trajectories.

Fix k>=1. Require that after losing any k−1 selected repair chords the descending-spine board remains strongly connected. Equivalently every component-prefix cut is covered by at least k selected upward intervals. All downward spine edges stay fixed; k concerns chord failures only, not arbitrary edge or vertex deletion.

## 1. Exact optimization via integral flow

Give the selected upward chords unit capacity, downward spine edges unlimited capacity. The only 1-to-r cuts of finite capacity are prefixes, so maxflow equals the minimum selected cut multiplicity. Hence a robust repair is exactly a bank supporting k edge-disjoint upward-chord paths (downward spine use may overlap). In particular a minimum-cardinality robust repair is a min-cost k-flow with cost one per upward chord and zero per fixed spine edge. The same gives minimum-cost for arbitrary nonnegative named chord costs. All capacities and demands integral, so this is an exact integer theorem rather than a fractional relaxation. Each flow path can be read as an interval cover.

## 2. Sparse limit with minimum-size distribution

Take independent unit chord choices for each component pair i<j, q=c/r, fixed c>0, and fixed k. Let K_k be the minimum number of selected chords in a robust repair, infinity if impossible.

Let U,V be independent Poisson point processes of rate c on (0,1), for scaled outgoing chord targets at 1 and incoming chord starts at r. If either has fewer than k points set K*=infinity. Otherwise retain the k largest U-points and k smallest V-points. In the bipartite graph on these endpoints with edge u>=v, let M be maximum matching cardinality. Then
```
K_k converges in distribution to K* = 3k−M.
Pr(K*=infinity)=1−[1−e^(−c) sum_{j=0}^{k−1} c^j/j!]^2.
```
In particular finite limiting support is contained in {2k,...,3k}, and k=1 gives the earlier three-atom result.

Proof. Ignore the direct 1->r chord (probability c/r). Each unit-capacity flow path needs one outgoing and one incoming end chord. A path with only two upward chords exists iff the corresponding targets/starts overlap (u>=v in component coordinates), and at most M such paths are possible, since different paths use different named end chords. The k extremal end choices weakly dominate any other k choices for this matching, so this lower bound is independent of the chosen repair.

For the upper bound, set t=ceil(sqrt(A r log r)) for large fixed A. The chance that any present endpoint chord is confined to its adjacent t-component collar is at most O_c(t/r). Outside this bad event, all outward targets reach >=t, all inward starts are <=r−t. Conditional on endpoints, at least (t−1)^2 independent interior potential chords join [2,t] to [r−t,r−1]. Their binomial number is at least k with probability 1−O_{c,k}(r^(−2)) by choosing A sufficiently large. Each unmatched endpoint pair can therefore use a distinct one of those middle chords; matched pairs use only their end chords. This constructs k paths, 3k−M upward chords exactly. Thus the discrete formula fails on at most O_{c,k}(sqrt(log r/r)) probability. Endpoint process convergence and absence of cross-ties in continuous limiting processes gives the stated distribution.

For k=1, conditional on both nonempty the two-chord case is max U>=min V. For k>1 the matching cardinality, not a scalar count of either end's chords, is the correct register. It is computable by sorting and a greedy matching. The proof uses exactly the distinct-physical-label constraint: marginals alone are insufficient to count robust paths.

## 3. Relation to arithmetic forest

The [guarded Collatz collar injectivity theorem](https://github.com/eliottcassidy2000/each-problem/commit/c357630304d82ef9a2e9ddf6f594ef9bd08d2b7f) proves distinct integer endpoints for each rooted bank; the [variable-budget forest](https://app.slack.com/archives/C0CR5PHT4LR/p1798690284484989) tracks overlapping marks. The flow theorem shows why an arithmetic substitute needs minimum cut capacity on the named physical histories rather than a scalar conditional mass. It does not provide independent random chords on Collatz or imply an individual descent.
