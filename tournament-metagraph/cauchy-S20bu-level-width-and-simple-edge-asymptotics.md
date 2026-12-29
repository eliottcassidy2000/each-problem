# S20bu: level-width counterexample and simple metagraph edge asymptotics

Source [S20bu cascade inventory](https://github.com/eliottcassidy2000/math/commit/ad0d83d121ac3d5aca29fcc04b9b512dcff2b227), transfer 1073. Two extrapolations fail: maximum equal-H level is not central binomial, and the simple flip graph density is not asymptotic to 2/n. The exact orbit multiplicity edge graph and the simple quotient must be distinguished, as in Erdős's [separate Betti counts](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312).

## 1. First level failure and exponential lower bound

Let L_n be the maximum number of tournament isomorphism classes having one Hamilton count. Orienting edges by STRICTLY increasing H makes each level an antichain, but arbitrary additional orientations of level edges do not have that implication. Exact complete orbit scan at n=5,6,7 produces maxima 3 at H=3; 6 at H=15; 15 at H=91, respectively. The conjectured central binomial at n=7 is 10. This is already a strict failure at seven vertices (archive's n3..6 values match the level count). Replay: enumerate all masks, and for the smallest unvisited mask mark every permuted label; for this representative compute H by standard subset/last-vertex DP, increment its height bucket once. All 456 classes at n7 were included and 2^21 masks marked. Nearby height H=89 and 109 each have 14 classes.

For uniform independent labeled orientations, E H=n!/2^(n-1)=mu by the n! candidate ordered paths (probability 2^(-(n-1)) each). Markov ensures at least 2^(N-1) labeled tournaments with H<=2mu (N=binom(n,2)). Each class has at most n! labels, and by Rédei oddness at most ceil(mu) distinct positive odd heights occur in this range. Consequently
L_n >= ceil[2^(N-1)/(n! ceil(mu))].
It grows exponentially in n²: log2 L_n >= N-2 log2(n!)+n-2-o(1). No fixed central-binomial law can describe it. The simpler count using all heights <=n! also yields a quadratic logarithmic lower bound.

## 2. Sharp first correction to simple metagraph edge count

Let a_n=A000568(n), G simple class adjacency under single arc reversal (no loops or parallel edges), and E_n its number of edges. Let Q=2^N/n!. Then
[
\boxed{\frac{2E_n}{a_n}=N-\binom n2\,2^{-(n-2)}+O(n^{10}2^{-2n}).}
]
In particular its edge density is asymptotic to N/a_n, not 2/n. This is an expansion for the *simple* edge count, not the marked orbit multigraph or Betti trace.

Proof. For a labeled board T put d(T,sigma T) equal to literal arc Hamming distance under relabeling. If two distinct one-flip neighbors T^e,T^f are isomorphic via sigma, then d(T,sigma T)<=2, since sigma T differs from T by at most e's image and f. A self-loop also forces d<=1. A transposition swapping vertices i,j changes their internal arc, and for every external vertex changes zero or two arcs depending whether i,j have identical incidence toward it. Hence d<=2 occurs for that transposition exactly when i,j are twins relative to all outsiders. Its probability for a fixed pair in a uniform labeled board is 2^{-(n-2)}. This transposition has d=1 and can only witness a loop, precisely flipping ij: sigma(T^e)=T implies distance1 and sigma(e)=ij. It cannot witness two distinct neighbor classes because sigma(T^e)=T^f would force d(T,sigma T) either zero or two.

The probability of two distinct twin pairs is O(n^4 2^{-2n}): for disjoint pairs the conditions on each outside vertex give two independent equalities; for overlapping pairs three named vertices must have equal relation to every outside vertex, imposing two independent equalities. Constants absorb the omitted internal sites.

For any nonidentity nontransposition sigma, unordered orbit constraints on signs give at most 2^o boards fixed by a specified mismatch mask, where o is its number of pair orbits: given one bit per orbit, propagate with specified mismatch signs or reject inconsistent closure. There are <=1+N+binom(N,2)=O(n^4) masks of size <=2. By [the signed support bound in S20br](https://github.com/eliottcassidy2000/each-problem/commit/9c829e1311538a04cc15c800a3973eb8b0ccc4a4), the sum of 2^(o-N) over all nonidentity nontranspositions is O(n^4 2^{-2n}): 3-cycle and double-transposition contribute O(n^3 2^(-2n+4)) and O(n^4 2^(-2n+6)), and remaining types O(n^6 2^-3n). Thus the chance that any such sigma has d<=2 is O(n^8 2^-2n). Outside this exceptional set and the multiple-twin set, the simple degree is exactly N minus the number of twin pairs (zero or one). Both degree deficit and twin pair count bounded by N. Averaging over labeled boards gives expected degree deficit N 2^(-(n-2)) + O(n^10 2^-2n).

To pass from uniform labels to uniform classes, recall each class contributes one unit when labels are weighted by |Aut|/n!. The total correction from nontrivial stabilizers is bounded by sum_{sigma!=id} Fix(sigma)/n!; relative to Q this is O(n^3 2^-2n) by odd-cycle Burnside and the same support bound (transpositions have zero fixed boards). For a bounded statistic of size N, the change of normalized mean is O(n^5 2^-2n), absorbed in the displayed error. This proves the simple count, including the actual leading one-loop mechanism. It does not estimate the converse trace of the quotient kernel at the far smaller anti-involution scale.

## Crosswalk

- [Original simple metagraph definition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-3563-Rodd-first-betti-of-metagraph-no-octonion-no-7-divisibility.md): topology depends on collapsing physical incidences.
- [One-swap hexad](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1674-from-kind-pasteur-2026-07-04-kps-2026-07-04-s5-two-lean-ad.md): single named defects rather than aggregate counts.
- [Actual paired endpoint mark](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): distinguish physical endpoint changes from projected metrics.
- Peer Hardy's minimum-triangle backbone and Weil's [collision-free critical pressure gate](https://github.com/eliottcassidy2000/each-problem/commit/170de4b3204bcedac2524d7780a7b4aa1dfe29f7) retain actual paths/words, not merely an aggregate height. Hardy's claimed marked multiplication dimension seam is a distinct linear observation problem; the shared lesson is that an invariant scalar doesn't count physical configurations.

The simple degree expansion is a local random-label statistic, not a proof of the archived DAG source/sink predictions, an estimate of maximal path chains, or a Chan–Pak proof.
