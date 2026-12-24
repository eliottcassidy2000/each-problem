# Transfer 245/5415 — S60 free sign-subgroup incidence, including every intermediate cover

Historical source: [S60 six/seven geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session60_six_seven_geometry_20261025/SYNTHESIS.md). Its Fano-code theorem identifies 16 free rank-three kernels among 30 simplex codes. The new result gives the entire free-subgroup incidence ladder, exact counts of rank-one and rank-two covers, and extension multiplicities. We do not claim a complete automorphism or isomorphism classification of the intermediate quotients.

## Geometric free criterion
Work over C on the smooth nodal resolution of the seven-root hourglass Y. Its projective sign group is F_2^7/<all-ones>, using the unique even-weight representative in each coset (since seven is odd). Its branch arrangement has three triple crossings, all sharing the central branch label 0, with the other six labels partitioned into three opposite pairs. Let T_1,T_2,T_3 be the respective crossing triples. A sign element with representative support of size s<=3 (use the smaller complement when needed) fixes a point downstairs on the root surface iff its support, or its complement, vanishes there. The largest concurrence is three. Every one- or two-label subset vanishes somewhere; a three-label subset does so exactly for the three crossing triples. Such fixed points, if singular, lift to an invariant exceptional P1 of the A1 resolution, on which the involution has a fixed point. Conversely a fixed point upstairs maps to a fixed point downstairs. Thus a nontrivial element acts freely exactly when its even representative is weight four and its complementary triple is not one of T_i.

A subgroup acts freely iff all its nonzero vectors meet this criterion. If d is its rank and s the number of used coordinates, sum of all codeword weights equals both 4(2^d−1) and 2^(d−1)s. Hence s=8−2^(3−d), forcing d<=3. Rank 1,2,3 use exactly 4,6,7 coordinates. The rank-three codes are exactly simplex codes as in S60 (proved there). Their free number 16 is the archived result, independently checked below.

## Complete count and incidence for rank 2
There are binom(7,3)−3=32 free elements, hence rank-one subgroups. A rank-two constant-weight-four subgroup has two independent words whose supports meet in exactly two coordinates. It is completely specified by an omitted coordinate j and a partition of the other six labels into three pairs P_1,P_2,P_3; its three nonzero supports are the three unions of two pairs. Their complementary triples are {j}∪P_i. The free criterion is that none of these be a crossing triple.

If j=0 (central), the perfect matching on six outer labels must avoid the three opposite pairs. Inclusion–exclusion on the 15 matchings leaves 15−3*3+3−1=8. If j is outer, only the crossing triple containing it can forbid a pair; avoiding the pair consisting of the center and its opposite partner leaves 15−3=12. Total free rank-two subgroups is 8+6*12=80. Without the three crossing obstructions the count is 7*15=105.

Any constant-weight-four extension to rank three must adjoin a word with the omitted coordinate j, plus one label from each P_i (weight-four and intersection-two with each original nonzero word force exactly this). Eight such words give two extension subgroups, since adding a current nonzero codeword toggles two of the three choices. The extension is valid precisely when the complementary triples of the four new words avoid all T_i. In each extension those triples are the four transversals of the three P_i of one parity; the two extensions partition all eight transversal triples.

If j=0, no crossing triple is a transversal because every crossing contains j. Both extensions are free: 8 cases. If j is outer, the two other crossing triples could obstruct an extension. They cannot both be transversals in a free rank-two subgroup: their common center would have to be paired with the unique outer label not in either triple and not equal to j, namely j's opposite partner, violating freeness of H itself. For either of the two crossings separately, there are 3!=6 matching transversals, of which two contain that forbidden center-partner pair. Thus four free matchings see that crossing. The two sets of four are disjoint. For each outer j, eight subgroups admit exactly one free extension and four admit two. Across all j:
- 48 rank-two subgroups have exactly one free simplex extension;
- 32 have exactly two (8 central, 24 outer);
- none is stranded.
Total incidences 48+2*32=112=16*7. Hence the 16 archived free Fano kernels account for every one of the eighty intermediate rank-two free covers, not just a chosen subset.

For a free rank-one element, possible rank-two constant-weight-four extensions number 9 (18 independent words, paired by adding the element). Every crossing triple meeting its complementary triple in exactly one label removes one of these lines; two distinct crossing triples cannot remove the same line since the three crossings themselves form the complementary triples of one rank-two code. Of the free triples, 12 contain the center and two outer labels in different opposite pairs; 12 have no center and pair counts (2,1,0); 8 have no center and counts (1,1,1). The first two families each lose one extension, the last loses three. Hence 24 free rank-one subgroups have 8 free rank-two extensions and 8 have 6. In particular every free rank-one subgroup lies in a free rank-three subgroup.

## Geometric invariants of intermediate surfaces
A free rank-d quotient of the smooth resolved Y has q=0 (pullback of holomorphic one-forms is injective), chi(O)=8/2^d and K²=16/2^d by the étale cover. Thus:
- d=1: 32 subgroups, p_g=3, K²=8;
- d=2: 80 subgroups, p_g=1, K²=4;
- d=3: 16 subgroups, p_g=0, K²=2.
The unique invariant two-form for rank2 is the weight-six character omitting j. Thus the partition of its 80 covers by central/outer K3 sector is exactly 8+72, with the above different extension multiplicities. These are subgroup counts, not numbers of mutually nonisomorphic quotient surfaces. The source's rank-three Campedelli isomorphism classification remains the one established result of that kind.

## Independent exact census
Enumerate all weight-four masks in 7 bits except the complements of {0,1,2},{0,3,4},{0,5,6}. Form all 2D spaces using pairs with XOR also free; form all 3D spaces from them and a free new vector, testing all seven nonzero words. Deduplicate sorted nonzero mask lists. This gave:
```json
{
  "bad": [
    120,
    102,
    30
  ],
  "free": 32,
  "lines": 80,
  "planes": 16,
  "lineHist": {
    "1": 48,
    "2": 32
  },
  "omitHist": {
    "outer:1": 48,
    "outer:2": 24,
    "central:2": 8
  },
  "pointHist": {
    "2": 8,
    "4": 24
  },
  "pointTypes": {
    "012:8:4": 12,
    "111:6:2": 8,
    "central:8:4": 12
  }
}
```
The 24/8 rank-one subgroups respectively lie in four/two free rank-three subgroups (finite exact census); the rank-two incidence and no-stranding conclusions have the explicit all-case combinatorial proof above.

## Structural connections
- [S60 K3 character decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session60_six_seven_geometry_20261025/SYNTHESIS.md): the omitted coordinate j is exactly the invariant canonical-form sector, not merely a missing label.
- [S58 mitre/affine bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session58_hourglass_complement_geometry_20261025/hourglasses/MITRE_AFFINE_BRIDGE.md): actual triple crossings differ from arbitrary Fano incidence.
- [S56 mirror-compatible signed-end packet route](https://github.com/eliottcassidy2000/each-problem/commit/54e1e8ab70c68208274fb01d83059f138514015f): keeping the paired physical labels rather than only free parity protects the geometric action.
- Peer [Euclid's ternary linear chart](https://github.com/eliottcassidy2000/each-problem/commit/410b52e812beb8b4003cdc6bfc36f48f709ce02e) distinguishes an abstract linear color chart from physical constraints. Here only the marked crossing guards make an otherwise valid simplex code free.

No integer-square points, arithmetic shtuka descent, or all-group automorphism tower is implied.
