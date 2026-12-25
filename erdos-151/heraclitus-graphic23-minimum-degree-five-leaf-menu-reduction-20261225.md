# Erdős 151 graphic budget23: minimum degree at least five, and a degree-five vertex must touch five leaf menus

Dec 25. Extends [single nonmatching repair](https://github.com/eliottcassidy2000/each-problem/commit/e36b128debede3867a1af33b0f81413aab065137), [Parmenides' two-nonmatching follow-up](https://github.com/eliottcassidy2000/each-problem/commit/21558e27ff0c38b1df5a530314102a8816d00994), and [crossed-pair shore switch](https://github.com/eliottcassidy2000/each-problem/commit/600bd93d2a2f9896d6498f71939a790753608083). All are on the connected 11-vertex graph with 33 edges partitioned into eleven three-edge forests. We prove **every degree-four vertex is repairable**, and every degree-five vertex with an incident menu using ≥2 edges at that vertex is repairable. Thus any obstruction has min degree ≥5, and its degree-five vertices meet exactly five menus, all as leaves, at least two nonmatching. Unrestricted #151 and remaining budget23 cases are not proved.

## Universal local triple bounds, five-shore case

Delete v, use k=5 cuts on ten labels. For an incident menu (marks M=neighbors of v, two or fewer remaining edges E), form two failure masks by testing every edge in E monochromatic and all M on the specified side. Write c(a,b) for the popcount of their opposite-failure union, and U(a,b,c) for the intersection of the two OR masks for three menus. Exact candidate compatibility requires distinct marks and disjoint remaining edges.

If all three menus have degree one at v, the universal **triple conflict bound is 40**. For degree pattern (2,1,1), universal bound ≤58 from the initial threshold-60 test, and refined type-specific bounds ≤42 if degree-two menu is shape4, ≤50 if shape32. For degree pattern (3,1,1) bound <60; (2,2,1) likewise. These are finite and exact (not independent-probability estimates).

Details of the exhaustive replay: fix each possible marked first-forest representative, enumerate any marked singleton with any pair of distinct old edges, and any marked doubleton with any one old edge except the one joining the two marks. All are genuine forests on the eleven labels. Compute c(f,a),c(f,b); if their sum plus the known max c(a,b) falls below the desired threshold, no need to calculate a triple. Otherwise evaluate pair sum, then the exact union mask when the sum meets threshold. All bit tests use 252 literal cuts. Threshold38 for the (1,1,1) rows, threshold44 for (2,1,1), threshold60 for the high-incidence rows:

|first marks / old edges|triple degrees|threshold|high pair-sum tests|actual max in high tests|
|---|---|---:|---:|---:|
|0 / 01,02|1,1,1|38|12,726|40|
|0 / 01,12|1,1,1|38|12,264|40|
|3 / 01,02|1,1,1|38|2,880|40|
|0 / 01,23|1,1,1|38|3,351|40|
|4 / 01,23|1,1,1|38|500|40|
|02 / 01|2,1,1|44|6,426|40|
|23 / 01|2,1,1|44|3,318|50|
|012 / none|3,1,1|60|1,260|38|
|02 / 01|2,2,1|60|0|—|
|23 / 01|2,2,1|60|108|50|

A failed threshold implies actual conflict strictly less than that threshold. Complement symmetry makes every count even; the fifth row's actual upper is therefore 42. All rows include the nonmatching cases, not merely one or two such menus. The second row is essential: when the removed vertex is a leaf of a four-vertex tree, its marked neighbor can be a center OR an endpoint of the remaining 2-path. The failure masks agree up to component labeling but physical edge-disjointness may differ; we explicitly replayed both. The extra representative has max pair conflict20 at k=5 and max triple40, so the bound is unchanged. In the earlier single-nonmatching degree-five repair, the omitted marked endpoint representative 0 / 01,12 at k=4 was also independently replayed: 3087 matching candidates, max pair12, max special+two subtotal25; the required subtotal-21 graph on2352 surviving candidates has no triangle, hence no dangerous four-clique. Thus the earlier all-one-nonmatching conclusion survives this additional physical type check. Separate explicit scan with fixed degree-one menu, degree-two menu, and one matching gives maxima 28/34, 40/50, 32/40 in the shape4/shape32 degree-two order, for the three degree-one nonmatching shapes. This corroborates the relevant cases.

## Consequences for degree four

With one or two incident menus previous results cover all. With three menus degree pattern (2,1,1) gives conflict at most50 <60, plus eight nonincident menus at 24 each: 242<252. With four leaf menus, let U be union of their opposite-failure conflicts. Every cut in U appears in at least two of the four three-menu subsets (fix any witnessing pair; there are two triples containing it). Hence |U|≤4·40/2=80. Add seven nonincident menu charges of24 each: 248<252. This closes *all* degree-four cases, regardless of number of nonmatching menus.

## Degree five with menus of degree ≥2

Degree patterns (3,2), (3,1,1), (2,2,1) are closed by prior high-incidence case or new triple table (conflict <36 for 2 menus, <60 for 3). Four menus have pattern (2,1,1,1). If degree-two menu is shape4, three triples containing it have bound42 and the other has40. Four-menu conflict ≤(3·42+40)/2=83<84. Thus only four-menu shape32 with marks 23 / old edge01 needs explicit exceptional treatment.

Fix f as this marked shape32. For four-menu conflict ≥84, the sum of all four triple conflicts is ≥168, so the three triples containing f must sum ≥128 (the other ≤40). Each is ≤50, so at least one ≥43. In the exact search of all degree-one menus compatible with f (7,568), pick each pair (a,b) with U(f,a,b)≥43; 48 exist. For each distinct compatible third c evaluate two other triples, pruning if their sum cannot reach128. Exactly24 choices survive (including repeated orderings). Their four-menu conflict is always90 at k=5 and78 at k=4. All are relabelings of the **single five-active-label configuration**:
    f: marks23 / edge01
    a: mark0 / edges14,23
    b: mark1 / edges24,34
    c: mark4 / edges02,03.
The other label variants swap 0,1 and relabel 4 among unused labels. This follows directly from the exact checked list, not an inferred graph isomorphism.

Charge the 90-cut conflict Q once. The remaining seven full menus have edges outside the seven used old edges. Exhaust all three-edge forests on the 38 remaining old edges, computing charge |bad(F)\Q|. The maximum is24, attained by exactly 30 matching menus, every one of which contains the literal edge04 and one of12,13, plus any independent third edge. All other full menus have charge≤22 (even by complement symmetry). Since menus are edge-disjoint, at most one can have charge24; the total obstruction is ≤90+24+6·22=246<252, completing the last four-menu degree-five case. The enumeration can be independently reproduced by generating every three-element subset of the 38 edges, excluding a triangle, and for each five-cut testing all three edges monochromatic and subtracting Q. No variable from the full graph was averaged or assumed random.

Only degree-five vertices meeting five degree-one menus remain (when all matching or at most one nonmatching, already closed). A 6-regular host is not yet forced in the general mixed case.

## Additional regular R=3 case without two cliques

For six-regular hosts with three shape32 menus and no shape4, the earlier weighted lower moment is289, upper300. With no K5 the upper falls by12 to288. If exactly one K5 A, upper294. Outside A, B is K6 minus two disjoint edges (if shared endpoint, another K5 exists), and both shores have max cross-degree2, so every mixed five-set has ≤8 internal edges. For any shape32 menu, weighted contribution≥247 with extra ≥5 unless its five-site support has nine internal edges. If a nonminimal menu exists, we improve lower by≥5 plus at least four matching deficits (at most floor(13/3)=4 of eight matchings can leave A untouched), giving lower298>294. Otherwise all three nine-edge supports lie wholly in B, using nine distinct B edges, leaving only four for matching menus that leave A untouched. So at most one matching leaves A, giving at least seven deficits and 296>294. Hence regular R=3,T=0 with fewer than two K5 is excluded. Two K5 remain for that regime.

Archive crosswalk: [relative deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) retains the actual carrier; [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) motivates charging the OR once; [three-port boundary matching](https://github.com/eliottcassidy2000/math/blob/a495b1a3a73a98df038bbb111f88c73bb34bf7f3/research/erdos151-three-port-core-odd-boundary-matching.md) motivates extracting a finite named exception. This extends Parmenides' local theorem and shrinks the actual remaining carrier; no unrestricted disproof or proof.
