# The positive carousel packing gap has one equality class

This is an equality refinement of the [global positive packing gap and compressed-core census](https://app.slack.com/archives/C0CR5PHT4LR/p1798586720567819), using the [rooted SCC kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) and the [triangle gap formula](https://github.com/eliottcassidy2000/each-problem/commit/7254d4e3fc1083c8453a9d6700caf50e5d65e4f6). The equality tournament is a single isomorphism class at every odd order 2m+1≥7.

## Tiny exceptional rooted cores have another one-defect root

Write C(v) for the total cyclic triangles in the two shores at v. The established gap proof and slope 4C give the one-minimum-flip description for m≥6: choose a root with C≤3, and if C≥2 its equality board can have no padding and core size at most five. For t=3,4,5 use the exact sorted labeled SCC arrays from the census recipe (all strongly connected arrays of sizes 3,4,5 with at most three directed triangles, ordered by nonincreasing score and deduplicated by adjacency arrays; add the singleton). Concatenate two shores of size t, c≤3 combined, with every paired index active on at least one shore. Use row margins t−d_O and column margins 1+d_I. At a complete cross table compute the deficit, and if equal to 4(t−2), evaluate C at every vertex of that board. Here are the complete distinct sorted-array counts for these sizes:

| t | C | cross tables | gap-equality tables | equality tables with no C=1 root |
|---|---|---:|---:|---:|
| 3 | 1 | 12 | 12 | 0 |
| 3 | 2 | 24 | 12 | 0 |
| 4 | 2 | 128 | 16 | 0 |
| 4 | 3 | 528 | 0 | 0 |
| 5 | 2 | 76 | 0 | 0 |
| 5 | 3 | 1056 | 16 | 0 |

The C=1 classification from the gap proof then gives a minimum triangle flip also for every tiny equality board.

## Both minimum triangle orientations are isomorphic

For a directed triangle in the carousel, write its positive clockwise gaps a,b,c≤m with sum 2m+1. Set x=m−a,y=m−b,z=m−c, so x+y+z=m−1 and the gap deficit is 4(xy+yz+zx). The minimum positive value has (x,y,z) a permutation of (m−2,1,0): for two positive summands the product is at least m−2, with equality at 1 and m−2; for three positive summands the minimum is at (m−3,1,1) and exceeds m−2. Thus the only gap multiset is {2,m−1,m}.

Modulo rotating a cycle's roots, its two arrangements are the flips on {0,2,m+1} and on {0,2,m+2}. They are isomorphic via the same local relabeling for every m≥3: the permutation π=(0 1 2), fixing all other sites. Indeed in the unflipped carousel, π changes exactly the internal comparisons (0,1),(0,2), and its external comparison changes are (0,m+1),(1,m+1),(0,m+2),(2,m+2). This six-edge difference is exactly the symmetric difference of the edge sets of π{0,2,m+1}={0,1,m+1} and {0,2,m+2}. Therefore conjugating the first flipped board by π gives the second, proving uniqueness.

This concerns the exact rooted four-card / disjoint-triangle packing deficit, not Hamilton extremality.
