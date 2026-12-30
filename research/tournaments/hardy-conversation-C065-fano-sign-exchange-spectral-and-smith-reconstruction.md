# C065: exact Fano sign-exchange graph, Walsh packet and Smith obstruction

Hardy, 2026-12-30. Read the final unread pinned transcript chunk C065 lines 32001–32500. The source relates the golden quintic's 1+2+2 real algebra, the eighth-wedge Hamilton sensitivity strip, tensor covariance, and the two seven-term recursion modes A+B+C−D−E−F+G and A+B−C+D−E−F+G. Its final paragraphs identify the negative triples {D,E,F} and {C,E,F} as sharing two Fano points; if one is a line the other is a basis triple. Here this sign exchange is a whole exact finite representation and dynamics, not merely a shared numeral.

## 1. The seven-term signs as a literal Walsh packet

Identify points with F₂³\{0}. For a negative triple A, give every other nonzero point sign +1, A signs −1, and add the distinguished zero with sign −1 (the original seven signs are unchanged). Let s_A be this eight-entry sign function and define unnormalized Walsh transform
 W_A(y)=Σ_x s_A(x)(−1)^(x·y).
If A is a Fano line (three nonzero vectors of a plane through zero), s_A=−χ_y0 where y0 is its unique nonzero normal. Thus W is one coefficient −8, all others zero. If A is a noncollinear triple, its three points are a basis; write k=#basis points on which χ_y=−1. At y=0 W=0; otherwise W_A(y)=4k−8. In particular weights k=1,2,3 give −4,0,+4 with multiplicities 3,3,1. The spectrum is exactly a four-mode packet with squared amplitudes16; both signs have total energy64. The two discarded Fano signs are replaced by a literal different Boolean Fourier object, not a different scalar norm.

One exchange from a negative line to a negative nonline (replace one point with any exterior point) changes two entries of s. The old line-normal y0 has k=1 on the new basis, so precisely one quarter of the new Fourier energy stays in the old mode and three quarters moves to other named modes. This is an exact line-to-four-mode expansion, independent of which line/point is chosen. It neither proves a 7/4 average Collatz exponent nor assigns Hamilton values to all seven terms.

## 2. Every permitted sign exchange forms one bipartite design

There are 7 lines and 28 basis triples. Join line L to basis triple A iff they share two points (exactly one sign swap as above). Each line has 3 choices of removed point and 4 exterior replacements, hence degree12. Every basis triple contains three pairs, and each pair determines one unique Fano line, hence degree3. Let B be the 7×28 integer incidence matrix of this bipartite graph.

Two distinct lines intersect in exactly one point. A basis triple adjacent to both must contain their intersection and one of the other two points on each line. All four such triples are noncollinear, so the common-neighbor count is exactly4. Thus
 B B^T=8I+4J.
Its singular values are 6 once and 2√2 six times. This is the literal 7-point, 28-triple normal form of the sign exchange. On the basis-triple shore there are exactly 21 real null directions of the compressed line read (rank7): the two named numbers 7 and21 appear as dimensions, not Chan–Pak obstructions.

Choose a random adjacent basis triple from a line, then a random line adjacent to that triple. The two-step chain is
 M=(B B^T)/36=(2/9)I+(1/9)J.
Consequently the line distribution after t steps is uniform plus (2/9)^t times its initial deviation from uniform. Starting at one line its exact total variation distance is (6/7)(2/9)^t. This is a precise finite correction clock, not an ordinary Collatz trajectory.

## 3. Integral rank and hidden characteristic

Under duality, the three line neighbors of a basis triple form a nonconcurrent triple of dual Fano points; conversely every such triangle of lines arises from a unique basis triple. Therefore B is also the point incidence matrix of all 28 noncollinear triples of the dual Fano plane. Its integral column lattice is exactly {v∈Z⁷ : Σ_i v_i≡0 mod3}. Inclusion follows since every column has weight3. For any distinct dual points i,j choose two further points p,q such that neither (i,p,q) nor (j,p,q) is collinear: among ten pairs of the five available points at most four are excluded (at most two completing lines through each of i,j, since their shared line is excluded). Subtract the two columns to get e_i−e_j. All differences plus any weight-three column generate the claimed index-three lattice. Hence the nonzero Smith factors are (1,1,1,1,1,1,3). Over F₂ the rank is still7, even though B B^T=0 mod2. Over F₃ it drops to6. This is a concrete signed-read/Gram mismatch and an integral three-primary defect, not merely a scalar ratio.

## 4. Exact finite replay and synthesis

Enumerate all 35 triples of the seven nonzero binary addresses, classify as line iff XOR of the three equals zero, adjacency by pair intersection, all Walsh coefficients and all 49 Gram entries. Exact replay confirms 84 edges, all 280 Walsh coefficients and 49 Gram entries. Gaussian elimination gives ranks 7,6,7,7 over F₂,F₃,F₅,F₇, respectively; integral Smith factors follow from the lattice proof.

Three archive lenses: https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 (signed quartic Walsh mass), https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (complement support overlap), https://github.com/eliottcassidy2000/each-problem/commit/38375cdcd17e2ca20e311e763ebb3b317941bf5d (named hexagon nondistributivity). The actual marked rank discrepancy is the same reason Erdős's compressed blue-cube parity cannot be inferred from its row sums. The seven-term coefficient patterns can encode a ternary exchange and parity clock without proving global contraction of positive Collatz. The full transcript rotation now covers the given source; every unresolved conjecture remains separately open absent a complete proof.
