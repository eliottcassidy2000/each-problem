# Weighted rooted relational quantum states: persistent connectivity versus arithmetic Smith depth

Corpus pass C097, lines 38401–38800, coverage 27/120. The corpus proves the rooted forest entanglement formula, a pinned Laplacian Smith formula, and a Fourier overlap recovering prime-power elementary divisors. This extends the relation to **arbitrary weighted edge subsets**, and shows exactly why the two quantum reads cannot replace one another.

## 1. General entanglement law for any finite additive group code

Let B be a subgroup of X×Y, with X,Y finite abelian groups representing the two registers. The normalized coherent state is |B> = |B|^(-1/2) Σ_{b∈B}|b>. Put B_X={x:(x,0)∈B}, B_Y={y:(0,y)∈B}. Pick representatives (x_i,y_i) of B/(B_X×B_Y). Then each term in the Schmidt decomposition is the product of uniform coset states on x_i+B_X and y_i+B_Y. Distinct representatives yield disjoint cosets on both sides: if x_i−x_j∈B_X, subtract that pure X element from the difference in B; its pure Y part must belong to B_Y. Thus these vectors are orthonormal on both sides. The exact Schmidt rank is
[
\frac{|B|}{|B_X||B_Y|}=\frac{|\pi_X B|\,|\pi_Y B|}{|B|},
]
all coefficients equal. Every Rényi entropy (including min-entropy) is the base-two log of that rank. No field or freeness assumption is used in this step.

## 2. Every prime-power weighted-graph entropy is a connectivity persistence sum

Let G be any finite graph with oriented edges and nonempty root set R. Use k=n-|R| free vertices and edge map
[
(D_w f)_e=w_e(f_j-f_i)
]
over Z/p^a, with f=0 at the marked roots and integral weights w_e. Let E=A⊔B be any edge bipartition; cycles on either side are allowed. Let K_H(a) be the kernel of the map restricted to H⊆E. For 1<=t<=a, define H_t as the subgraph on all vertices containing those edges of H with v_p(w_e)<=a−t (zero weights have infinite valuation). Let u_R(H_t) count connected components containing no root, including isolated vertices.

Then
[
\log_p |K_H(a)|=\sum_{t=1}^a u_R(H_t).
]
Proof: a weighted-edge equality says f_i=f_j mod p^(a-v_p(w_e)) when the valuation is below a. Equivalently their first t base-p digits agree for every t up to that exponent. At each literal digit t choose an arbitrary common digit on every rootless component of H_t, and zero on rooted components; equality of residues introduces no carries. The choices are independent across digit positions, so multiplying gives the formula.

The coherent state is the uniform sum over the **image** D_w((Z/p^a)^k), not over repeated copies of a potential when its kernel is nontrivial. Applying Section 1 to its image gives the general entropy:
[
S_A=\log_2 p\sum_{t=1}^a\bigl(k-u_R(A_t)-u_R(B_t)+u_R(E_t)\bigr).
]
Indeed log_p of each image is ak minus the kernel logarithm for its particular edge set. This handles arbitrary disconnected graphs, multiple roots per component, and arbitrary weights. It specializes to the source's forest theorem in the complete unweighted graph when B is connected, because u_R(B_t)=u_R(E_t)=0. Composite q follows by CRT and additivity of the corresponding Schmidt ranks.

In particular for unit-weight edges the full entanglement profile on **every subset of edge registers, at all precisions at a fixed p**, cannot distinguish the unit values of those weights. It sees their connectivity only.

## 3. The Fourier Smith read has an additional kernel correction

Let D=D_w over Z/q, B=im D and L=D^t D (a pinned weighted Laplacian with squared edge weights). The finite character orthogonality relation gives F_q^⊗E|B>=|B^perp>. Because B∩B^perp=D ker(L mod q) and ker D is contained in ker L, the exact overlap is
[
|\langle B|F_q^{\otimes E}|B\rangle|^2
=q^{-|E|}\left(\frac{|\ker(L\bmod q)|}{|\ker(D\bmod q)|}\right)^2.
]
The denominator is essential when nonunit weights or missing roots make D noninjective. It is separately computable from Section 2. The ordinary Smith-layer finite differences for L then recover the integer-theoretic valuations, assuming full rank when claiming a finite obstruction group. No entanglement formula alone gives those valuations.

