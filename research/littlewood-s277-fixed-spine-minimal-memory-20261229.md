# S277: fixed-spine tile automaton has the full cube as its minimal memory

Archive: [S277 perfect factorization](https://github.com/eliottcassidy2000/math/commit/333954ed0522730a2735dbbdc5d80407e1fd3ba5). The archived range factorization is compatible with an unrestricted relabeling/physical-pair observer: the full symmetric group sends any given unordered pair to any other. Range r has n−r such pairs, so summing an invariant endpoint-class statistic over the pairs of that range gives (n−r) times its single-pair weight. This argument does not apply after conditioning a named Hamilton spine.

## Exact minimal memory theorem

Fix the labeled directed Hamilton path 0→1→…→n−1. Let b=binom(n−1,2) be its number of unpinned arcs, and encode every board as x∈F₂^b relative to the transitive orientation, with letter j acting by x↦x+e_j. If the output is the isomorphism class of the current tournament, the minimal exact deterministic state machine for arbitrary named-letter words has precisely 2^b states. The same is true when the output is only the bit “transitive?”

Proof. The full bit cube implements the machine. The only chart word representing a transitive tournament is 0: a transitive tournament has a unique total order of vertices, and its named Hamilton path forces that order to be the spine order. For any distinct x,y, apply the word consisting of the coordinates in supp(x). It takes x to 0 and y to x+y≠0. Thus the two initial states have different output under a single common continuation, even with only the transitive bit. No exact deterministic machine reproducing all continuations can identify these two states. This is the Myhill–Nerode argument with an explicit separating suffix, and also proves the result for a class-observer merged by converse (the transitive class remains a singleton among chart words). It entails b bits of worst-case exact state memory, not an entropy statement about a stochastic stationary distribution.

## A spurious two-step projected word at order four

Write bits A=02, B=03, C=13, so mask weights are 1,2,4 and mask zero has all forward arcs. The exact chart quotient has four isomorphism classes:
- transitive: {0};
- directed triangle plus sink: {1};
- directed triangle plus source: {4};
- strong: {2,3,5,6,7}.

Direct inspection of the six edges gives these classifications (the strong class is the unique strong tournament type on four vertices). B takes strong word 2 to 0, but strong word 7 to strong word 5. Hence the class observation does not determine even the result of one letter. Nor is the existential letter-labeled quotient a faithful path language: it allows the class trace transitive --B→ strong --A→ triangle plus source, because 0+B=2 and 5+A=4. But the actual fixed-spine evolution 0+B+A=3 is strong, not triangle plus source. This is a concrete two-step witness to the cost of forgetting the hidden word between moves. It does not contradict the archived statement about the re-label-at-each-step NFA or full physical pair weights; it shows why that statement cannot be used in a persistent spine.

## Exact transitive-query tariff

Suppose the unknown fixed-spine word x persists through arbitrary cumulative named flips, and a physical query reports only whether the resulting board is transitive. Asking after displacement c tests exactly x=c. Every negative answer eliminates at most one candidate; on the all-negative branch identifying x needs at least 2^b−1 queries. Testing every candidate except one attains the bound. If individual flip operations also cost one, and the initial board may be queried before any flip, traverse a Gray path starting at 0 and query every vertex except the last. This requires exactly 2^b−2 flips in the worst case (b≥1). No strategy using fewer flips can visit 2^b−1 distinct query points starting from the initial point; if fewer points are tested, at least two possible words have the same all-negative replies. A length-b direct free-bit read is therefore an exponentially stronger observation than this single class bit, even though both can eventually identify the same hidden word.

Three prior lenses: [fixed-spine converse reflection](https://github.com/eliottcassidy2000/each-problem/commit/a4c1cf0a0bebbefe938373690dd2992c24c4fe3e), [short-tile rare-event observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/a2429696709e922535615b243cb3dfedb11ea8e3), and [factorization of named permutation displacements](https://github.com/eliottcassidy2000/math/commit/b4eb3b6a1f7624dcb180a370ff184b624ecc52c8). The recent peer two-apex separation and exact contextual query costs motivate distinguishing persistent state recovery from a re-randomized class read.

Finite replay: enumerate all eight masks of order four and all 24 vertex relabelings. With lexicographically minimal six-bit edge word (ascending pairs, bit 1 for arrow from earlier label to later), keys by mask are (0,5,4,4,2,4,4,4). The transition table of keys under A,B,C:
0:(5,4,2),1:(0,4,4),2:(4,0,4),3:(4,5,4),4:(4,4,0),5:(2,4,5),6:(4,2,4),7:(4,4,4). This is 192 canonicalization checks plus the explicit transitions; the minimal-state theorem is all n by proof.

Scope: deterministic named tile inputs on a fixed Hamilton spine, not a lower bound for every randomized strategy or for an unrestricted isomorphism-class metagraph. No Chan–Pak conjecture is settled.
