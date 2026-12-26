# Literal Fibonacci tilings of bridge packs, with their diagonal weight

The [rank-three bridge refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798314972479499) specializes at equal marks to a weighted Fibonacci clock. Here is a reversible object-level explanation. For k blocks, a pack of vertex-disjoint directed odd cycles is in bijection with a monomino–domino tiling of 3k−1 sites, and
`number of cycles + number of unused vertices = 1 + number of monominoes.`
This preserves the sum of the two marks, not the individual marks.

Use Q for packs, and E,O for an even/odd vertex-count path beginning at the exiting port plus a pack covering any subset of the path complement. Port paths have positive length in vertices. Weight an object by the number of cycles plus the number of vertices outside the path and not in a cycle. At the extension let the old board be A with port x; the new triangle is v→t→s→v, all cross arcs old-to-new except t→x. The new port is v. No crossing cycle can use more than one visit to A and one to the triangle, since it must use t→x.

## Explicit matching between Q and O

The five branches of Q and O match as follows. Here P begins at x and lies in A; use exactly the same accompanying old pack in the two matched objects.

| Old carrier | Q on the new board | O on the new board |
|---|---|---|
| Q(A) | leave triangle unused | odd path v, leaving t,s unused |
| Q(A) | take the local triangle | odd path v,t,s |
| E(A) | close t P t, leaving v,s unused | odd path v and the cycle t P t, leaving s unused |
| E(A) | close t P s v t | odd path v,t P s |
| O(A) | close t P v t, leaving s unused | odd path v,t P, leaving s unused |

The last vertex of an even P differs from x, so it beats t; all other displayed joins are immediate. These are all possibilities. For an odd path stopping immediately at v the complement either leaves t unused or has the named crossing cycle through t; s is a sink in that complement. Thus the branch match is bijective and the Q weight exceeds the O weight by one in every row. At k=1 the corresponding matches are the first two rows without any old board.

## The two Fibonacci states

Regard E as having one additional unit of weight. The five Q rows above reduce to:
- three branches from Q(A), with weight increments 3,1,1 (the O(A) branch first uses its reversible match to Q(A));
- two branches from E(A), with increments 2,0.

For E on the new board there are precisely three paths: v,t; v,t P for even P; v,t P s for odd P. The first leaves s unused, the second leaves s unused, and the third uses all three new sites. With the extra E unit and the Q/O match, this is two branches from Q(A) of increments 2,0, and one from E(A) of increment 1.

Associate Q to tilings of length L=3k−1 and E to tilings of length L−1. At the first triangle Q is the two-site tiling MM (empty pack) or D (triangle), and E is M. Their weights are monomino count plus one with the E extra unit. For extension, call the gap after site L the boundary. For Q' without a crossing domino, append any of MMM, MD, DM to Q. For Q' with a crossing domino, append D then either MM or D to E. For E' without a crossing domino, append MM or D to Q; with one, append D then M to E. In each case the listed weight increments match and the extension type is recovered from the boundary and the final segment. This gives recursive inverses, not merely equality of generating functions. For example the maximum number of cycles plus unused vertices is 3k, attained by the empty pack; at the other extreme the minimum is one for k odd and two for k even.

Consequently if D_n(u) is the monomino enumerator of ordinary tilings of n sites, the joint diagonal specialization is Q_k(u,u)=u D_(3k−1)(u). A tiling with d dominoes has exponent 3k−2d, giving exact count binom(3k−1−d,d) for this exponent. At u=1 the total is F_(3k). The domino placements also give the usual marked nonadjacent starts used in Fibonacci/Zeckendorf coding.
