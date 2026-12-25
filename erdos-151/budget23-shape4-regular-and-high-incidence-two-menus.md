# Erdős 151 graphic budget 23: every regular tree-menu bank and several irregular local cases close

Extends the [weighted moment](https://github.com/eliottcassidy2000/each-problem/commit/45ea5bbff8eac546be5e1338e608cb1613caebb0) and [one-nonmatching repair](https://github.com/eliottcassidy2000/each-problem/commit/e36b128debede3867a1af33b0f81413aab065137) for the connected 11-vertex, 33-edge, eleven-menu graphic carrier. Menus are three-edge forests; shape 4 means a tree on four vertices, shape 32 a two-edge path plus a disjoint edge. This does not settle the full graphic branch or unrestricted #151.

## Regular: cap the entire surplus, not just two exceptional cuts

Use the earlier notation R,T for the counts of shape 32 and 4, X(S) for the number of menus failing at a five-cut S, and e(S) for the host edges inside S. If all X≥1, the weighted moment is at least 418−43R−131T and the total mass of X−1 is exactly D=44−4R−18T. The previously used upper bound 9D+12 can always be capped by 10D, since e(S)≤10 everywhere and X−1 is nonnegative.

All regular trees-in-menu cases were closed by the previous result except T=1,R=6: T≥2 satisfies the prior inequality 7R<10+31T, T=1,R≤5 does too, and T=1,R≥7 gives D<0 directly. At T=1,R=6, D=2 but the weighted moment is ≥29>20=10D. Thus every regular bank containing even one shape-4 menu has a serving cut.

## Local high-incidence cases with two nonmatching menus

Fix a physical degree-four or degree-five vertex v and split the other ten labels 5–5. For an incident menu take its marked set M of v-neighbors and its unmarked edge set E. Its two masks on the 252 cuts are the cuts where E has no crossing and M sits entirely on the indicated side. Use the literal intersection of the two side unions, exactly as in the earlier proof. Each nonincident menu costs at most 24 more cuts. Hence the allowed incident conflict budget is strictly less than 36 for two incident menus and strictly less than 60 for three incident menus.

New exact cases:
- Degree five with exactly two nonmatching incident menus whose incidences sum to at least four: the patterns are (2,2)+one matching, (3,1)+one matching, and (3,2) alone. The first pair of nonmatching marks+edges is fixed up to permutation as in the table below. The three-menu conflict maxima are 34/50 and 40, all below 60. With (3,2) alone, opposite sides force five labels, and each direction has at most binom(5,2)=10 cuts even ignoring the unmarked edge, so the maximum is at most 20<36.
- Degree four with exactly two incident menus (both nonmatching): (3,1) has exact maximum 30<36. In (2,2), if either is shape 4 then the maximum is 20<36. If both are shape 32 the only case with conflict >=36 is the crossed pair of supports: menu one has marks {2,3} and edge 01; menu two has marks {0,1} and edge 23. It has conflict 40; the repair argument here leaves that case open.

| fixed first marks / unmarked | second marked degree | admissible pairs | max pair conflict | admissible triples with one matching | max triple conflict |
|---|---:|---:|---:|---:|---:|
| {0,2} / 01 | 2 | 1204 | 20 | 2480520 | 34 |
| {2,3} / 01 | 2 | 1205 | 40 | 2500662 | 50 |
| {0,1,2} / none | 1 nonmatching | 4284 | 30 | 8844696 | 40 |

In the first row, shape 4 is always chosen first if present in a (2,2) case. Exact replay instructions: generate all ten-label balanced cuts; pair-mask construction is AND of the edge agreement masks and the appropriate marked-label side masks. For second degree two choose any 2-subset of marks and any unmarked edge except the edge joining those two marks (would form a triangle with v). For second degree one choose any mark and two distinct unmarked edges, excluding matchings on the actual 11 labels. This cannot create a triangle: v is a leaf and there are only two other edges. For a third matching choose one mark and a perfect matching of four other labels. Require pairwise disjoint marked sets and pairwise disjoint unmarked edge sets. For each compatible pair or triple evaluate the popcount of the intersection of the two OR masks. This examines all stated cases, including overlap where a marked neighbor in one menu is an endpoint of an unmarked edge in another. Witnesses for the triple maxima in table order (marks : edges):
- 02:01, 34:05, 5:02,34
- 23:01, 01:23, 4:02,13
- 012:empty, 3:01,02, 4:03,12

Remaining irregular cases include two nonmatching incident menus of low combined incidence, the crossed shape-32 pair at degree four, and vertices with three or more nonmatching incident menus. Regular cases without any tree menu need separate work.

Archive parallels: [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) show that an obstruction in a quotient is not any arbitrary union of witness supports; [relative acyclicity under actual deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) motivates checking the literal local carrier; [diagonal precoloring by holonomy](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37) keeps repair counts conditional on their named boundary assignments. Closest atlas A04 and A15; neither family of repairs is an unrestricted clique-transversal proof.
