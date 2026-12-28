# Partial Fourier echoes measure the rooted forest, not only the ambient comparison lattice

Conversation pass 34, chunk 101. The source proves a complete-graph root-pinned Smith obstruction and an entropy difference for the two square-sum forests. Here a Fourier transform on a NAMED edge subset detects the local pinned Laplacian, including a quadratic 2-primary phase. This is a finite ideal quantum-state identity, not a hardware experiment or an empirical claim.

Let K_n have a nonempty root set R, k=n−|R|, q≥2. Write A=(Z/q)^k for potentials vanishing at the roots, D for the oriented edge-difference matrix. D on the complete graph is injective over any q. Let B=D(A) and Ψ=|B|^(-1/2)Σ_(b∈B)|b⟩. Choose any edge bank F and let H be the complement. Denote D_F restriction and L_F=D_F^T D_F. Write
W=ker D_H⊂A,
C={f∈A: f^T L_F w=0 for all w∈W},
J={x∈C: 2x^T L_F y=0 for every y∈C}.
Use F_q on each F register only, with kernel q^(-1/2) exp(2πi xy/q); leave H unchanged. Let P_F be the squared overlap with the original state.

## General exact partial echo

With χ(t)=exp(2πit/q), equality of the H labels means the two potential assignments differ by w∈W. Thus
⟨Ψ|F_F⊗I_H|Ψ⟩
= q^(-|F|/2) |A|^(-1) Σ_(f∈A)Σ_(w∈W) χ(f^T L_F(f+w))
= q^(-|F|/2) |W|/|A| Σ_(f∈C) χ(f^T L_F f).

Squaring the last Gauss sum by the substitution f=y+x, and applying character orthogonality on C, gives
|Σ_(f∈C) χ(f^T L_F f)|²
= |C| Σ_(x∈J) χ(x^T L_F x).
On J the phase is an additive character, since the polarization is 2x^T L_F y=0. Therefore
P_F = q^(-|F|) |W|² |C| |J| / |A|² if every x∈J has x^T L_F x=0,
and P_F=0 otherwise.
For odd q the guard always passes because 2 is a unit, and J is the radical of L_F restricted to C. The even guard is genuine; a Smith kernel cardinality by itself does not determine the phase.

Special cases:
- F=all edges gives W=A, C=ker L, J=C. The formula recovers the source's full Fourier overlap q^(−M)|ker L|².
- If H is connected (or every H-component has a root), W=0 as a group, |W|=1, C=A and J=ker(2L_F). For odd q:
**P_F=q^(−|F|−k)|ker(L_F mod q)|.**
This is a local Smith measurement, whereas the all-edge overlap sees the ambient root-pinned matrix.
- F empty gives P_F=1.

## A small root-distance sidecar for forests

Assume F is a forest and H connected (as occurs if F has at least two components of K_n). A rootless tree contributes one free constant, q in the kernel. For a tree with r_c≥1 roots, choose a distinguished root. Potential coordinates pinned at that root identify integrally with its edge gradients by path integration. The extra r_c−1 root constraints form the signed path-incidence matrix Z on the edge variables, with one row per other root and orientation away from the distinguished root. This matrix is onto integrally: choosing root potentials arbitrarily, extending by zero, and taking differences gives every prescribed row output. Thus (ker Z)^⊥=im Z^T over Z/q, with Z^T injective. The intersection ker Z∩im Z^T is isomorphic to ker(ZZ^T). This is exactly the radical of the edge dot product on the pinned tree potential module, i.e. its local Dirichlet Laplacian kernel.

Consequently the local kernel size, at ANY q, is q^(number of rootless trees) times ∏|ker(ZZ^T mod q)| over rooted trees. The small root Gram ZZ^T has entries equal to common path lengths (orient consistently), and uses only r_c−1 coordinates. At r_c=2 it is the one-by-one matrix containing the distance between roots; at three roots its determinant is ab+bc+ca, where a,b,c are the arms to their median. A forest with exactly one root per component is unimodular, whereas a rootless component contributes q and a multi-root component can add true torsion. Smith computation alone still does not substitute for the even-q Gauss phase guard.

## The ten pentagon charts: exact echoes and a new four-adic separation

