# Simple tournament metagraph: first exponentially small correction

Follow-up to [the pinned loop theorem](https://github.com/eliottcassidy2000/each-problem/commit/55f4414c1e15e374762653fd9ec57886090e8cba) and [the physical conductance fence](https://github.com/eliottcassidy2000/each-problem/commit/fa3364b57c8fe3350d2c15649fdfb5e715205c2b). This concerns **simple**, unweighted quotient edges, with loops removed and parallel flips identified, not the weighted conductance.

## Theorem
Write M=binom(n,2). Let E_n and E'_n count the ordinary and converse-folded simple arc-flip metagraph edges. Then
```
E_n = M 2^M/(2 n!) [1 - 2^{-(n-2)} + O(n^5 2^{-3n/2})],
E'_n = M 2^M/(4 n!) [1 - 2^{-(n-2)} + O(n^5 2^{-3n/2})].
```
The negative leading correction is a literal twin transposition, not a weight based on Hamilton paths. A similar statement holds for mean pinned simple chord-neighbor count: divide by d=binom(n−1,2), and replace 2^{-(n-2)} by ((n−3)/(n−1))2^{-(n-2)}.

## Proof
For a fair labeled tournament, fix an edit set F of size at most two and require σT=T^F. A permutation moving k vertices moves at least k(n−1−k/2) unordered edge coordinates. Rank of the affine conditions on each moved-coordinate orbit of length L is at least L−1. The union bound over k≥3 is therefore
q_n = sum_{k=3}^n n^k 2^{-k(n−1−k/2)/2} = O(n³ 2^{-3n/2}).
The same conclusion holds in the spine-pinned model with an extra factor 2^{2k} inside the sum; see the pinned theorem. The estimate is uniform in the fixed marks.

For a transposition σ=(u v), its mutual coordinate uv is fixed but sign-reversed. Every other nontrivial coordinate orbit is a pair {uw,vw}. A prescribed edit set must contain uv and have even intersection with every such pair. Thus:
* F empty: impossible;
* F={e}: possible only e=uv and u,v twins outside the pair, probability 2^{-(n−2)} (pinned case as above);
* |F|=2: impossible.
Hence a random labeled board has expected number of self-loop arc flips M(2^{-(n−2)}+O(q_n)).

Now let e,f be distinct arcs. If σT^e=T^f, then σT=T^{ {σe} Δ {f} }. If σe=f the edit set is empty, so σ is an automorphism. Otherwise it has size two. The identity cannot identify two distinct flips, a transposition cannot realize either case, and a permutation of larger support incurs the same uniform constraint bound, even though the edit set depends on σ. Consequently the probability of an identified neighbor pair is O(q_n) for each e,f. For any collection of outgoing marks, the number lost from repeated targets is at most the number of colliding pairs. If D(T) is the ordinary simple degree,
E[D(T)]/M = 1−2^{-(n−2)}+O(M q_n).
This also proves the pinned mean-degree statement by counting only chord flips.

Passing from labeled to class-uniform counting must account for automorphisms, not replace every order by 1. Let g(T)=|Aut T|. Summing nonidentity fixed-permutation probabilities gives E[g(T)−1]≤q_n (no transposition is an automorphism). The exact orbit formula is
2E_n = (2^M/n!) E[g(T)D(T)].
Since D(T)≤M, the automorphism correction in the normalized expected degree is O(q_n). Substitution proves the first formula.

In the converse-folded action use pairs (σ,R), where R reverses every arc. A pair of fixed vertices for σ requires one edited edge, so if |F|≤2 there are at most two fixed vertices. Apart from at most n/2 transposition pairs, all edge coordinates move. As in the pinned theorem the probability of any such signed affine match, summed over all σ, is 2^{-Ω(n²)}. The same holds when F={σe} Δ {f}, so the extra folded loops, collisions and stabilizer expectation are negligible. The group order is now 2n!, and the orbit formula supplies the second result.

## Explicit distinction
This gives a relative asymptotic expansion for the number of simple edges, not a bound on the minimum weighted cut; exceptional boards can have tiny degree. It does not prove the conductance h=Θ(log M/M) nor any Hamilton spectrum assertion. The previous physical edge-orbit theorem counts marked edges with multiplicity; the above deals with the missing simple-edge collision question by proving that the first possible collision requires support at least 3.

Connections: [marked edge Burnside](https://github.com/eliottcassidy2000/each-problem/commit/66f3c2cd3fd1877aeb072ca902e30e24d284f066), [converse-folded marked stabilizers](https://github.com/eliottcassidy2000/each-problem/commit/224df62386d60f169c3378aa2a3ede2d8fb219d8), [S233 fiber algebra](https://github.com/eliottcassidy2000/math/commit/a48978aa849bc0a0eb5a96f13d2fbd403712b11c). The leading twin loss is independent of the total Hamilton tiling mass.
