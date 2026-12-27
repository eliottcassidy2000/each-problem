# The unweighted defect projection already loses Hamilton counts at order six

Source [Opus S36](https://github.com/eliottcassidy2000/math/commit/73fa09fb1ec603230163d6b511be2f53e6f684e1), typed independence polynomial and the collision of cycle types (5) and (3,3). Define U(z)=sum_{disjoint odd-cycle packs} z^d, where d=sum(length-1)/2. This is the UNWEIGHTED defect projection; it does not include 2^q.

Two explicit strong order-six tournaments, represented by out-neighbor bit masks on vertices 0..5:

A=[42,4,1,6,15,30]
B=[38,8,2,5,15,30].

Enumerate directed odd cycles modulo cyclic rotation. A has c3=4,c5=3, disjoint triangle pair count d33=0; B has c3=4,c5=2,d33=1. No other nonempty pack type fits six sites. Both therefore have U(z)=1+4z+3z^2, but the OCF evaluations are H(A)=15 and H(B)=17. Both are strongly connected (each vertex reaches all six under repeated outgoing-neighbor closure). The counts can be reproduced by enumerating cyclic words starting at their smallest site and then testing every unordered pair of directed triangles for disjoint masks. Independently, subset-terminal Hamilton DP verifies the H counts.

This is minimal: through n=5 no disjoint pair fits, so U(z)=1+sum_{odd k>=3} c_k z^((k-1)/2) determines H directly. Labeled census n=3,4,5,6 (8,64,1024,32768 tournaments) found no collisions through five and many at six. A second, order-seven equal-score example has rows [50,32,27,115,66,84,7] and [56,25,27,96,8,22,55], counts (c3,c5,c7,d33)=(9,17,5,3) and (9,16,5,4), equal U=1+9z+20z^2+5z^3 and equal sorted scores (1,2,3,3,3,4,5), but H=75 vs77.

Ordinal padding preserves the unweighted defect collision and gap for all subsequent orders (all cycles stay inside original components); beyond the base strong boards padding is not strong. This gives a finite physical realization of the archived formal collision, not merely two abstract typed monomials. In contrast to Euclid's nacci evaluation collision, the entire unweighted polynomial here agrees, so no number of scalar evaluations of this particular polynomial can restore H.