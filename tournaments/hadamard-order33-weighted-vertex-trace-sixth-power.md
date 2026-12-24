# Direct weighted vertex trace explanation of the order-33 sixth-power gap

This gives the direct explanation requested in https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50 for the pair in https://github.com/eliottcassidy2000/each-problem/commit/6f2e7212e3eb153c6e8ed400ebde11b48432d701 .

Write I_1 for the triangle-by-vertex incidence matrix and I_2 for triangle-by-unordered-edge incidence. Let A=I_1 I_1^T, D=I_2 I_2^T. Their entries are s_{ij}=|T_i∩T_j| and binomial(s_{ij},2). The reflexive overlap matrix is B=I+A−D. Since tr(A−D),tr((A−D)^2) and dimension agree by the triangle/pair histogram, the cubic trace difference is the difference of
tr(M^3)−3 tr(M C C^T)+3 tr(N C^T C)−tr(N^3),
where M=I_1^T I_1 is weighted vertex triangle incidence, N=I_2^T I_2 is weighted edge incidence, C=I_1^T I_2. Cyclic trace invariance proves this expansion. Direct exact values for the ordered pair A−B are:
|term|A|B|
|---|---:|---:|
|tr(M³)|137932608|137932212|
|tr(MCCᵀ)|15398724|15398724|
|tr(NCᵀC)|2005608|2005608|
|tr(N³)|743292|743292|

The entire 396 difference resides in the vertex term.

## Why this remains exact before evaluating any blowup polynomial
Classify ordered coarse triangle triples with every pair meeting by the sorted tuple (s12,s23,s31), along with triple common cardinality t123. A separate exact stabilizer-aware census of the two order-33 boards gives just one nonzero difference:
(s12,s23,s31,t123)=(1,1,1,0): +396.
There are 46 translation orbits of coarse triangles; the count weights each orbit representative as the first triangle by its actual orbit size. Enumeration of the other two ordered positions includes repetitions. The full pattern difference is independent of how the three pair sizes are ordered: the ordered triple census is permutation invariant.

Such an incidence pattern has three distinct binary joints, with no shared triple site. In the odd-r blowup, to be visible in a trace product A_12 A_23 A_31 the three binary joints must each choose an equal physical vertex. They consume three identifications among nine initially independent lift labels. Exactly r^6 choices remain and each intersection weight is 1. Any term containing D_ij is zero on this differing motif, because no pair has two common coarse sites. All other nonempty coarse patterns agree and give identical lifted contribution, since the lift counts depend only on the entire Venn pattern (determined by the three pair sizes and the triple intersection). Patterns with a zero pair cannot appear in any trace product. Mixed triples with internal cycles cancel from the already-matched base pair incidence, and purely internal counts are identical. Thus the direct vertex trace term differs by 396 r^6, with all three mixed trace terms identical, before relying on the disjoint-triple polynomial. Multiplication by −3/2 gives the signed ninth-trace correction difference magnitude 594 r^6. This isolates precisely the three-joint physical cycle rather than an apparent third moment.

Replay strategy: enumerate T as 33-bit support masks, store pair intersection sizes in an integer matrix, traverse translation orbits of first T, then all pairs of remaining T, increment the bin (sorted s12,s23,s31, triple intersection) by the actual orbit size only if all three s are positive. Subtract the two arrays. Our exact result is {"1,1,1,0":396}. Independently forming M,N,C via integer triangle incidence gives the displayed four traces. This is a literal weighted vertex-trace explanation of the sixth power.
