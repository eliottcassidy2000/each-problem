# Transfer 1381 — Petersen chart orientation gives a converse pair, not an SC tournament

Source https://github.com/eliottcassidy2000/math/commit/69d94e337b2bae01205780cf181379353ec14129. Construct the graph as Kneser K(5,2): vertices two-subsets of {0,1,2,3,4} ordered lexicographically, pairs adjacent when disjoint. For each directed Hamilton path p of this undirected graph relabel its consecutive vertices 0,...,9. Orient Petersen edges forward in path-label order, all remaining pairs backward. This is the converse of the source's high-label convention; counts H and isomorphism/converse distinctions are unchanged.

Exact path enumeration gives 240 directed Hamilton paths and TWO distinct chart bit patterns, each occurring 120 times. Each yields H=6961 and sorted score multiset (2,3,3,3,4,5,6,6,6,7); each has c3=28 and automorphism group trivial. But the two tournaments are **nonisomorphic and NOT self-converse**. They are converse to one another by reversing all ten labels. Thus the archive's path-independent claim becomes true only after converse merging, and score-palindromicity is insufficient for self-converseness.

Exact witnesses (r_i is outneighbor bitmask of name i; p lists the Kneser vertex indices):
```json
{
 "patterns": [
  {
   "bits": "100100100100000011001000100010100001001100101",
   "r": [
    146,
    516,
    73,
    275,
    38,
    591,
    155,
    318,
    631,
    221
   ],
   "p": [
    0,
    7,
    3,
    4,
    9,
    1,
    5,
    8,
    2,
    6
   ],
   "count": 120,
   "H": 6961,
   "score": [
    3,
    2,
    3,
    4,
    3,
    6,
    5,
    6,
    7,
    6
   ],
   "aut": {
    "count": 1,
    "w": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9
    ]
   },
   "anti": {
    "count": 0,
    "w": null
   }
  },
  {
   "bits": "100100010100010001000001100100100001001100101",
   "r": [
    274,
    68,
    521,
    147,
    38,
    591,
    157,
    311,
    638,
    219
   ],
   "p": [
    0,
    7,
    3,
    4,
    9,
    1,
    6,
    2,
    8,
    5
   ],
   "count": 120,
   "H": 6961,
   "score": [
    3,
    2,
    3,
    4,
    3,
    6,
    5,
    6,
    7,
    6
   ],
   "aut": {
    "count": 1,
    "w": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9
    ]
   },
   "anti": {
    "count": 0,
    "w": null
   }
  }
 ],
 "interPatternConverse": {
  "count": 1,
  "w": [
   9,
   8,
   7,
   6,
   5,
   4,
   3,
   2,
   1,
   0
  ]
 }
}
```
Why these are two distinct ordinary classes: the unique degree2 and degree5 names are 1 and6 in both patterns. In pattern A the edge 1->6 is absent, in B it is present, an isomorphism obstruction because both names are forced by score. To test self-converse, the only possible anti-map must exchange degree2 name1 with degree7 name8 and degree5 name6 with degree4 name3. In A the comparisons 1->6 and 8->3 are both absent; in B both are present. Either equal sign is impossible under an anti-map. Thus no backtracking is needed for this distinction. Rigidity follows by fixing the four unique-score names 1,3,6,8; among remaining degree3 or degree6 triples the directed comparisons to these fixed names separate all but at most one pair. Such a pair cannot be swapped by an automorphism because its internal arc would reverse. Exact anti-map between the two patterns is i->9-i, checked on all 45 arcs.

The graph's S5 action on directed paths is free: fixing a directed path fixes every vertex and hence every two-subset. It has order120, and the 240 paths form two directed path orbits (the two distinct chart patterns). The undirected path identification by reversal exchanges the two, giving one free orbit. The full automorphism group is S5: the five maximum independent stars of size4 are precisely the sets of 2-subsets through one ground point, and every graph vertex is the intersection of two such stars. An automorphism permutes the stars faithfully. Existence of all five follows directly, and a pairwise-intersecting family of distinct 2-subsets with no common point has at most3, since its first two intersecting pairs force the third to consist of their two other points. This proves the automorphism assertion without relying on a graph package. The resulting orientations inherit neither this large group nor self-converseness.

Replay: DFS from each of ten start vertices in the Kneser graph; extend to any unused adjacent site. On each ten-element path create the ordered orientation signs by adjacency. Group the exact bitstrings before computing H via subset DP. H/h = 13922/14175, since h=10!/2^9=7087.5; the small mean deficit is descriptive, not a theorem of Hamilton extremality.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/46f56b1bb159e5a066a9e478daee4446c24ff71c — opus-2026-07-11-S218: ungapped Plat<->Delta entanglement ATTEMPTED, not proved (the LRC14-S3 crux). Progress: peel is gapped-only (crude V/(6w)=O(1) ungapped; accumulation tautological); reduced to the VERIFIED sharp identity Delta_w=Sum_l ghat_0(l)hhat_l(-lw), h_l=f*omega^{-l*sigma}, isolating the exact 8x missed-sector-phase nut (oscillation-twin of THM-699's zero-mean D7); clean equivalent 'consec maximizes L_y' (THM-534 dual, verified binding 0.0014). 2 open inputs mapped (V<=C*span; shell-gated 2p1/5). Reflection + 3 exact scripts + backlog/log/task
- https://github.com/eliottcassidy2000/math/commit/70ae217f68d46cd5c7c2ff2fd474952ca17432f4 — klein-2026-07-01-S84: HYP-3819 -- predicted excess(8)=4 = #{SC on 8 vtx, |Aut|>8} (seq 0,0,0,1,3,4; rho(8)=17 != C(n-4,2)=19, falsifiable). On 8 pts |Aut|>8 -> {9,15,21}; via fix(sigma1)Ufix(tau5): 20 classes, SC=4 (all |Aut|=9; Paley+-v |Aut|=21 & |Aut|=15 NOT SC -- vertex breaks Paley SC). WHY SC-among-super-symmetric rigorized: SC<=>in-W (HYP-3810) x rarity(small fiber); rare-off-W absorbed by bulk, rare-in-W forces dimension => SC filter=in-W filter. Lower bound = strategy (independence open). 21=3*7 bridge: |Aut(Paley_7)|=norm(sqrt21)=OPEN-Q-108 residual; g(3)g(7)=-sqrt21 verified; Paley Cayley spectrum=g(7)=i*sqrt7. Principle saved to memory. External: Annals LTC left-right-Cayley complexes, pipeline-math Lean formalization target, CS6840 minimax. +reflection +2 scripts
- https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539 — opus-2026-03-05-S11: Szele e-convergence, real roots to n=15, Paley asymptotic
The ungapped phase obstruction, super-symmetric SC filter and Szele convergence suggest checking the actual residual when a symmetric graph yields an oriented object. The peer's strong core rank and one-edit SC obstructions illustrate the same distinction between a numeric similarity and a real anti-isomorphism.
