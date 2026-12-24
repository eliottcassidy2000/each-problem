# Exact port classification for the cyclic double-deleted matching

Follow-up to [same-shore and edge-cover obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1934debd7202a5755e0ea5c61030593a39ad5671), [Boxeph's deleted C6 result](https://github.com/eliottcassidy2000/each-problem/commit/ec437196ce1447a097d6cc588915893c9fc51ee8), and [Hardy's threshold LP](https://github.com/eliottcassidy2000/math/commit/06e2ecc0ad4debccf7cebd76a0aa93684d3cdc12).

Let B=K_(m,m) minus a single cyclic pair of matchings, deleted edges a_i b_i and a_i b_(i+1), m>=10. The exact port metric classification is:
- 0,1,2 arbitrary ports work, by the two-distance embedding.
- Three ports work iff the profile is 2+1 AND the singleton has BOTH opposite ports as deleted neighbors.
- No 4 or more ports work.

The earlier same-shore obstruction excludes all triples on one shore already at m>=8. The mixed edge-cover condition excludes any 2+1 with no deleted incident pair. It remains to rule out exactly one deleted incident pair.

## Mixed exactly-one obstruction

Let left ports p,q and right port z have pz deleted, qz present. Denote the other deleted neighbor of z by x' (distinct from p,q), the other deleted neighbor of p by y'. Both exist and are unique. Choose right root y adjacent to p,q,x' (at most six exclusions). Use cut coordinates oriented away from y as weighted sets. The sets P,Q have mass1 and are disjoint since their exact distance is2. Every right site has distance at most2 from y, because B has a common neighbor for every same-shore pair.

The set Z has mass 2 from its distance3 to P, and distance1 to Q forces Z=Q union R with R of mass1 disjoint from P,Q. The set X' has mass1: its edge to y gives <=1 and distance2 to P forces >=1. Also X' disjoint P,Q, and exact distance3 to the marked z forces X' disjoint R.

Case 1: y' is adjacent to q. As y' is nonadjacent to p, its set is Q union R' for a mass1 R' disjoint from P,Q, by the same distance argument. Choose ordinary left x adjacent to y,z,y' and distinct p,q,x' (at most 6+3 exclusions). Its mass1 set disjoint P,Q must be contained in R and R' by those edges, so R'=R up to null sets. But x' is adjacent to y' in B: a missing x'y' would make the single deleted cycle a C4, impossible. Thus X' must lie in R', contradicting X' disjoint R.

Case 2: y' is nonadjacent to q. Then q is the other deleted neighbor of y'. Let y'' be the other deleted neighbor of q. The deleted cycle has length 2m>=20, so y'' is adjacent to p and x' in B (otherwise the cycle would close at C4 or C6). Now Y''=P union R'' for mass1 R'' disjoint P,Q. Choose ordinary x adjacent to y,z,y'' and distinct p,q,x', again guaranteed for m>=10. Its set is simultaneously R and R'', so the edge x'y'' demands X'=R'', contradiction.

This eliminates all exactly-one mixed triples in the large cyclic double-matching case.

## Construction for two deleted incident pairs

Let z be the marked right site, with both p,q its deleted neighbors. Let y',y'' be the respective other deleted neighbors of p,q; they are distinct in the single long cycle. Assign the following four-bit sets:
p={1}, q={2}; every other left site={3};
z={3,4}; y'={2,3}; y''={1,3}; every other right site=empty.
Check: every actual crossing edge has Hamming distance1. Both marked left sites are at distance2 from all other left sites, and at distance3 precisely from their two deleted right neighbors. The marked right z is at distance2 from every other right (including y',y''), at distance3 from p,q, and distance1 from all other left vertices. This is a literal cut construction. Hence the admitted triples work.

Finally a candidate four-port set must be 2+2, but by applying the three-port criterion to each right port, BOTH right ports must be missing neighbors of BOTH left ports. This is a deleted C4, impossible in the single long cycle. Larger port sets include an excluded set.

This closes the cyclic two-matching classification for m>=10; arbitrary disconnected deleted complement needs additional small-cycle patterns (Boxeph's six C6 ports are one such pattern). The previous Erdős 23 gluing proof applies to these exact admitted blocks because same-shore pairs have common neighbors. The unrestricted Erdős 23 problem remains open.

Connections: [crown four-bit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e4a2ed0c503a15aa9b039f87a693806a122bdcfe) prices actual missing edges, [sixfold named fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/sixfold-quotient-fibres/README.md) distinguishes the closed six-name exceptional structure, and [marked port completion](https://github.com/eliottcassidy2000/each-problem/commit/1d80b14b67cbcaba952fd8c3fbe01fc1381598b3) retains the literal local paths. The argument uses the missing-cycle lengths C4 and C6 as exact local closing conditions, not their numerical coincidence with another problem.
