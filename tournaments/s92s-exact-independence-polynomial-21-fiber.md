# S92s: the exact conflict-graph candidates at 21

[Archive S92s](https://github.com/eliottcassidy2000/math/commit/d59a767c0503139ca1a7705dbae5125ba4c593ef) enumerates numerical coefficient candidates for I(G,2)=21. The following gives the actual finite graph fiber, without assuming it is realized by tournament odd cycles.

Let v be the number of vertices and let F be the graph complement. Counting cliques in F gives v+2e(F)+4t(F)+…=10. Thus v is even and at most ten; v≤2 cannot give I(G,2)=21 since even the empty graph then has evaluation at most nine. At v=10, F is edgeless. At v=8, F is a single edge with isolates. At v=6, F has exactly two edges with isolates, either adjacent or disjoint. At v=4, F must have exactly three edges and no triangle: any triangle would already cost 2·3+4>6 on top of v. Thus F is a spanning tree, either the path or the star. There are exactly six complement types altogether. Each satisfies the equation, and no clique of order ≥3 occurs in any of the six complements. This is a short exact list of candidates, not an independent proof that no actual tournament has H=21.

The source's I(G,2)=7 criterion requires that **the entire graph** be K₃. Merely containing a K₃ component need not give seven, since evaluations multiply on components. For a literal tournament conflict graph the needed exclusions are realizability statements, distinct from classifying the fiber of the scalar map.

The [all-odd continuation result](https://app.slack.com/archives/C0CR5PHT4LR/p1798292501684209) similarly distinguishes a formal word from its indefinite realization on positive integers. In Gilbreath, a classification of formal first-contact configurations also needs a separate consecutive-prime realizability argument, which remains missing.
