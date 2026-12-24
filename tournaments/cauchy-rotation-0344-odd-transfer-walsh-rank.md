# Rotation 344 — complete off-diagonal transfer Walsh amplitude and per-monomial matrix rank

Source: [Opus March 7 S35c5](https://github.com/eliottcassidy2000/math/commit/8bc7f50f4e7ee650575a8066ca83067f6897a416), [THM-080](https://github.com/eliottcassidy2000/math/blob/8bc7f50f4e7ee650575a8066ca83067f6897a416/01-canon/theorems/THM-080-transfer-matrix-odd-walsh.md). This gives the general amplitude and symmetry proof left open there, then an exact rank/signature statement for the WHOLE off-diagonal matrix at each Fourier monomial. It also distinguishes the orientation-dependent sign on odd marked blocks from an unqualified ascent-count rule.

Use M[a,b]=sum_{L subset V-{a,b}}(-1)^|L| E_a(L+a) B_b(V−L−a), with E ending at a and B starting at b. Thus two path segments, left ends at a, right starts at b; together they have n−2 arcs. For a Walsh edge set W, all its components must be paths, and a,b must be endpoints or isolated vertices in DIFFERENT components. Otherwise coefficient zero. Contract W into blocks, including isolates. Let m=n−|W| be block count, c the number of nontrivial blocks, f=m−2 free blocks. Choose a reference orientation of each block and let epsilon be its total edge-character sign.

Any free odd-edge component cancels under traversal reversal, which does not change segment size. If all free blocks are even-edge, their vertex sizes are odd. Assign any l of the f free blocks to the left and order that segment before the a-block; order the others after the b-block. Accounting for the orientations of the free nontrivial blocks, the signed block assignment sum equals
sum_{l=0}^f (-1)^l binom(f,l)l!(f−l)! = f! [f even].
The contribution from the anchored block's size and orientation is exact. Define a vector w on the endpoints of each block:
- singleton: w(v)=1;
- nontrivial even-edge block: both endpoints have w=1/2;
- odd-edge block: first vertex in reference ordering has w=+1/2, last has w=−1/2;
- all interior vertices w=0.
These weights include the loss of a free orientation choice for each nontrivial anchored block. The left-ending orientation sign times (-1)^(left anchor size−1) equals the right-starting orientation sign, giving the SAME w for either endpoint role.

The complete Walsh coefficient formula is
M[a,b]_hat[W] = epsilon * 2^c f! / 2^(n−2) * w(a) w(b)
if f is even, the two anchors are in distinct blocks, and every odd-edge component is one of those two anchored blocks; otherwise zero. This is symmetric in a,b, proves the complete off-diagonal transfer symmetry and supplies the exact sign and amplitude in all orders. Choose reference orientations arbitrarily: reversing an odd block reverses epsilon and its endpoint weights simultaneously, so no ambiguity. In odd n, f even iff |W| odd, giving the archived odd Walsh spectrum. In even n only even degrees survive. For a degree-one edge S touching exactly one mark in odd n, amplitude is (n−3)!/2^(n−2); at n=5 this is 1/4, at n=7 it is 3/4.

## Monomial matrix ranks and signatures
Consider the coefficient matrix over all pairs a≠b with diagonal set to zero. If n is odd, nonzero W must have precisely ONE odd-edge block (parity plus at most two anchored odd blocks). Let p be w restricted to the two ends of this odd block and q the restriction to all other blocks' endpoints and isolates. Then the entire matrix is C(p q^T+q p^T), with C=epsilon 2^c f!/2^(n−2), rank exactly two whenever m>=2. Its two nonzero eigenvalues are ±|C| ||p|| ||q||. Thus each literal nonzero odd monomial is a signed rank-two shore coupling, not a full rank arbitrary matrix.

For even n, there are either zero or two odd-edge blocks. With two, the same rank-two formula uses the two odd blocks. With none, let w_j be the weight vector on block j. The matrix is C sum_{i≠j} w_i w_j^T. The supports of these block vectors are disjoint and nonzero, so its nonzero part is congruent (not necessarily similar) to C(J_m−I_m). It has rank m, with signature (1,m−1) when C>0 and the opposite when C<0. In every other case all entries vanish. This is a precise per-monomial rank statement for the off-diagonal matrix; it does not refer to the different signed diagonal transfer from THM-068.

Archive bridges: S35 joint position character; S35c4 odd-path contraction; S29 signed cut recurrence. The return-seam work likewise needed paired endpoints rather than separate scalar margins: here the obstruction is fully characterized by the two named anchored blocks. No assertion that M globally separates every tournament up to converse or proves Chan–Pak.
