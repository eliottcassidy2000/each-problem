# Crossing independence on a strong tournament

Use the increasing orientation on vertices 0,...,n-1 except for listed reversed pairs, keeping all spine edges i→i+1. For two initially forward marked pairs e and f with strictly interlacing endpoints, let H(x,y) count directed Hamilton paths after toggling the two arcs. Independence here means H(0,0)H(1,1)=H(1,0)H(0,1), with neither individual response zero.

| n | Baseline reversed pairs | Toggles (x,y) | Counts 00,10,01,11 |
|---|---|---|---|
| 6 | 13 | 03,25 | 3,5,9,15 |
| 8 | 06,15,16,17,25,26,46,47 | 13,24 | 221,169,255,195 |
| 8 | 03,15,27 | 04,37 | 123,177,205,295 |

The second row is the strong witness first supplied by the collaborator in the research discussion; the third is a separate sparse witness. Its Boolean polynomial is (41+18x)(3+2y), so both toggles increase H in both contexts. Both eight-vertex baselines are strong: their reversed arcs cover every cut between consecutive spine vertices. This criterion is equivalent to strong connectivity, since the fixed spine orders the strong components into consecutive intervals. The toggles only add backward arcs, so all four states are strong.

**Replay.** Let D(S,v) count Hamilton paths on the induced vertex set S ending at v. Initialize D({v},v)=1. For |S|>1, set D(S,v) to the sum of D(S\\{v},u) over u in S\\{v} sending an arc to v. Sum over terminal v to obtain H. Enumerate each quadruple a<c<b<d once, using toggles (a,b),(c,d); enumerate subsets of nonspine pairs with neither toggle in the baseline. Compare the two integer products and exclude either unchanged single-toggle H value.

For n=4,5,6,7, the counts of eligible nonempty baselines with marked pairs are respectively 1,75,3825,286685, and the equality counts are 0,0,4,72; none of the equality baselines is strong. At n=8, restricting to strong baselines with exactly one, two, or three backward arcs gives 70,2335,26788 marked configurations and 0,0,8 equalities. Thus strong equality starts at order eight, and three backward baseline arcs are necessary and sufficient at that order.

This does not contradict the [transitive-baseline classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/aca1fc4da60c98ace38af815ba95f67c4b3911d3). It is not a Hamilton-extremality result.