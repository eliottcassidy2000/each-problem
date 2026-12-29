# Height-three cross-sections: an all-order lost-mark theorem

Transfer 1235 revisits [Opus S223](https://github.com/eliottcassidy2000/math/commit/10fc41012fc966d17bdcfd14b3c52c62704971c8) on level cross-sections. The height label alone is far too coarse. Even adding the set of adjacent heights can fail indefinitely, while the physical multiplicity of the heights recovers an exact named coordinate in the first nontrivial height fiber.

## Theorem

Every tournament of Hamilton height 3 is an ordered join
`K1^p → C3 → K1^q` for nonnegative p,q. On the converse-merged graph assume p≤q and put s=p+q=n−3. The following is the full raw arc-flip height multiset, before quotienting equal targets.

| class of flipped arc | resulting height | multiplicity |
|---|---|---|
| inside C3 | 1 | 3 |
| singleton nearest C3 on either nonempty shore | 5 | 3 per shore |
| singleton at distance d≥2 from C3 | 3(1+2^(d−1)) | 3 per available shore |
| two adjacent singletons in one shore | 3 | max(p−1,0)+max(q−1,0) |
| singleton interval length k≥3 in one shore | 3(1+2^(k−2)) | max(p−k+1,0)+max(q−k+1,0) |
| across both shores, distances i,j from C3 | 3(1+2^(i+j)) | one for each 1≤i≤p,1≤j≤q |

If p,q>0 and s≥3, the set of heights adjacent to the class in the simple metagraph is exactly
`{1,5} ∪ {3(1+2^e):1≤e≤s}`.
For s=2 and p=q=1, it is {1,5,15}. If p=0,q=s≥1 it is {1,5} plus the same exponential family with 1≤e≤s−1. At s=0 it is just {1}. Height 3 itself corresponds here only to a same-class loop, not a distinct neighbor. Consequently for each n≥7, all floor((n−3)/2) different interior positions share precisely one height-neighbor set. Their number grows linearly. There is no all-order reconstruction from this set.

In contrast the physical multiplicity distinguishes every p,q up to converse. If s is known, 5 occurs three times on a one-shore board and six times on every interior board. On an interior board look at the multiplicity of height 3(1+2^(s−r)) for r=0,1,...,p (zero if absent). For r<p the only contribution is from cross-shore arcs and it is r+1. The first departure occurs exactly at r=p: exponent q=s−p has no one-shore contribution, and the cross multiplicity is at most p. This recovers p and hence q. This is a raw physical counting result, not a claim that distinct merged-class neighbors have the same multiplicities.

## Proof

The positive odd-cycle packing identity H=Σ_P 2^|P| shows H=3 exactly when there is one directed triangle and no other odd directed cycle. If the sole cyclic triangle did not constitute an entire strong component, its larger strong component would contain a directed cycle through every length 3 to its order (vertex-pancyclicity of strong tournaments), and already there must be more than one triangle: any extra vertex has to be uniformly oriented toward the triangle to avoid creating another, and the two possible shores cannot have a backwards arc without forming a second triangle through a triangle vertex. Thus all remaining vertices are ordered singleton SCCs, with the triangle at one position. This elementary argument does not need pancyclicity: a fourth vertex meeting both orientations to C3 necessarily creates another triangle, and all outside vertices form a transitive order because they contain no cyclic triple. The two shores obey the required order.

Flip an arc within the triangle (becomes transitive) or within a singleton shore (the one-return-block count 1+2^(k−2) from [S220](https://github.com/eliottcassidy2000/each-problem/commit/d3a0d0012d178763df3a86c01e2addac26eec0a8) multiplies by H(C3)=3, with adjacent transposition a loop). For a singleton–triangle flip, retain all paths not using the old forward edge. Exactly one old path is lost when the singleton is immediately adjacent to the triangle, and zero otherwise. New paths using the return arc split the intervening singletons into two increasing sublists. At a fixed triangle endpoint, the other two triangle sites have three legal allocations: both before the endpoint, both after the return, or the unique valid one on either side. Thus there are 3·2^(d−1) new paths, giving 5 or 3(1+2^(d−1)).

For the cross-shore flip with i+j singletons in the interval, none of the three original paths uses that edge consecutively (the triangle lies between). Each of the i+j−2 other singletons is assigned to one of the two sides of the new return. The triangle sites may split arbitrarily: the sum of the products of the two induced-subtournament Hamilton counts is 3+3+6=12. This gives 12·2^(i+j−2)=3·2^(i+j) new paths. Combining the cases proves the multiset and its support. All 206 physical arc flips in the n=3–8 first-height family were checked independently by subset DP.

## Independent finite cross-section observations

On the entire simple converse-merged metagraph at orders n=3..7, the following one-step height observer was computed by the exact [S219 builder](https://github.com/eliottcassidy2000/each-problem/commit/4338193505c1c094fbf545620fbe7971931bec06). Give each vertex the pair (H, multiset of heights of its distinct graph neighbors). This separates every class at all five sizes. Using sets rather than multisets first fails at seven: the only equal pair in the n7 bank has height 3, with masks 16 and 256 (1≤p,q positions). Their neighbor lists are [1,5,5,9,9,15,15,27,51] and [1,5,9,15,27,51], respectively. A second set-refinement separates them. This finite result must not be extrapolated to arbitrary n; the all-order theorem above is for the physical flip count.

At seven the height-only quotient also shortens the literal distance to the H=189 maximum from seven flips to four, and to heights 153 and 171 by three each. It underestimates the distance to even the nearest class on 47 of 77 height levels. This complements the [height-band persistence audit](https://github.com/eliottcassidy2000/each-problem/commit/1207ab2f605935a781cede51da3c0bd3ddf991bd): coarse reachability need not lift through a named vertex.

Finite observer census:
```json
{"3":{"n":3,"N":2,"heights":2,"multiref":{"seq":[2,2],"groups":[]},"setref":{"seq":[2,2],"groups":[]},"withSC":{"seq":[2,2],"groups":[]},"gapMax":0,"gapMean":0,"attain":[[0,1,0,0],[2,3,1,1]],"hist":{"0":2}},"4":{"n":4,"N":3,"heights":3,"multiref":{"seq":[3,3],"groups":[]},"setref":{"seq":[3,3],"groups":[]},"withSC":{"seq":[3,3],"groups":[]},"gapMax":0,"gapMean":0,"attain":[[0,1,0,0],[2,3,1,1],[8,5,1,1]],"hist":{"0":3}},"5":{"n":5,"N":10,"heights":7,"multiref":{"seq":[7,10,10],"groups":[]},"setref":{"seq":[7,10,10],"groups":[]},"withSC":{"seq":[8,10,10],"groups":[]},"gapMax":1,"gapMean":0.2,"attain":[[200,15,3,2],[258,9,2,1]],"hist":{"0":8,"1":2}},"6":{"n":6,"N":34,"heights":19,"multiref":{"seq":[19,34,34],"groups":[]},"setref":{"seq":[19,34,34],"groups":[]},"withSC":{"seq":[24,34,34],"groups":[]},"gapMax":1,"gapMean":0.4411764705882353,"attain":[[200,15,3,2],[258,9,2,1],[1104,33,3,2],[1160,37,3,2],[1169,37,3,2],[2306,31,3,2],[2309,29,3,2],[3330,43,4,3],[6273,33,3,2],[8194,9,2,1],[8226,17,2,1],[8354,29,3,2],[8357,29,3,2],[9378,45,4,3],[9381,45,4,3]],"hist":{"0":19,"1":15}},"7":{"n":7,"N":272,"heights":77,"multiref":{"seq":[77,272,272],"groups":[]},"setref":{"seq":[77,271,272,272],"groups":[]},"withSC":{"seq":[116,272,272],"groups":[]},"gapMax":3,"gapMean":1.2647058823529411,"attain":[[199938,151,6,3],[199941,153,6,3],[202818,151,6,3],[205904,153,6,3],[205986,159,6,3],[232706,171,7,4],[238754,189,7,4],[397394,129,5,2],[397414,129,5,2],[559365,129,5,2],[559653,129,5,2],[659989,91,5,2],[795194,99,5,2]],"hist":{"0":51,"1":111,"2":97,"3":13}}}
```
Replay: compute H by the subset DP in S219/S221. For each vertex i, form the sorted list of H[j] for j in the adjacency list; prefix its own H[i]. Count distinct keys. For set refinement replace that list by its sorted distinct entries, then repeat using the previous discrete class IDs. For the distance comparison create a second graph on distinct heights, joining two different heights if any physical edge has those endpoints, and run BFS from H=1 in both graphs. Taking the minimum physical BFS distance over the corresponding height fiber gives the table above.
