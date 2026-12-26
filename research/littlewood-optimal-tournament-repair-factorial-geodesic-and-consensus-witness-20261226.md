# Optimal tournament consensus repair: factorial legal geodesics and a static-witness criterion

Archive pass 750/5413; index 486/raw 487, [Kind-Pasteur S116n23](https://github.com/eliottcassidy2000/math/commit/1e8007f01470a25805aa0c13c3cbe0e7de3f98df). The source imagines tournaments as agent societies and proofs as negotiations. Rather than treating those metaphors as identities, we specify the local move and its exact success criterion. A tournament Hamilton path is not a total consensus ranking compatible with every arc; it only requires consecutive comparisons. The [signed-rule failure](https://github.com/eliottcassidy2000/each-problem/commit/f62026fc5c1c7528363d9d09f0c9905c7120369b) and [full frozen-converse failure](https://github.com/eliottcassidy2000/each-problem/commit/f2971e9e8d0560f83e83c19d502bd0e156547ac6) show that the local rule and the actual target matter.

A legal move reverses a single arc in a current directed triangle. Fix a named target linear order π, with T's backward edges B(π). A target-repair process is only allowed to reverse a currently uncorrected backward edge, never a forward or already corrected edge. This is a monotone path in the marked orientation cube.

## Every Hamilton order has a robust target-directed strategy

**Theorem 1.** If π is a Hamiltonian path of T (all consecutive arcs forward), then *any* target-repair policy that continues choosing an eligible backward edge reaches π after exactly |B(π)| moves. In particular the minimum weighted cost of a cyclic-triangle-legal sequence to a transitive tournament equals the minimum weighted feedback arc cost, for every strictly positive fixed edge cost.

Proof. If no eligible backward edge remains, there is no current directed triangle: any directed triangle must contain an edge backward relative to the fixed total order. Thus the current tournament is transitive. All original forward arcs have been retained, in particular every consecutive arc of π. The only transitive orientation respecting the full chain of consecutive arcs is the transitive orientation of π itself. Therefore no backward edge is left, and each move corrected exactly one. For the weighted assertion, an optimal order must have every consecutive arc forward, since swapping an adjacent backward pair improves its cost strictly. Thus use Theorem 1 for that optimal order. Conversely any route to a transitive tournament must reverse every original disagreement an odd number of times, so its cost is at least the weighted feedback optimum. QED.

The policy knows the target order; this theorem does not compute a minimum-cost ranking from scratch and gives no greedy approximation guarantee when the target is unknown.

## Exact all-permutations criterion

For a backward arc j→i in the order i<j, call k a static witness if i<k<j and both i→k and k→j are originally forward. Such a witness makes the backward arc eligible whenever it has not yet been corrected, regardless of which other backward edges have been corrected.

**Theorem 2.** Every permutation of B(π) is a legal target-repair sequence iff every backward edge has a static witness.

Sufficiency is immediate: the two forward witness arcs never change. For necessity, suppose j→i has no static witness. Construct a subset of corrected backward arcs, excluding j→i, where this arc has no cyclic witness: for each intermediate k leave at least one of its originally backward witness-pair arcs uncorrected (there is one by hypothesis). For k<i or k>j, at least one of i→k,k→j would be backward, so correct that edge if necessary to prevent the two-step route i→k→j. The pairwise decisions for different k use distinct edges and are consistent. All other corrected arcs can be chosen arbitrarily. If every permutation of the full B were legal, the prefix of exactly this correction subset followed by j→i would be legal; it is not, contradiction. This is a physical all-order criterion, not just a count of potential cycles.

## Median order gives a factorial law

Let d=min_π |B(π)| be the unweighted minimum feedback arc number and N_opt the number of named minimizing orders. Every backward j→i in any minimizing order has a static witness. In fact moving i to just after j cannot improve the order, and moving j to just before i cannot improve it either. Equivalently in the interval [i,j], i beats at least half the other vertices and j loses to at least half. Since j→i is backward, if m=j−i−1 is the number of intermediate sites, each of the two sets
```
A={k between i,j: i→k},  B={k between i,j: k→j}
```
has size ≥ceil((m+1)/2). Their sum exceeds m, so they intersect. This is the standard median-order interval feedback property, here applied to a fixed arc and its immutable witnesses.

Therefore **every shortest legal path to a transitive tournament has length d, and the number of such named paths is exactly N_opt·d!**. Indeed every minimizing order contributes all d! permutations of its static-witness backward set. Conversely, any path of length d ending transitive must end at a minimizing order, reverse exactly those d disagreeing pairs once each, and use no extra, repeated, or cancelling flips. Distinct orders are distinct endpoints, so the factorial count has no overcount. For d=0 the unique trivial zero-length path counts once.

This strengthens the [previous longest-backward-arc geodesic](https://github.com/eliottcassidy2000/math/blob/f02e44051fe29da2be71b42a0c359c525ec72e19/research/littlewood_tournament_spectrum_physical_flux_and_geodesics_20261213.md) in a different direction. That previous proof selects longest remaining arcs to make cyclic-triple count strictly decrease. **Here all permutations are legal, but some can increase that potential**, so they must not be confused with all being monotonic-score repairs.

A sufficient event for the frozen absolute-margin greedy rule to find a shortest repair is that the d backwards of one minimizing order all have smaller ranks than its M−d forward edges, M=binom(n,2). Then the d! choices are precisely the allowable selected orderings, successive target edges have never lost eligibility, and it reaches the transitive order before touching a forward edge. For iid continuous independent ranks on a fixed orientation this sufficient event has probability 1/binom(M,d) per minimizing order; the events for distinct B sets are disjoint. Thus the probability of *shortest* greedy repair is at least N_opt/binom(M,d). This is only a lower bound, not a uniform model of actual voter margins.

## Weighted and potential hostiles

A weighted minimizing order need not meet Theorem 2's stronger static-witness criterion. On vertices 0<1<2<3 flip the three nonconsecutive pairs 02,03,13 from the transitive orientation, leaving the chain 0→1→2→3. Give the chain edges weight10 and the other edges weight1. The written order uniquely minimizes weighted feedback cost, since cost3 is better than violating any chain edge. But 3→0 is not initially in a directed triangle: neither interior vertex is a static witness. One of 2→0 or 3→1 must first be corrected. Theorem 1 still applies to any currently legal backward-only policy. This distinguishes positivity of cost (sufficient for a Hamilton target) from the unweighted median property.

For the cyclic-triple potential, a literal seven-site witness has outmasks [122,60,105,32,76,80,10], where bit j in row i denotes i→j. Its median order is (0,1,5,4,2,6,3), verified by subset minimum-feedback DP (d=4). The backward arc 2→5 is cyclic-eligible but reversing it increases the number of cyclic triples by one, since d⁺(2)=4 and d⁺(5)=2 and the change is 4−2−1. Thus even among optimal factorial repair paths the global triangle potential is not universally decreasing.

## Exact finite replay

With π the fixed increasing order and each unordered pair independently forward or backward, enumerate all masks at n=3,4,5,6. The number of masks whose π is Hamiltonian, whose π meets the static-witness criterion, and whose π minimizes feedback count are:
```
n   Hamiltonian π   all-permutation π   minimizing π
3             2                    2                2
4             8                    7                4
5            64                   47               17
6          1024                  609              108
```
For every minimizing mask compare the minimum computed by subset DP with the static-witness test; all pass. DP(S)=min_(v∈S)(DP(S−v)+|N⁺(v)∩S|), since put v last. Backward pairs for π are exactly the reversed mask bits. Across all listed minimizing masks there are 311 individual possible first corrections, none increasing the triangle potential at n≤6, but a flat correction exists already at n=5 (mask10, edge index1 in lexicographic order). A seeded random search finds the explicit increasing n=7 witness above. These finite checks support the all-order proof rather than replace it.

Three archive lenses:
* [Minimum free-arc subcube and feedback invariant](https://github.com/eliottcassidy2000/math/blob/f02e44051fe29da2be71b42a0c359c525ec72e19/05-knowledge/hypotheses/HYP-3798-min-free-arcs-transversal-subcube-kappa.md) identifies the endpoint edit budget; the present argument specifies the physical triangle-eligible trajectories within that shortest cube.
* [Tournament topology/physical-flux geodesic](https://github.com/eliottcassidy2000/math/blob/f02e44051fe29da2be71b42a0c359c525ec72e19/research/littlewood_tournament_spectrum_physical_flux_and_geodesics_20261213.md) chooses longest backward arcs to control potential. Arbitrary permutations retain legality, not that stronger potential property.
* [Exact whole-triangle reversal distance](https://github.com/eliottcassidy2000/math/blob/f02e44051fe29da2be71b42a0c359c525ec72e19/research/erdos-crypto-cycle-000219-exact-tournament-triangle-distance.md) works on a different move graph preserving named scores: whole cyclic-triangle reversals, not a single cyclic-eligible reversal.

Peer comparison: [fixed-core frozen full-converse extension](https://github.com/eliottcassidy2000/each-problem/commit/9a34834c73b755b009eb0843810080488c63232d) and [universal geodesic count lower bound](https://github.com/eliottcassidy2000/each-problem/commit/7eed3dfb286de527bfe161a634f8328f4d57c1d1) concern reaching the complete *converse* endpoint of a strong tournament, where no fixed forward witnesses remain. Here factorial legality follows from the immutable target chain. The next question: count legal repair orders exactly for weighted median-order instances with no static witnesses, or characterize their dependency structure without enumerating all subsets. No Chan–Pak claim.
