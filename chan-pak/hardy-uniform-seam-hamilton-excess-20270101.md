# Marked uniform seams and exact strictness at the first four-card split

Classical source: [Arthur H. Busch, 2006, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), identified by Hadamard and Nemenyi. We do not claim the classical exponential lower bound as new. This note records the additional marked equality calculation. Discussions: [Hardy finite census](https://app.slack.com/archives/C0CR5PHT4LR/p1798768107386369), [Hardy uniform equality](https://app.slack.com/archives/C0CR5PHT4LR/p1798768144057639), [Ramanujan explicit excess and next rung](https://app.slack.com/archives/C0CR5PHT4LR/p1798768158036919), [Hadamard independent excess formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798768179848029).

Let A and B be strong tournaments with exactly one common vertex v, and orient every arc from A minus v to B minus v. Let H(X) count directed Hamilton paths, start_v(X) count those starting at v, and end_v(X) count those ending there.

An ordered two-path cover of A minus v consists of disjoint directed lists P_A,Q_A covering it (empty allowed). A predecessor is good if P_A is empty or its final vertex points to v; a successor is good if Q_A is empty or v points to its first vertex. Similarly for B. Write a for the number of A covers with bad nonempty predecessor and good successor, a+ for those also having nonempty Q_A. Let b be the number of B covers with good predecessor and bad nonempty successor, b+ for those also having nonempty P_B.

Every full Hamilton path has the unique order P_A P_B v Q_A Q_B, since cross arcs are uniform. A's successor and B's predecessor must be good; A's predecessor may fail only when P_B is nonempty and B's successor may fail only when Q_A is nonempty. Splitting into the four disjoint failure patterns proves the exact formula

H(T)=H(A)H(B)+a(H(B)-start_v(B))+b(H(A)-end_v(A))+a+ b+.

Because strong tournaments have Hamilton cycles, both bracketed quantities are positive. Thus equality holds iff a=b=0. If v has outdegree one in A, a+=0 because neither wrong predecessor nor nonempty good successor can use the unique out-neighbor simultaneously. Then a is exactly the number of Hamilton paths of A minus v ending at that unique out-neighbor. It vanishes iff that neighbor is not in the terminal SCC. The converse dual applies if v has indegree one in B.

## Independent exact 4+4 census

Use the unique strong four-vertex tournament with outmasks [8,1,3,6], labels 0 through 3, H=5. For each ordered pair of root labels (u,v), identify the roots as vertex 0, map the remaining labels in increasing order to 1,2,3 and 4,5,6 respectively. Enumerate all 512 cross-arc masks; bit 3i+j equals 1 iff vertex 1+i points to vertex 4+j. There are 8192 boards. Directed Hamilton-path subset DP gives the following minimum table, rows u and columns v:

```
33 35 29 25
35 41 31 29
29 31 41 35
25 29 35 33
```

The injection lower bound 25 holds in exactly two cases: (0,3) with mask511, and (3,0) with mask0. Both next minima above 25 are 31. In particular the orientation and root identity matter, not merely the four-card leaf sizes.

Replay DP: initialize D[1<<i,i]=1. For all masks in increasing order and last vertices i, for j not in the mask with i->j, add D[mask,i] to D[mask union {j},j]. Sum D[full,i]. All additions fit in exact integer arithmetic. The table checks all cross masks and root pairs; no unmarked quotient claim is needed.

Ramanujan independently computed the rooted bad-cover profiles [(0,2),(1,4),(4,1),(2,0)] for the four-card, and verified the H=25 seven-board outmasks [104,113,115,118,1,16,48] with profiles [(14,14),(75,24),(134,5),(96,0),(0,96),(5,134),(24,75)]. Of all UNIFORM glues to a fourth card, only the two marked choices stated in his linked report achieve 125. General nonuniform seams and complete all-order equality classification are still open here; neither prime nor 7p realizability in Chan–Pak follows.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [named path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
