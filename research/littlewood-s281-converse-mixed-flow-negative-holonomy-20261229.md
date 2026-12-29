# S281: converse subflow is not flat, and its exact sheet memory

Source: [S281 complement symmetry and flatness claim](https://github.com/eliottcassidy2000/math/commit/950405800c2c5e2b5ab8d065555085f752271253). Work in the fixed-spine chart and its resampled class walk. A bit mask reverses nonconsecutive arcs of the forward tournament, the bit order is lex on pairs (i,j), 0≤i<j<n, j−i≥2. Canonical class name is the least mask representing it after relabeling by a directed Hamilton path. Let W(A,B) count ordered chart mask/free-tile flips from class A to B.

## Exact symmetry; failed flatness

True converse on chart masks is the reflection (i,j)↦(n−1−j,n−1−i), obtained by reversing the spine order after taking converse. It commutes with the marked cube edges up to permutation of tile labels. Thus W(A,B)=W(A^c,B^c) and W(A,B^c)=W(A^c,B); also W(A,B)=W(B,A) by reversal involution. A self-converse class S has W(S,A)=W(S,A^c). These identities are exact for every n.

For two distinct non-self-converse merged classes, the ordered subflow is [[a,b],[b,a]] with nonnegative integers a,b. The stronger archived assertion that at least one entry a,b vanishes is false already at n=6.

- n=6: reps A=9, A^c=11, B=10, B^c=13. Subflow [[8,14],[14,8]]. Direct witness word 65→67 flipping 03; crossed witness 9→13 flipping 04. Each source and target mask canonicalizes to the claimed class. The two other entries are their converse reflections.
- n=7: A=53, A^c=183, B=182, B^c=309. Subflow [[37,43],[43,37]]. Direct witness 53→4149 flipping 35; crossed witness 53→309 flipping 16.

For exact enumeration, the following census counts unordered *distinct* pairs of NS merged nodes with both entries positive (mixed) or exactly one positive (pure). It excludes loops:
n=4: classes 4, mixed 0, pure 0.
n=5: classes 12, mixed 0, pure 1.
n=6: classes 56, mixed 6, pure 79.
n=7: classes 456, mixed 7, pure 1392.

There are also pure-edge negative holonomy triangles, so even restricting to pure edges does not give flatness:
- n=6 representatives (2,1,9) with converses (256,512,11). The direct/cross counts in cyclic order are (2,0),(3,0),(0,5).
- n=7 representatives (2,1,8193) with converses (8192,16384,16386), counts (2,0),(1,0),(0,5).
These three edges force a lift from a sheet to its opposite after returning to the same base class. Changing the arbitrary choice of representatives changes signs on incident edges but preserves the product around the triangle. The mixed pair failure and the pure holonomy failure are different obstructions.

Both parity seeds give mixed pairs at *every n≥6*. For r≥0 symmetrically pad each tournament X by TT_r→X→TT_r, where TT_r is the transitive r-tournament and the arrows are ordered joins. This commutes with converse, up to the evident exchange of the two end blocks (each transitive block is self-converse). It injects on tournament isomorphism classes: from the ordered strongly connected component word delete r leading and r trailing singleton components, recovering exactly X. Hence the four classes in each mixed witness remain distinct in their respective pairs. Pad each Hamilton word by leading and trailing directed transitive paths. The original marked free-tile flips still yield the direct and crossed edges. The negative lifted closed walks persist by the same argument, though we do not assert all padded edges are still pure.

## Sheet transport and exact conditional memory

The resampled class walk has transition P(A,B)=W(A,B)/(b_chart F(A)), where F(A) is class chart fiber size and b_chart=binom(n−1,2). Converse preserves F, so the merged quotient is a genuine Markov lumping. Conditional on any allowed sequence of merged class states, a known sheet at an NS source transitions across an NS→NS step by the binary symmetric kernel
[[a,b],[b,a]]/(a+b).
The contrast eigenvalue is β=(a−b)/(a+b). Conditional probabilities here use a,b for that particular base step; row sums to the prescribed next base state do not depend on source sheet, so conditioning on the full future itinerary introduces no additional sheet bias. If the entire itinerary is NS-only, the final signed contrast starting from a known sheet is the product of edge β factors, and its total variation distance from fair is
`(1/2)·product |β_i|`.
If the itinerary enters a self-converse state and later exits to NS, the outgoing sheets balance exactly and the old sign is forgotten. This follows from the SC→NS identity, then preservation of the fair law at subsequent steps. Pure edge β=±1 preserves the bit (perhaps deterministically reverses it), whereas genuinely mixed edges contract it. In the two mixed witness blocks above β=−3/11 at n6 and −3/40 at n7, giving the exact named single-step contrast and opposite signs; returning across the same edge multiplies by 9/121 or 9/1600 respectively. Thus neither deterministic holonomy nor stochastic memory can be read from the unsigned total edge weight alone.

## Reproduction

For each n=4..7, initialize class index array C of length 2^{binom(n−1,2)} to −1. In increasing mask order, at any unset mask x enumerate all directed Hamilton paths of T_x; each path p gives the mask y with bit(i,j)=1 iff p[j] beats p[i], then set C[y]=x. This is the exact equivalence class by the fixed-spine fiber argument. For each x and each bit k increment W[C[x],C[x xor 2^k]]. Class converse is C[reflection(x)]. For each pair of representatives a<a^c,b<b^c with a<b, count whether W[a,b],W[a,b^c] are both positive or exactly one. This uses every chart word and every physical free tile; no characteristic-polynomial numerics. Independently replayed all four orders.

Three cross-lenses: [converse reflection on spine](https://github.com/eliottcassidy2000/proven-conjectures/commit/8809d08dab6824d5ed055fe9e738bd5f93a3452b), [persistent alphabet versus resampling](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c), and [actual stationary edge-flow density](https://github.com/eliottcassidy2000/proven-conjectures/commit/60637ee2dbf3017e62ba213964643cad92a4d7f2). The nine-clock named partner memory is an analogous one-bit contrast, but this is a literal conditional kernel on the class-resampled tournament process. No claim about the persistent fixed-spine class sequence being Markov, nor about the symmetry of an arbitrary tile-bit complement.
