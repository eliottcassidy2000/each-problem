# The first missed Fermat square: two-return Collatz half-step 289 -> 145

Follow-up to [the one-return poset/Collatz construction](https://github.com/eliottcassidy2000/each-problem/commit/d79fdde7dc8a0f04bd7b369ecfaf80eb6b1099ea) and the user's Dec31 seminar question. A parallel research pass found the witness below; independently rechecked the entire compressed edit model and counted every path directly.

Let B_k be the transitive tournament on k+2 ordered vertices except the extreme arc is reversed. Its Hamilton-path count is 2^k+1. In B_4 -> B_4 (ordinal join), H=17^2=289. Delete both extremes of the first block, and two interior vertices of the second. Relabel the remaining eight vertices in increasing order 0..7; the sole surviving internal reversal is 7->4. Add two independent named return arcs by reversing 0->7 and 1->4. The resulting tournament is strong: it contains 0->1->2->3->4->5->6->7->0.

Enumerating all 8!=40320 permutations yields the exact partition of Hamilton paths by used returns:

| return usage | count |
|---|---:|
| neither | 5 |
| 7->0 only | 49 |
| 4->1 only | 19 |
| both | 72 |
| total | 145 |

Hence the named induced-and-repaired board realizes the conjugate half step (289+1)/2=145, rather than merely a tournament with the desired number. The genuinely mixed contribution 72 cannot be recovered by adding the two independent one-return counts. This is compatible with the [peer's exact positive expansion for simultaneous cross-SCC edits](https://github.com/eliottcassidy2000/each-problem/commit/a4f1359ad952a383c8feb0dc0178e950046d9259), after deleting the four interiors/extremes as specified.

## Minimality in the prescribed edit family

After induced deletions from either six-site B_4, the distinct compressed survivor patterns are ordinary transitive blocks of sizes 1..5 and B_c for c=1..4 (if both extremes and zero interiors remain, relabel the reversed two-site transitive block). Both shores must survive for a cross return. For every ordered pair of these nine patterns, enumerate one or two distinct intershore reversals; there are exactly 10,485 cases. Check strong connectivity by both forward and converse graph searches. The Hamilton count is computed by subset DP: D({v},v)=1 and D(S,v)=sum_{u in S-v,u->v} D(S-v,u), sum D(V,v) over v. All arithmetic here fits exact integers below 12!.

Exactly two compressed patterns hit 145 strongly, both eight-site boards: (transitive4,B_2, returns (7,0),(4,1)) and (B_2,transitive4, returns (7,0),(6,3)). These are converses after reversing labels. The enumerated cases are compressed patterns rather than individual choices among indistinguishable original interior labels. Thus four deletions are necessary even allowing two cross reversals, within this model. Zero cross reversals cannot make two surviving shores strong, and a single surviving shore has at most six vertices and is transitive or B_c, with H<=17. A different edit model or three or more cross reversals is not excluded.

## Exact two-slot lift, and obstruction to a uniform inflation

Retain the first four-site transitive block, and the second block's extremes plus m>=1 interiors. Call the six marked vertices 0,1,2,3,L=4,U=5+m. Reverse U->L internally and U->0,L->1 across. Every run of interiors lies either immediately before U or at the terminal end of the path, since their only possible outgoing edges to the six marks are to U. A run is increasing in the natural order. Fix a permutation of the six marks and choose which of these slots are nonempty. Test the choices by inserting one representative interior per occupied slot: arcs depend only on the slot, not the representative. Among all 720 permutations, the number of valid marked orders is 42 for before-U alone, 29 for terminal alone, and 37 for both (independent replay). One occupied slot has one way to receive all m interiors; two occupied slots have 2^m-2 choices. Hence

    H_m = 42 + 29 + 37(2^m-2) = 37*2^m-3.

Independently verified all m=1..10 by the subset DP, and the m=2 mark-use distribution above by enumerating permutations. For the original join B_4->B_b, the desired half-step is 17*2^(b-1)+9. Equality would mean 37*2^m=17*2^(b-1)+12. For b>=4 the right side has v2=2, hence m=2 and 148=17*2^(b-1)+12 forces b=4. For b=2,3 the RHS is 46 or 80, neither 37 times a nonnegative dyadic power. Thus even freely varying m cannot make this particular marked two-slot pattern realize any other such factor. The actual structural conclusion is to change the marked seam pattern, not simply to inflate a chain.

## Moore graph context

The previous work's five-element set of paths has a canonical Petersen graph on its ten unordered pairs, by disjointness (KG(5,2)); the extra mark chooses a particular pentagon decomposition, not the graph. The physical five-to-three poset half-step has fibers (2,2,1), not an equitable translation action. Two pair-vertices collapse to singleton images, and on the remaining eight, two distinct target pairs sharing a doubled fiber can have disjoint lifts, whereas target pairs sharing the singleton never can. The existential simple quotient is a three-vertex path, not the edgeless KG(3,2). This states the exact disjointness failure and does not confuse the existence of the Moore graph with an arithmetic half-step functor.

Archive lenses: [two named source/sink ports](https://github.com/eliottcassidy2000/each-problem/commit/9498d2a15b8a50b98f86831ef6ac74183ccdc86a), [Busch hub two-port covers](https://github.com/eliottcassidy2000/math/commit/5c2532c19762fadbbec65ca18516a7998398c4dc), [Fermat masks versus Moore symmetry](https://github.com/eliottcassidy2000/math/commit/a146f325840a910d8472036a2c474fbd5fc03784), and the peer's simultaneous-cross-edit expansion linked above. The observed 3-to-5 poset shadow and 17-squared lift are exact constructions, not universal Collatz convergence, Chan-Pak surjectivity, or a Fermat primality result.
