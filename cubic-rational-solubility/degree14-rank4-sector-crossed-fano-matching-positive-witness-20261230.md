# Rank-four half-even contact sector closes by crossed matchings and the Fano Singer group

30 December 2026. Positive primitive-recursive witness on the rank-four half-even sector of the exact fourteen ordinary-node full-span branch. Uses [rank-four reciprocity/global Fano incidence](https://github.com/eliottcassidy2000/each-problem/commit/19920df77e173a190cc98bf8a9db0322dc863267), [skew paired secants](https://github.com/eliottcassidy2000/each-problem/commit/19db0126767f8792ae34aac659f3684c41d6b00c), and the reviewed [degree-seven singular-orbit interpolation](https://github.com/eliottcassidy2000/proven-conjectures/commit/bd4bd4aa264b0833c11143a600198f0d3401c3aa).

## Theorem

If at least one of the seven global half-even hyperplanes has rank-four symmetroid map, the degree-fourteen node field has a quadratic subfield, hence the cubic fourfold has a rational point with the already-priced primitive-recursive decoder. This closes that remaining contact degeneration; the rank-five-only sector is not covered.

### 1. Two matchings on the eight nodes

Fix a rank-four hyperplane H. Its singular locus is four contact lines meeting at their common host R, each with exactly two original nodes, R not a node. Thus its eight nodes have two matchings: the four actual canonical pairs N, and the four contact-line pairs M. Each original canonical paired line is skew to each other canonical paired line. Consequently at most ONE contact pair could coincide with a canonical pair.

From the global Fano incidence, each H contains four canonical pairs, and for every two of these four pairs, exactly one other hyperplane H' contains precisely those two pairs among H's four. Indeed a given pair of canonical lines belongs to two hyperplanes by the complement-Fano 2-(7,4,2) design. Therefore for each choice of two canonical pairs, their four nodes are exactly H∩H' among these eight.

Two possibilities:
- R in H'. Any contact line through R that contributes a node to H' must be wholly contained in H'. Therefore the four selected nodes are the union of two contact pairs.
- R not in H'. Each contact line meets H' in at most one point, and four selected nodes force one from each contact line.

Contract the canonical matching N to four vertices. The contact matching M gives a 2-regular multigraph on these four vertices, allowing loops (each loop consumes both half-edges of that canonical pair). The preceding dichotomy says every 2-vertex cut has either zero or four crossing contact edges, NEVER two. A loop cannot coexist with a vertex having nonloop edges: the two-vertex cut selecting that loop and the nonloop vertex has exactly two crossing edges (all nonloop edges at the latter leave the cut). As at most one loop is allowed by skewness, there are no loops. A loopless 2-regular multigraph on four vertices is either a four-cycle or two disjoint double edges. The four-cycle has an adjacent two-vertex cut with two crossing edges, excluded. Thus the contact matching connects the four canonical pairs in two disjoint double-edge components.

This gives an intrinsic unordered split of the four canonical pair labels on H into TWO TWO-ELEMENT SUBSETS. It is a physical crossed matching, not a claim that the contact pairs equal the K3 partners.

### 2. Such a split forces a point on the complementary Fano line

In the Fano plane of seven canonical pair labels, each H is the complement of one of the seven Fano triples. Identify the unique Fano plane with F2³ minus zero; its lines are triples a,b,a+b. The complement of a line is a four-point affine coset of its 2-dimensional span. Every unordered partition of those four points into two pairs has the same nonzero vector d for the sum of each pair, and d lies on the complementary Fano line. (The sum of all four points is zero, and their pair sums are in the excluded 2-space.) Conversely each of its three points gives exactly one such partition. The construction is canonical and preserved by every automorphism of the Fano plane.

Our transitive Galois group on seven pair labels acts on the Fano plane and contains a 7-cycle (order divisible by 7, hence Cauchy). A 7-cycle is transitive on the seven Fano lines as well, since no 3-element subset can be invariant. Rank-four is an intrinsic property of the hyperplane cubic section (it is a cone over the 4-node cubic surface; the common kernel is R). Thus if one H is rank-four, all seven are. The crossed matching then gives an equivariant selection of a point on each Fano line. It is a bijection: its image is a nonempty invariant subset of the transitive seven-point set, and source and target have size7.

Let G_7 be the image on seven pairs. The equivariant bijection forces a point stabilizer to preserve its assigned line, so cannot act transitively on the other six points; hence G_7 is not 2-transitive. By Burnside's prime-degree theorem (transitive group of prime degree either 2-transitive or a subgroup of AGL(1,p)), G_7 lies in AGL(1,7), with cyclic point stabilizer order dividing6. In the Fano automorphism group GL3(2), an involution has three fixed nonzero vectors (rank(A-I)=1 since (A-I)^2=0), whereas an affine involution on F7 has exactly one. Thus the stabilizer has no order two. An order-three element of GL3(2) has exactly one fixed nonzero vector (its nontrivial irreducible summand is 2-dimensional). If it fixed a point and preserved that point's assigned incident line, on that three-point line it would fix all three points, contradiction. Thus the point stabilizer has no order three either. It is trivial, and G_7=C7.

Citation for the standard prime-degree group theorem: [Burnside's theorem in Dixon–Mortimer, Permutation Groups, Theorem 3.5B]; the only group-theoretic ingredients used beyond it are the explicit elementary fixed-vector facts above. One can instead use the known normalizer C7:C3 of a Singer cycle in GL3(2) and the same incident-point exclusion.

### 3. Crossed matching bank kills all nonconstant pair swaps

Let G_14 be the actual Galois action on the fourteen nodes (the Galois group of their normal closure acts faithfully). Its kernel over G_7 embeds into (C2)^7, by swapping independently the two endpoints of each named canonical pair. Each rank-four H contains two double-edge components as above, so these pair labels are linked by the physical contact matching. Swapping one canonical pair alone and not the other would change that contact matching, impossible for an element fixing all canonical pair labels and therefore all H. Thus the two bits on every linked pair of labels must be equal.

Build the undirected graph on the seven canonical pairs with the two marked links from each rank-four H. It is nonempty and invariant under the transitive action. Its connected components have equal sizes dividing 7. Since there is an edge it must be connected. Consequently all seven swap bits in the kernel are equal; kernel has order at most two. Since G_14 acts transitively on the fourteen actual nodes and maps to a group of order seven, its order is divisible by fourteen. Thus kernel has order two, G_14 has order14, and its point stabilizer is trivial.

Its Sylow7 subgroup is unique (number divides2 and ≡1 mod7), so the degree-14 residue field itself is Galois and contains the fixed field of that subgroup of degree two over Q. Over this quadratic subfield, either of the degree-seven singular orbits supplies a rational point of X by the previously established single-top-coefficient interpolation of a seven-point field (or if the coordinate span drops, an even easier branch). This point descends to Q by the quadratic secant rule. All field factoring, linear interpolation and line operations are bounded/PR. Given the literal input node field, the quadratic subfield can be found by bounded exact number-field subfield arithmetic or by the fixed degree automorphism enumeration of the degree14 field. Therefore the positive witness is genuinely priced, not merely a zero-cycle congruence.

## Scope

This is an unconditional deduction under the exact fourteen ordinary-node full-span and canonical K3 half-even hypotheses already established, for the ENTIRE rank-four-contact branch. It uses the actual intersection design and skewness, not a random Fano label. The all-rank-five branch may have a larger Galois group and no crossed contact matching. The weighted rank-six Fano-complement cubic in that sector still needs a rational seed. No unrestricted cubic PR or Chan–Pak conclusion.
