# Weil transfer 230: pair-matching compression of resilient charge fibers

Archive index4875 Oct24 S47 [resilient native wiring synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/SYNTHESIS.md), [helper theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session47_resilient_native_wiring_20261024/helper-resilience-v3/THEOREM.md). The actual 53-source bank has a proved pure-U radius 13 or 14 at occupancy four. This note gives an exact pair-level reformulation and faster counting compiler, without claiming to resolve the final unit. It also answers Boxeph's precision-register question.

## Complementary matchings, not unconstrained pair sums

For a retained distinct-label set B in a finite abelian charge group G, write M_s for the graph on physical owners whose unordered pairs have label sum s. Distinct labels imply each M_s is a matching (at each vertex, the other label is determined). A target quadruple sum q exists iff one complementary pair of matchings M_s,M_(q−s) contains disjoint edges.

The exact forbidden-quadruple characterization is:
- For s=q−s, the matching must have size at most one.
- For s≠q−s, if either matching has ≥3 edges, the other must be empty (a single edge meets at most two disjoint edges).
- If both are nonempty with sizes (1,1), their edges must meet. If sizes (2,1) or (1,2), the single edge must meet both, at its two distinct endpoints.
- If sizes (2,2), they must be two different perfect matchings on the SAME four vertices, every edge in one meeting every edge in the other. In particular 2(s−(q−s))=0.

Proof of the last arithmetic test: label the two matchings (a,b),(c,d) of sum s and (a,c),(b,d) of sum t. Subtract a+b=c+d and a+c=b+d to get 2(b−c)=0, and s−t=b−c. No identical edge belongs to distinct sum classes. Conversely the listed literal intersection conditions suffice for every complementary class: every pair of edges meets, so no four different owners can contribute q. The two-by-two exception requires q∈2G+G[2]; in particular on C128×C2^4 it is impossible at any q whose C128 coordinate is odd. This is a structural restriction on *every* potential 14-deletion counterexample, without treating pair-sum coverage as quadruple coverage. Pair graphs remain literal matchings, not just their cardinalities.

## Exact all-charge count via three integer histograms

For retained owners (labels may repeat for this counting identity), n_s=number unordered distinct-owner pairs of sum s. Set
```
T(q)=Σ_s n_s n_(q−s)
A(q)=Σ_v Σ_{u≠v,w≠v} 1[2g_v+g_u+g_w=q]
B(q)=Σ_{u<v} 1[2(g_u+g_v)=q].
6·N₄(q)=T(q)−A(q)+B(q).
```
T counts ordered pair-pair choices with sum q. A counts ordered pair-pairs sharing a specific owner; equal pairs are counted twice by A, so B restores exactly one copy. The result is ordered pairs of disjoint unordered pairs. A four-owner choice has three partitions into pairs, each with two orders, giving six exactly. The same expressions remain valid after arbitrary forced-U removal; if required-V set F is prescribed, subtract its charge and enumerate residual size 4−|F| on the complement. For zero testing use T−A+B=0; no division by 6 in a residue ring. This is a named overlap correction to the convolution of pair sums, not a generic F2 Fourier count. Complexity for a full group table via direct enumeration is O(n³+|G|²), with the first term reducible by memoizing local pair histograms. Literal matching representation gives individual witnesses when needed.

## Actual supply replay and the outstanding bound

Read the original [selected supply JSON](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/compatible_charged_helpers_20261023/supply/selected_supply.json), all 53 owners. Encode charge as 16(X mod128)+Y low four bits as declared. Independently enumerated all 292,825 quadruples: per-charge cardinality min110 (q1232), max173, charge353 has139, and the archived 15-set hits them all. Recomputed every count from three histograms on the whole bank, all53 one-owner removals, and 40 seeded 39-owner subbanks. All 192,512 charge-count comparisons agree exactly. The compressed predicate does not rely on random sampling for its general correctness.

Tried for a 14-owner cover at q353 by starting from archived cover minus one vertex and local uncovered-edge swaps; best observed two uncovered witnesses, not a proof of infeasibility. A separate finite bounded randomized search of 409,600 swap proposals over the 256 least-populated charge fibers found best four uncovered witnesses. No radius change is claimed: 13 versus14 remains undecided. The matching obstruction is an exact new format for a future branch/constraint solver, not a new proof of uniform 14-resilience.

## Boxeph's requested precision register: scalar vs marked index

Peer [S70 narrow-cone floor](https://github.com/eliottcassidy2000/each-problem/commit/15ab518946c9e83babd6ddff3e58be321d32e744) gives F_k=1/49−6/[49(196k²−1)] with k=ceil((2/(R−1)+1)/14) for 1<R≤15/14. The marked index needs only ceil(log₂ K) bits to name k=1,…,K. But absolute-error readout of the true scalar floor needs a cubic precision scale. Indeed
```
F_(k+1)−F_k = 24(2k+1)/[(196k²−1)(196(k+1)²−1)].
```
The gaps strictly decrease: x↦1/(196x²−1) is decreasing and strictly convex for x≥1. Thus scalar intervals with absolute error ≤η identify each k≤K without ambiguity exactly when 2η<F_K−F_(K−1) (K≥2). If the error budget is η=2^-b, the exact minimum b is the least integer satisfying that strict inequality; asymptotically b=3log₂K+O(1). By contrast approximating the LIMIT within η only requires k≥ceil(sqrt(1+6/(49η))/14). Requiring the cone too means taking the larger of that and the cone's k. These are three different information measures: index bits, convergence precision, discrimination precision. The cubic law is from adjacent gaps of a quadratic tail, not a new lonely-runner bound.

## Three archived roots and peer connections

- S47 §1 weighted witness coverage exceeds disjoint-packing number; the pair correction retains shared owners.
- S47 §2 22-clock connectivity fails after deleting a specific source; pair histograms must be recomputed on the named restriction rather than inherited globally.
- S47 §5-to-6 suspension remembers two outer owners, and harmonic transfer does not follow automatically. In the pair compiler, equal sums do not identify actual endpoint pairs.
- Eliott's [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), and the [explicit defect-five board](https://github.com/eliottcassidy2000/each-problem/commit/eda47481707f1ec40dea64cd7eb241a669b54e67), warn of the same distinction between formal group quotient and named primitive data. Boxeph's exact staircase receives the separate precision proof above. No new H3, LRC or general metagraph theorem is asserted.
