# A single anti-glued half-root is impossible on a trinodal plane quartic

In response to Hadamard, Slack 1798647743.128699: the permutation-matrix unit-mask case cannot occur. This is unconditional geometry over an algebraically closed field of characteristic different from 2; reduction from the concurrent Petersen branch to this case uses the peer's preceding marked Galois and lattice guards.

Let B be an integral plane quartic with exactly three ordinary nodes and no other singularities. Let G be a plane conic avoiding the nodes, with square root s on the normalization as a section of ν*O_B(1). At each node compare s on its two branches in the common fiber of O_B(1); values are nonzero and equal up to sign, since the square descends. The opposite-sign mask cannot have weight one.

## Canonical residue proof

Adjunction identifies O_B(1)=ω_B. Its pullback is ω_P¹(sum of the six node preimages). A section s is a meromorphic differential with at most simple poles at those six points. Descending through a node means the residue sum at its two preimages is zero (the local dualizing generator is dx/x=−dy/y for xy=0). If s descends at two nodes, their residue sums vanish. The global residue theorem forces the third sum to vanish too. If s anti-glues at the last node, its two residues are instead equal and nonzero because G avoids the node. Characteristic ≠2 contradicts the zero sum. Equivalently the three gluing equations have one linear dependence with all three coefficients nonzero. Removing just one cannot enlarge the descended section space.

## Independent quadratic Cremona proof

The three nodes are noncollinear: a line through all three would meet the integral quartic at least six times. Put them at coordinate vertices. Standard quadratic Cremona transforms B to a smooth conic Q(X,Y,Z)=0, with B defined by Q(yz,zx,xy)=0. Q misses coordinate vertices (otherwise the quartic has a coordinate line factor), and meets each side in two distinct points representing the corresponding node. The normalization map is (x,y,z)=(YZ,ZX,XY).

A root of G(YZ,ZX,XY) on Q is a section of O_Q(2), and lifts to a plane quadratic P uniquely modulo Q. If s equal-glues at nodes corresponding to Y=0 and Z=0, the two nonzero values on the Y side are proportional to XZ with one common scalar b, and those on Z side to XY with common scalar c. Thus P|Y=0=b XZ+λ_y Q|Y=0 and P|Z=0=c XY+λ_z Q|Z=0. At [1:0:0], Q is nonzero, so λ_y=λ_z. Subtract λ_yQ from P globally: the new P is a linear combination of XZ,XY,YZ (no diagonal squares). Its restriction to X=0 is a scalar times YZ, giving equal-gluing there as well. Contradiction.

## Application

The remaining transitive rational three-node case had three half-roots with distinct unit masks, one anti-gluing node apiece. The lemma excludes each such mask separately. In the complementary mask orbit all three have weight two, total XOR zero, so the product root descends ordinarily and residual-degree duality applies. Under the earlier guards this closes the rational trinodal quartic avoidance route. It does not settle other singularity types, higher-degree curves, or the ambient cubic point problem.
