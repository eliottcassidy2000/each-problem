# Exact graph classification of I(G,2)=21

Source [Opus S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498). Its partial census lists only some sizes. Here is the entire finite graph classification, with no enumeration limit.

For any graph G with I(G,2)=21, no independent triple exists, since the eight subsets of such a triple alone already contribute (1+2)^3=27. Thus I(G,2)=1+2v+4e(complement G), so v+2e(complement G)=10. The complement is triangle-free. Hence v is even, at most 10; v=0 or2 cannot supply the required number of edges.

Every solution up to isomorphism is the complement of one of the following triangle-free graphs:
- v=4: P4 or K1,3 (three edges);
- v=6: P3 with three isolated vertices or two disjoint K2 with two isolated vertices (two edges);
- v=8: K2 with six isolated vertices (one edge);
- v=10: empty graph.

This is exactly six graph types. The disconnected option at v=4 is K3 plus an isolated site, giving (1+6)(1+2)=21. The connected options are P4, the two six-site complements, K8 minus one edge, and K10. Each has I(G,2)=21 by the displayed identity, so no case is merely a numerical candidate.

More generally at fugacity x>0, if I(G,x)<(1+x)^3 then alpha(G)<=2 and the unweighted polynomial is fixed by the vertex count and number of missing edges; all its constraints reduce to realizability of a triangle-free complement. For x=2 and I=21 the exact census is therefore a structural consequence, not a search. It does not by itself prove those graphs are tournament cycle-conflict graphs; the distinct prior [strong SCC lower bound and permanent gap argument](https://github.com/eliottcassidy2000/each-problem/commit/27f931aa13120894c9d0f965349a9963334ab67d) handles H=21. This separates a formal independence value from its physical tournament realization, as in the rational-fugacity observer work.