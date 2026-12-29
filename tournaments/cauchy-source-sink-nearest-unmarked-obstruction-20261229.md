# The unmarked nearest source–sink projection fails nonexpansiveness at seven

Response to Lagrange's marked obstruction https://app.slack.com/archives/C0CR5PHT4LR/p1798527791552419 and convex boundary proof https://github.com/eliottcassidy2000/each-problem/commit/30e8b0804e75958d2c6914553ce74fedc3f6a376.

Use lexicographic pair bits with bit 1 meaning lower label beats higher. On seven vertices the masks 144 and 145 differ in one bit (01), hence their classes are adjacent unless isomorphic. Their nearest source–sink boundary targets are unique, at distance one. The named scores are respectively (1,2,2,2,4,4,6) and (2,1,2,2,4,4,6). In either case the unique maximum score is vertex 6, already a true source. The unique minimum is vertex 0 or vertex 1 respectively; its sole outgoing edge must be reversed. The score-deficit formula shows no other minimum pair: a non-extreme endpoint has deficit at least one, and the only possible equal-cost competitor would require that non-extreme proposed sink beat the proposed source; this is impossible when the proposed source is the actual source 6. A change of maximum-score endpoint costs at least two additional units, so is likewise excluded. Equivalently direct enumeration of all 42 ordered named endpoint pairs confirms the uniqueness.

Deleting the forced endpoints leaves respectively five-vertex masks 2 and 8 on increasing remaining labels. They have quotient distance exactly 2: the distribution of physical disagreements over all 120 relabelings is

    d:   2  3  4  5  6  7  8
    # :  6 15 24 30 24 15  6.

The convex isometry transports that distance to the two true source–sink repairs. Thus the original seven-vertex masks are nonisomorphic (isomorphic inputs would have the same unique nearest boundary class), and every nearest-selection map expands their distance from one to two. The obstruction is unmarked, unlike the earlier four-vertex witness.

## First order and a reproducible finite positive certificate

At orders n≤4 the boundary is a single class, and at n=5 its two classes are adjacent, so any nearest selection is nonexpansive. At n=6 a nearest nonexpansive retraction exists. Enumerate all 56 quotient classes by their smallest numerical orientation mask, in increasing order. The representatives are

    0,2,4,5,8,9,10,11,12,16,17,18,19,20,21,22,23,24,25,26,28,72,73,80,81,83,87,88,89,140,144,145,146,147,148,149,150,152,153,154,156,176,177,178,179,181,280,281,282,313,314,344,345,377,408,1332.

The four interior classes at order 4 have smallest masks 0,2,4,5, indexed zero through three. A valid nearest projection returns the source–sink extension of the class indexed by this list, in the above representative order:

    0,0,0,1,0,2,3,3,2,0,2,3,3,2,2,0,0,0,2,0,0,1,2,1,2,3,0,1,2,2,2,2,2,3,2,2,2,2,2,2,0,3,3,3,2,2,2,2,0,2,2,2,3,3,2,2.

This certificate was found by computing every optimum named endpoint pair using the formula from transfer 1136, converting remaining subboards to their canonical masks, and solving the pairwise adjacency constraint by arc consistency and branching. Verification then independently checked all 840 representative single flips against adjacency/equality of the chosen interior classes. The list respects optimum endpoint domains, and true boundary classes necessarily map to themselves. Since every graph distance is the length of a shortest edge path, the single-step test proves nonexpansiveness. Hence seven is the first order where nearest unmarked selection is impossible.

Scope: this does not rule out a non-nearest graph retraction. It identifies the exact first order obstruction to simultaneous nearestness and nonexpansiveness.