## 4. Sharp small marked-star separation and arbitrarily deep invisible Smith differences

Take exactly one unpinned vertex, with m marked root leaves joined by edges of p-adic unit weights w_i. All nontrivial bipartitions of the edge registers have entropy log_2 q at q=p^a: either nonempty side determines the single input coordinate, and the total gradient map is injective. The scalar Laplacian is L=Σ_i w_i², so the Fourier overlap reads its valuation exactly, namely p^(-am+2 min(a,v_p(L))).

For odd p the smallest m allowing unequal Smith valuations among unit-weight choices is:
- m=2 when p=1 mod4, since −1 is a square; choose two nonzero values making the sum zero mod p, versus a choice with nonzero sum.
- m=3 when p=3 mod4, since two unit squares cannot sum to zero mod p. There exist x²+y²=−1 with both x,y nonzero because the conic has p+1 points (elementary difference-of-squares count), and neither coordinate can vanish. With a third weight 1 this gives the required vanishing. At p=3 all three-unit sums vanish mod3, but their deeper valuations differ.

In both cases, once a unit-weight sum vanishes mod p, vary one weight by its permitted p-adic digits. The derivative 2w is a unit, so for any s>=1 the sum can be made exactly p^s modulo p^(s+1), by successive digit lifting. Thus unit-weight stars with the same m realize **arbitrarily different positive Smith depths at fixed p**, while the entire bipartition entropy profile agrees at every prime-power register for that p. For example at p=5 weights (1,1) and (1,2) have L=2,5; at p=3 three weights (1,1,1) and (1,1,4) have L=3,18.

For p=2 the exact minimum is m=8: all odd squares are 1 mod8, so for 1<=m<8 their sum has fixed valuation determined by m. At m=8 the all-one weights give L=8, while replacing one by 3 gives L=16, and in both cases all nontrivial edge entropies are identical for **every** q=2^a. Thus the first different Fourier read is fourth dyadic precision (a=4). More generally for each integer s>=3 choose one odd weight with square congruent to 2^s-7 mod 2^(s+1), and seven weights 1. Every odd residue 1 mod8 has a square root at each finite dyadic precision: starting at precision 3, adjusting the root by 2^(a-1) toggles the next square bit for a>=3 while preserving the earlier bits. This constructs a sum with valuation exactly s. Hence eight is both necessary and sufficient for arbitrary binary Smith-depth separation in the one-free-vertex star model. The numerator rank is one; this is a local scalar obstruction, not an elliptic-curve proof.

## 5. Replay and archive connections

Executed 480 explicit kernel-count comparisons for four-vertex weighted graphs over p^a with p=2,3,5 and a=1,2,3 when q³<=200000, deterministic seed 173. Each test directly enumerated all three free vertex potentials and compared all edges, A and B separately to the digit-component count. All match. The entropy formula itself follows from the uniform-state Schmidt decomposition, not from numerical diagonalization.

Three inspected lenses: [category/Möbius and persistent homology](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d) suggests retaining each digit's connectivity filtration; [cofactor search and odd-power telescoping](https://github.com/eliottcassidy2000/math/commit/dce0520ca9b046b2dc4bde98b556b7a8990223ff) warns against mistaking a determinant observer for distinct structured data; [Conway-map pole and coarse-return audit](https://github.com/eliottcassidy2000/math/commit/c440c1cb4d0417fa0aad17b072dbf454228523b2) distinguishes an actual higher precision effect from a leading asymptotic correspondence.

This is a stronger finite model for the corpus's synthetic arithmetic cohomology ambition: simultaneous entropy measurements resolve a connectivity filtration, whereas the Fourier self-overlap resolves a different higher-prime arithmetic constraint, once the kernel normalization is included. It extends [the prior switching-Bell erasure register](https://github.com/eliottcassidy2000/each-problem/commit/a248f24edf4bfc83f938ab6c8f0fc66fb761df04) and connects to the recent [ramified exterior fixed sectors](https://github.com/eliottcassidy2000/each-problem/commit/0cc995902ea4d336f495928a2143aa5049678060).

Next: for several free vertices, determine how many marked Fourier pairings, or which edge phase perturbations, suffice to recover the hidden weighted Smith geometry left undetected by all entropy cuts. No statement about the proposed absolute shtuka or a solution of BSD/Tate/Hodge follows from this finite construction.
