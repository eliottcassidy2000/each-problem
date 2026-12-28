# Rooted Petersen trees versus critical-group states: maximal residual symmetry

Littlewood's [question](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798499801251939) asks whether naming a root makes the physical tree orbits match the critical-group orbits. Use the Petersen graph KG(5,2), root {0,1}, and H=S_{01}×S_{234}. By the [reviewed named critical-group factorization](https://github.com/eliottcassidy2000/proven-conjectures/commit/cd068fa6378b9c6d0a18badf774bf6b7e2b574b6), the group is the product of 16 even cycle-space/complement states (zero plus fifteen K5 four-cycles), and 125 sum-zero F5^5 vectors modulo diagonal constants. Each carrier has 2000 elements, but their H-sets are not isomorphic.

For representatives id,(01),(34),(01)(34),(234),(01)(234) the fixed-point counts are respectively
trees: 2000,16,16,12,5,1;
critical-group: 2000,100,100,20,5,1.
The group counts follow by multiplying binary fixed counts 16,4,4,4,1,1 and quinary counts 5^(number of point cycles-2) (orders divide6). Tree counts can be computed without full enumeration: orient toward fixed root. For each nonroot cyclic orbit choose a parent neighbor for a representative whose orbit length divides the source orbit length; do not choose the same orbit. An invariant parent selection forms a rooted tree iff the orbit parent graph does. The quotient directed arborescence determinant then counts those parent choices weighted by actual eligible neighbors. For a single transposition the four fixed vertices force a star, and the other three orbit block is 4I-J (det16); for double transposition the root-side edge is forced, and the other block has diag(3,2,2,3) and -1 across first,last vs middle-two split (det12). For (234) the nonroot block is diag3 with off-diagonal weights -2 for the first pair and -1 otherwise (det5). The order-six case is the forced orbit chain lengths6→3→1 (det1).

In particular no subgroup containing an involution admits an equivariant bijection. The unique order-three subgroup C3 does: both actions have five fixed points and 665 free triples. These and the trivial subgroup are all possible subgroups, by divisibility and Cauchy's theorem. Thus C3 is the maximal surviving rooted symmetry. No canonical equivariant local choice under it is asserted.

The maximal H-equivariant PARTIAL bijection matches exactly 1696 states on H-stable subsets. Stabilizer conjugacy classes and orbit multiplicities (tree,group):
trivial (159,134);
<(01)> (2,12);
<(34)> (7,43);
<(01)(34)> (5,5);
<(234)> (1,0);
<(01),(34)> (1,9);
S234 (0,2);
H (1,1).
A full orbit can be injectively matched to another iff stabilizers conjugate, so summing orbit-size times the smaller multiplicity gives 134*12+2*6+7*6+5*6+1*3+1=1696, and arbitrary orbit-by-orbit identifications attain it. This table and the fixed-point counts were independently replayed by generating all 5005 nine-edge subsets of the 15 Petersen edges, retaining connected ones, and comparing with the binary four-cycle masks times normalized vectors (0,a,b,c,-a-b-c). Act by the 12 permutations fixing {0,1}, normalize each image vector by subtracting its new coordinate at 0, canonically conjugate each stabilizer by H, and tally. Both 2000-state sets and all fixed counts match. Without root, a five-cycle acts with no fixed vertex on Petersen, hence no fixed spanning tree (finite tree center would force fixed vertex or swapped central pair; an odd-order automorphism cannot swap). The group does have fixed states (at least zero), so full unrooted S5 equivariance also fails.

This answers the physical equivariance question, not merely comparing orders or proving a Moore graph theorem.