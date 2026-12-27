# Transfer 930 — The sharp three-flip Hamilton ball and an all-fixed-radius asymptotic

Source [Opus S92v](https://github.com/eliottcassidy2000/math/commit/7bf55b46bd8b1cbfb73bb7b6fd3be3b5361037a0) proposes a linear height bound from the transitive class and a greedy optimizer. A flip can change many long cycles at once, so the bound is false even on its five-site data. We give the exact maximum in the radius-three ball at every order and the leading extremal law for every fixed radius.

Let M_k(n) be the maximum H among tournaments obtainable from an ordered transitive n-tournament by reversing at most k distinct arcs. This is exactly the radius-k ball about the transitive isomorphism class, since relabeling can be lifted along any sequence of physical flips. For every fixed k≥1,
```
M_k(n) = k! (k+1)^(n−2k) + O_k(k^n).
```
Moreover for all sufficiently large n every maximizing reversal set is a matching joining the first k to the last k vertices of the transitive order. Thus the remaining exact optimization is finite (k! extreme matchings), independent of n. At k=3 we close that finite comparison and the short-order exceptions:

**For every n≥7, M_3(n)=6·4^(n−6)+28·3^(n−6)+13·2^(n−6)−11**, with unique maximizing pattern reversing the three nested extreme arcs (1,n),(2,n−1),(3,n−2). At n=3,4,5,6 the maxima are 3,5,15,41 respectively, and at n=6 the maximizing reversed set is (1,5),(1,6),(2,6), not a disjoint matching. These are maxima in a specified distance ball, not unrestricted Hamilton maxima.

## 1. Increasing runs prove the general asymptotic and localization

In a Hamilton path, every descent from the original ordering must use a reversed arc. Select its r used descents from the k available arcs. If two chosen descending arcs have a common tail or a common head, they cannot both occur; otherwise the selected arcs form c disjoint directed descending paths, with r+c distinct endpoints. They appear as consecutive strings in the full Hamilton path. Choose the order of these c strings in at most c! ways, and assign each remaining vertex to the c+1 increasing runs before, between or after them. Within each run the ordering is forced. Thus this selected-set contribution is at most
```
c! (c+1)^(n−r−c).
```
All possible terms with r<k or c<k together are O_k(k^n), with a uniform constant independent of the reversal pattern. If r=c=k, the arcs are a matching, with at most k! orders and (k+1)^(n−2k) placements. This upper bound is attained for *all* k-used-descent paths when all reversed arcs join the first k and last k: every unmarked middle vertex can be independently assigned to any of the k+1 increasing runs, with no other reversed arc unaccounted for. This proves the formula.

Now suppose r=c=k but the reversal matching does not have all heads earlier than all tails (heads/tails here refer to the backward directed arcs). Then some head exceeds the tail of a different arc, so an order putting those arcs consecutively has an impossible increasing run. The leading count loses at least one of the k! orders. If instead all heads precede all tails but the matching is not on the extreme positions, some unmarked vertex lies before a head or after a tail. For every order of the k arcs at least one increasing-run placement is ruled out for this specific vertex. The leading factor then loses at least 1/(k+1). The only patterns avoiding either fixed fractional loss have all unmarked vertices between every head and tail: exactly the extreme matching. Since the remaining terms are O_k(k^n), no non-extreme pattern can maximize for sufficiently large n. This proves the all-fixed-radius localization without an assumed greedy gradient.

## 2. A finite endpoint-gap formula valid for every pattern

Use m≤2k marked endpoints, sorted in the original order. A pattern is the set of k reversed pairs on these marked vertices, and (l_0,…,l_m) gives the counts of ordinary unmarked vertices in the gaps before, between and after them. For each permutation w of the marked endpoints:

- Between consecutive marked vertices a>b, no ordinary vertex can appear, and the edge a→b must be reversed.
- Between a<b, the possible ordinary vertices are precisely in rank intervals a+1,…,b. If a→b is missing (the edge was reversed), this gap must be nonempty.
- The opening gap accepts ordinary vertices before the first endpoint, and the closing gap accepts those after the last.
- All ordinary vertices placed in a gap appear in increasing order, so the only choices are their gap assignments.

For every subset J of the required-nonempty gaps, remove them and use inclusion-exclusion. Let g_i(J) be the count of surviving permitted gaps for ordinary interval i. Then
```
H = sum_w admissible sum_(J subset required gaps) (−1)^|J| ∏_i g_i(J)^l_i .
```
The convention 0^0=1 is important at the short orders. Group equal vectors (g_0,…,g_m) into signed coefficients. This is an exact fixed-pattern exponential polynomial and gives polynomial-time evaluation for fixed k, independent of whole-tournament subset DP.

For the six extreme three-matchings, the ordinary vertices all occupy one middle interval of length L=n−6. The formula gives the coefficient vector (c0,c1,c2,c3,c4) of Σ c_j j^L below. A permutation p means reverse the edges joining early index i to late index p(i), using 0-based indices within their respective triples.
| p | c0 | c1 | c2 | c3 | c4 |
|---|---:|---:|---:|---:|---:|
| 012 | 1 | −3 | 5 | 20 | 6 |
| 021 | 1 | −5 | 7 | 22 | 6 |
| 102 | 1 | −5 | 7 | 22 | 6 |
| 120 | 1 | −9 | 9 | 26 | 6 |
| 201 | 2 | −9 | 12 | 26 | 6 |
| 210 | 1 | −11 | 13 | 28 | 6 |

For every L≥1 the nested p=210 has strictly larger value than each other extreme matching by subtraction of these vectors. For example its difference from p=201 is 2·3^L+2^L−2>0. At L=0 these two tie but neither is global in the radius-three ball.

## 3. All large orders and the finite remainder

For any non-extreme three-matching the three-used-descent contribution is at most 5·4^(n−6), by the invalid-order argument or by the missing placement upper 6·(3/4)·4^(n−6). For any nondisjoint three-arc pattern the same bound holds for n≥7, since its three-used contribution is at most max(2·3^(n−5),2^(n−4)). Terms using only two, one, or zero backward arcs sum to at most 6·3^(n−4)+3·2^(n−2)+1 (a two-edge chain costs no more than a disjoint pair). These upper bounds also cover a reversal set of size <3. Subtract from the exact nested height. With L=n−6 the nested value is strictly higher whenever
```
4^L > 26·3^L+35·2^L+12.
```
This holds at L=12 and persists, since dividing by 4^L makes the right side decrease. Hence n≥18 is resolved by a strict inequality, not finite extrapolation.

For n=3,…,17 exact endpoint-gap replay enumerated every pattern and gap vector, corresponding bijectively to all reversal sets of size≤3 on the ordered n-board. There are 69 nonempty marked-endpoint patterns across k=1,2,3 and at most 27 distinct coefficient vectors per pattern. At these orders the entire bank contains 1,210,142 reversal sets, including empty; the following exact maxima result:
```
n: 3,4,5,6,7,8,9,10,11,12,13,14,15,16,17
H: 3,5,15,41,123,389,1233,4001,13353,45809,161193,580241,2130633,7958129,30152553
```
At every n=7,…,17 exactly one reversal set attains the maximum, the nested extreme matching. Its polynomial thus holds at all n≥7. Independent full Hamilton endpoint DP on all six extreme matchings at n=6,…,16 agrees with the coefficient table.

Replay pseudocode:
```python
for k in (1,2,3):
  for m in range(2,2*k+1):
    for R in combinations(all_pairs(m),k):
      if union_endpoints(R) != set(range(m)): continue
      coeff = Counter()
      for w in permutations(range(m)):
        G, required = endpoint_gap_lists(w,R) # interval bounds as in section 2
        if G is None: continue                # descending pair not reversed
        for J in subsets(required):
          v = tuple(sum(i in gap for gap in G if gap not in J)
                    for i in range(m+1))
          coeff[v] += (-1)**len(J)
      for n in range(max(3,m),18):
        for ell in weak_compositions(n-m,m+1):
          H = sum(c*prod(v[i]**ell[i] for i in range(m+1))
                  for v,c in coeff.items())
          update_maximum(n,H,R,ell)
```
Gap identities are marked gap positions (not merely equal numerical endpoints), so two gaps with the same interval bounds, if encountered, are still different placement bins.

## 4. Greedy trap and archive boundaries

The raw distance estimate (H−1)/(2(n−2)) fails because H counts all odd-cycle packings, not just triangles. The radius-one effect can already be exponential. The archived greedy promise also fails: in a direct n≤7 full class neighborhood replay, at n=6 the H37 board with outgoing row masks [32,17,3,7,13,30] has no strictly improving arc though H45 exists. At n=7 the H135 board [64,49,35,7,13,25,62] has maximum neighbor height129 (a strict trap), while global H189 exists at that order. All physical neighbors were tested. No relaxation-time argument guarantees reaching a chosen exact height by local improvements.

Archive lenses: [two-reversed-arc exact counts](https://github.com/eliottcassidy2000/math/commit/6f99cfe015ab48c72d7b17d6e66ef0c34f162c25) and the [nested two-tile optimum](https://github.com/eliottcassidy2000/each-problem/commit/8d83676c0ec40627fae4b990fa5028aa68598f24) are the previous rung; [bounded-arc finite configuration census](https://github.com/eliottcassidy2000/math/commit/b8cd9b1a298f2e6cb98abc9153d633f74207af41) records actual endpoint patterns; [feedback-arc distance observation](https://github.com/eliottcassidy2000/math/commit/b8f60850aee16c5a4df093b9fcee211e790e7fd0) identifies distance from the transitive class, separately from the all-pair diameter. The [peer transitive shell mean](https://github.com/eliottcassidy2000/each-problem/commit/9b5c8a0e963acdbe9016b30b29fe204f6f804a99) is a positive averaged statistic; our pointwise extremum and greedy counterexample show why the mean does not constrain every path. Next target: compare extreme matching permutations at k≥4 by the endpoint-gap coefficient order and identify whether nesting remains optimal. No all-radius or exact integer-spectrum conjecture is settled.
