# Converse-folded order-five metagraph: planarization lifts only with the right named orbit

Follow-up to the [S201 exact planarization census](https://github.com/eliottcassidy2000/each-problem/commit/8a24251b0e689c2e2dbd2f9ba88193e641304032) and Gauss's named anti-pair orbit question. Labels are minimum masks in lexicographic unordered-pair bit order. The converse involution of the twelve native classes fixes 0,5,8,10,12,40,41,76 and exchanges 2↔11,4↔9 (eight fixed classes and two pairs). This is directly checked by complementing all ten bits then minimizing over the120 vertex permutations.

The 13 planarizing two-deletion cards of the native graph include exactly five invariant under converse:
{4,9}, {8,10}, {8,12}, {10,40}, {8,41}.
The remaining eight cards form four converse pairs. In particular deleting the entire nontrivial converse orbit {4,9} planarizes the native graph; deleting the other orbit {2,11} does not. This answers the marked orbit question exactly at order5.

The simple converse-folded graph (discard loops and collapse parallel edges) has ten vertices R=[0,2,4,5,8,10,12,40,41,76], where 2 and4 stand for their two-class orbits. Its 21 edges are
[[0,2],[0,4],[0,8],[0,5],[2,4],[2,10],[4,5],[4,12],[4,41],[4,10],[4,8],[5,40],[8,10],[8,12],[8,40],[10,41],[10,12],[12,41],[12,76],[40,41],[41,76]].

It is nonplanar: K5 branch sets {0},{4},{8},{2,10},{5,40,41}. But its exact vertex planarization number is **one**, with exactly five planarizing choices: 4,8,10,40,41. For the other five removals explicit K5 minors are:
- remove0,2,or5: {4},{8},{10},{12},{40,41};
- remove12 or76: {0},{4},{8},{2,10},{5,40,41}.
For the five planar cases, exhaustive connected branch-set enumeration (the exact Wagner minor algorithm in the preceding proof, with R and E above) finds neither K5 nor K3,3. This is a complete ten-vertex singleton deletion deck.

Hence four of the five folded planarizing singletons do **not** lift to planarizing singleton deletions of the native graph. The fifth corresponds to exactly the named two-vertex orbit {4,9}, which does lift. In other words planarization is not preserved by forgetting the anti-pair information; there is a specific orbit deletion that works, not a general quotient-topology equivalence. No conclusion at larger orders or about strict-blue subgraphs is asserted.