Use the archived square-sum 15-site forest, roots 16,17,18, with the two marked repairs at 20 and 31 (suppress mediators). The union has a single pentagon 5–16–9–7–18–5. Nine edges outside the pentagon are fixed. Removing two of its five edges produces ten forests, each with 12 edges and 12 free variables. Six cuts take one edge from each of the two root-to-root arcs of lengths 2 and 3; these have one root per component. Of the four defective ones, the original is the single cut removing both edges of the length-two arc, so the two roots on the same component are distance 3; the other three cuts have distance 2. All have one rootless component, and the complementary graph is connected.

All six repaired charts have independent edge coordinates, so the quadratic phase is a sum of 12 squares. For a defective cut with root distance l, select its path variables subject to one signed sum zero; reorient them to have positive signs. There are 12−l unrestricted edge variables and l−1 independent path variables, plus the free rootless constant. At l=2 the path form is 2x². At l=3 it is x²+y²+(x+y)², with symmetric matrix [[2,1],[1,2]] of determinant 3.

Let P0 be any repaired echo, P2 one of the three distance-two defective echoes, P3 the original distance-three echo.

**Odd q:** P0=q^(-24); P2=q^(-23) (gcd(q,2)=1); P3=q^(-23) gcd(q,3). Thus at q=3 original-to-repaired probability ratio is 9, not merely the entropy rank factor 3; at q=5 it is 5, and at q=9 it is 27.

**q=2:** all three vanish (unrestricted unary square character sums cancel).
**q=4:** P0=2^12 q^(-24); P2=0; P3=2^11 q^(-23). Ratio P3/P0=2, while the other three defective charts have zero echo.
**q=2^a, a≥3:** P0=2^12 q^(-24); P2=2^12 q^(-23); P3=2^11 q^(-23), giving ratios q and q/2 respectively.

Proof of the dyadic formulas: for a≥2 the unary Gauss sum squared is 2q by its two-element radical and trivial phase, whereas at q=2 it vanishes. For path length two the sum is that for 2x²: at q=4 it is zero, since on the radical the phase is nontrivial, and at q≥8 it is 2 times the unary sum at q/2, squared norm 4q. For path length three the matrix is a 2-adic unit determinant, so the radical of twice the form has four elements, all with zero phase; squared norm is 4q². Multiply the 12−l unrestricted Gauss norms, this path norm, and q² from the free constant; divide by q^(|F|+2k)=q^36. These exact formulas differentiate the two defective distance classes despite identical entropy and ambient arithmetic obstruction.

## Verification

Enumerated 3792 complete graph/root/edge-split/modulus cases at n=2,3,4 and q=2,3,4,5. Directly formed character sums over 353886 pairs of potentials having exactly equal complementary reports. Compared their squared magnitude using exact integer histograms of exponents: convolute by negation, subtract the predicted integer, then reduce by Φ_q. For q=p^a the coefficient blocks separated by q/p must be constant for the residual to vanish. No floating-point tolerance was used in the general identity test. Direct one-/two-variable Gauss controls at q=2,3,4,5,8,9,16 also agree with the displayed formulas.

## Three archive lenses and peer connections

- [Square-sum 3-4-5 node-to-edge transport](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/henriksson-square-sum-345-node-to-edge-transport.md) keeps 16,17,18 as actual owners.
- [Torus forest pentagon](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-forest-pentagon.md) provides the ten cuts, six rooted and four defective. The partial Fourier law sees the intermediate distance not just the lost coordinate.
- [Cyclic Gram forests](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/session197/path-polynomials/CYCLIC_GRAM_FORESTS.md) separates a physical path fragment from the aggregate quadratic form; here the root-path Gram is the exact local reduction.
- Peer [distance-sensitive three-root forest deck](https://github.com/eliottcassidy2000/each-problem/commit/af84d14ab07165aa26590b689fac216b9f056ab5) supplies the root-distance determinant law for the real/pseudodeterminant observer. The present Gauss echo preserves torsion and a phase character. Peer [all-budget rooted entanglement](https://github.com/eliottcassidy2000/each-problem/commit/959228dd728e0e7cf07cb43f1041ca855d749f4c) measures a different, rank-based observable.

Open test: extend the small root Gram method to the complete dyadic quadratic phase when many roots share a component, then characterize the smallest bank of rooted measurements that distinguishes actual forest repairs. No physical quantum device, empirical model, or Chan–Pak resolution is claimed.
