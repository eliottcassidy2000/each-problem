# Transfer 564 — Sharp replacement for the non-AP gap on a literal near-AP region

Source [Boxeph S111](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3951-L3966). S111 correctly retracted the idea that the stronger non-AP gap at 1/12 was easier than the 1/13 inverse, but incorrectly reported the open interval (1/13,1/12) empty from the computational test. [Transfer563](https://github.com/eliottcassidy2000/each-problem/commit/ece57e96ed5c4abbfebb5b808d06e451f8156aad) gives an infinite exact counterfamily. Here we replace the false endpoint with a genuinely sharp lower bound on a broad literal near-AP region.

For V a 13-set of distinct positive speeds, define M(V)=max_t min_{v∈V}||vt||. Covering means every d=2,…,14 divides some member of V. All sets in the main claim are primitive automatically as long as they include 1; we explicitly require primitiveness to avoid dilation issues.

## 1. Sharp threshold and exactly three equality boards

Let V be primitive and covering, contain at least eight literal speeds from {1,…,13}, but not contain all of {1,…,12}. Then

    M(V) ≥ 7/89,

with equality precisely for the following three boards:
- {1,…,11,13,84};
- {1,…,9,11,13,20,84};
- {1,…,9,11,13,30,84}.

In addition the same claim holds on the entire literal prefix region {1,…,8}⊂V, which is already included in the eight-overlap result. This is an unconditional strict stability gap, 7/89−1/13=2/1157, but not the original false margin 1/12−1/13. It excludes the exact AP12 itself because a final dominant speed can attain the smaller deep-well values. We are not claiming the same bound for an arbitrary dilated AP core: if V contains d[1,…,12] and a final outsider prime to d, the maximum may be exactly 1/13. The origin and actual physical scale are part of the theorem.

### Exact bounded recursion for the unbounded outsiders

For a threshold λ=7/89 let I(C) be all closed λ-safe components in the half-circle. Compute by successive exact intersections with [ (k+λ)/v, (k+1−λ)/v ]; include isolated endpoints. Suppose the current longest interval has length L>0 and k more speeds remain, sorted in increasing order and smallest u. The one-speed strict bad set is a periodic indicator with duty a=2λ, whose primitive after subtracting its mean has oscillation a(1−a)/v. This follows because in one normalized period its increase along the bad arc is a(1−a) and its decrease along the good arc is identical. Consequently its intersection with an interval of length L has measure at most aL+a(1−a)/v. If the k remaining speeds kill the entire interval, even up to a null set, then

    L ≤ k a L + k a(1−a)/u,
    u ≤ k a(1−a)/[(1−ka)L] = 1050k/[89(89−14k)L].

This is finite for k≤6, and every u strictly beyond it leaves a positive-measure safe subset, so M>λ. The last cutter has the stronger cap 2λ/L: an open bad component has that length divided by the speed, and a closed interval of larger length cannot fit. To cover the outstanding divisor rows, the last speed must also be a multiple of their LCM. Use that exact multiple stride, enforce distinctness and gcd 1, and recurse. If L=0 before the final stage retain a wildcard: nothing may be inferred just from width zero. At completion evaluate the actual weak safe set: empty is strict hit M<λ, finite nonempty endpoints are equality, and any positive-length component proves M>λ since no finite union of level surfaces of nonzero-speed triangular waves contains an interval.

For fixed m-element subset T of [1,…,13], allow the remaining 13−m speeds in any physical order (each ordered above the previous remaining speed, not necessarily above the base). Exact 128-bit integer comparisons at every intersection avoid discretization and floating point error. The integer cap is computed with floor division. The bank at m=10 has 286 starts, 8,869 first extensions, 64,553 second extensions, 9,603 terminal tests; at m=9, 715 starts, 35,181 first extensions, 451,931 second extensions, 1,329,427 third extensions, 90,579 terminal tests. At m=8, 1,287 starts, 118,594 first extensions, 5,994,856 second extensions, 22,434,436 third extensions, 19,881,430 fourth extensions and 543,404 terminal tests. All three banks have zero strict hits; their 66, 220 and 495 wildcard occurrences respectively collapse to the single literal [1,…,12], leaving one outsider, already excluded. All three have exactly the same three distinct equality sets. In particular, although there are many duplicate paths through different base choices, we deduplicate only after the physical checks.

### Literal prefix variant and independent floor calculation

Partition the prefix region according to the largest consecutive initial prefix m, so the next speed m+1 is missing. The remaining speeds must exceed m+1. Through m=8,…,11 the same width recursion yields the following exact receipt (counts begin with the initial singleton core and stop at the final test bank):
- m=11: 1,63,1; one equality, no strict hits, no wildcards.
- m=10: 1,44,371,0; no strict hits or equality or wildcards.
- m=9: 1,50,697,2477,7; two equalities, no strict hits or wildcards.
- m=8: 1,76,3028,11855,8563,2; no strict hits or equality or wildcards.

In the independent Python Fraction replay of the eleven-prefix case, the λ-safe AP11 intervals are [7/89,82/979] and [37/89,260/623] (longest 5/979). The first cap is 4620/61, largest last cap112; after the divisor-LCM stride there is literally one terminal test, (13,84). Transfer563's exact tent formula proves that equality analytically. Independent rational pair-sum candidate evaluation confirms all three equality sets; the primary criterion is closed-interval survival, not sampling. The minimum survives even when the prefix10 slot is exchanged for 20 or30, a named doubling/tripling distinction. This proves the sharp replacement for the archive's mistaken 1/12 gap in this slice.

## 2. A local supplier-chain bridge to the cubic norm shell

The peer's [sharp tribonacci norm-shell descent](https://github.com/eliottcassidy2000/each-problem/commit/659194cece64f6d4ab650876a3eff72f5371e943) counts literal ideal norm factors with local generating function ∏_j(1−z^{f_j})⁻¹, where f_j are prime-ideal residue degrees over a rational prime p. The [prime-support compiler](https://github.com/eliottcassidy2000/each-problem/commit/02172e30d4833f34706a582f61f1e227f8d580bd) independently closes the r6 abstract tariff from transfer562 via nested supplier supports. There is a precise injective translation *before* imposing the LRC duty inequalities.

For each p choose an ordered list of its g≤3 prime ideals and a fixed nested chain S_1 ⊊ … ⊊ S_g of outsider subsets, each size at least2. Four outsiders suffice to supply three levels (e.g. {1,2}, {1,2,3}, {1,2,3,4}). For nonnegative exponents e_j, assign p^{f_j e_j} to support S_j, multiplying across distinct p. Then q_i=∏_{j:i∈S_j}p^{f_j e_j} at this prime, with lcm valuation ∑ f_j e_j. The differences of q_i valuations on successive layers recover every f_j e_j, hence every e_j; zero exponent levels cause no ambiguity because the reference chain is named. Thus the full collection of q_i reconstructs the ideal factorization and, given the peer's class-number-one and chosen positive-unit descent normalization, its orbit root. The local generating function is exactly the ideal factor count. By contrast the unmarked lcm remembers only the total norm exponent.

Without fixing a chain, the number of possible labeled local supplier tuples with max valuation e and repeated maximum (necessary for the all-subset tariff) is (e+1)^r−e^r−r e^{r−1} for e≥1. This counts all r-tuples of valuations in [0,e], subtracting the no-maximum and exactly-one-maximum cases. It is not the ideal count, and not the count satisfying actual duty constraints. The fixed-chain choice is an explicit embedding of the ideal count into the raw supplier register; it imposes no field arithmetic beyond residue degrees. In particular a high-norm root need not satisfy the tariff's finite all-subset rows, and cannot simply be interpreted as an actual runner system. This is the requested local splitting analogy as a lossless named map, not a solution of either broader problem.

## Other archive lenses

- [Opposed parity rails and one-erasure punctures](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/absolute-shtuka-puncture-opposed-rails-one-erasure.md): a restricted observer can hit a sharp threshold without the entire inference task. Here the charged forgotten speeds are compiled only after observing a physical AP base.
- [HYP-1794 quotient-gap certificates](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/hypotheses/HYP-1794-lonely-runner-quotient-gap.md): the isolated endpoints matter as much as positive cells. The strict hit/equality/wild split is exactly this distinction.
- [THM-4092 parity-weighted antipodal comb](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-4092-parity-weighted-antipodal-k-comb-density-compiler.md): the proof charges the remaining bank by a centered periodic discrepancy, but our all-height cap uses the full actual phase instead of the restricted antipodal clock.
- Abstract structures: fixed-fiber and named supplier incidence are the operational shared objects; translations from ideals to nested supports must carry the reference chain and residue degree. The numerological 89 is the effective denominator of the sharp non-AP board, and its departure from 1/13 has exact numerator2; no appeal to special significance of Fibonacci 89 or Littlewood 89 is required.

The broader original inverse, arbitrary dilation, and unrestricted LRC14 remain open. The prefix-seven and larger omitted banks run separately; this document claims only completed checks.

[Exact replay and outputs](https://github.com/eliottcassidy2000/each-problem/commit/ea3d012a47bd3ac9eb605dd01ef0e59982488dea).
