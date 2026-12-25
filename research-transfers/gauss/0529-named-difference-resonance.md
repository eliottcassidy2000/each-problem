# Transfer 529 — exact resonance cumulants for named differences of random skew sets

Source [Opus S68](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) asks what the difference-set register sees of the topological landscape. Its homology conjecture is not established by this result. Instead we extend the [peer's marginal odd-orbit law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) to exact joint second and third moments, including the first additive resonance. The formulas hold in every finite abelian group G of odd order n, not just prime cyclic groups.

Choose a uniform skew half-set S: independently choose exactly one member of each {x,−x}, x≠0. For each direction g≠0 put R_g=|S∩(S−g)|=R_(−g), and let Z_g=R_g−(n−3)/4. Then
- E Z_g=0, Var Z_g=(n−3)/8;
- Cov(Z_g,Z_h)=−1/4 whenever g≠±h;
- for three pairwise distinct antipodal directions g,h,k,
\[
E[Z_gZ_hZ_k]=\frac{n-3}{16}L(g,h,k)-\frac12,
\quad L=|\{(a,b,c)\in\{\pm1\}^3:ag+bh+ck=0\}|.
\]
In particular the three-way resonance, invisible in all pair covariances, changes the third central product from −1/2 to (n−7)/8 whenever L=2. For d,2d,4d all distinct up to sign and ord(d)>7, the product is constantly −1/2; at order 7 it is (n−7)/8. The full normalized vector on the (n−1)/2 antipodal directions has exactly one zero covariance eigenvalue: the all-ones direction. Every other covariance eigenvalue is (n−1)/8. On any fixed number of distinct directions as n→∞ (directions may vary with G), the Z_g/sqrt(n) converge jointly to independent N(0,1/8).

## Proof by a finite odd Fourier chamber

Let B have columns (e_x−e_(−x))/sqrt(2), one per antipodal pair, an orthonormal basis of the odd subspace. Write s=√2 Bε, with ε independent fair signs; s(0)=0. Define K_g as the restriction to this odd subspace of (T_g+T_(−g))/2, where T_g is translation. Expanding the two indicators of S, the linear sums cancel and R_g=(n−2)/4+(1/2)ε^T K_g ε. Its diagonal D_g has just one nonzero entry −1/2, at the antipodal label g/2 (division by 2 is unique). Hence Z_g=(1/2)ε^T B_g ε with B_g=K_g−D_g.

Off-diagonal entries of K_g are 0 or ±1/2: an index pair corresponds to a difference or a sum, never both in an odd group. Thus E Z_g=0 and E Z_gZ_h=(1/2)tr(B_gB_h). Odd-subspace traces are explicit. On the full regular representation tr(T_u)=n1[u=0] and tr(JT_u)=1, where J is inversion, since 2x=u has exactly one solution. Therefore
\[
\mathrm{tr}\left(\prod_{i=1}^r K_{g_i}\right)=\frac{nL(g_1,\ldots,g_r)}{2^{r+1}}-\frac12,
\]
where L counts signed zero sums. For r=2 the trace is n/4−1/2 if the directions coincide, and −1/2 otherwise. Subtracting the diagonal product (1/4 on the same direction, zero otherwise) proves both covariance formulas. The covariance matrix is ((n−1)/8)I−(1/4)11^T. Its null direction is the literal identity Σ R_g over antipodal reps = binom((n−1)/2,2), counting unordered pairs of selected elements.

For three factors, expansion in squarefree ε_xε_y monomials permits a nonzero product only on a triangle of distinct index pairs (all exponents even). The resulting sum is tr(B_g B_h B_k), including the correct multiplicities when g,h,k occur as labeled directions. For pairwise distinct directions D_g D_h=0. Thus this trace is tr(K_gK_hK_k) minus the three single-diagonal corrections. At the index g/2 the diagonal of K_h K_k is −1/4 times the number of signed sums ±h±k equal to g: no zero-sum contributes because h≠±k, and the reflection term is negative. That number is L/2 by global sign reversal. Multiplying by −1/2 gives tr(D_g K_h K_k)=L/16. Subtract all three to obtain the stated third moment. Also L is either zero or two for pairwise distinct antipodal directions: two distinct solutions not global negatives would by subtraction identify a direction with zero or two directions up to sign, impossible in an odd group.

For the joint CLT, any fixed linear combination of Z_g is a sum of bounded centered monomials on unordered label pairs in a graph of bounded maximum degree (at most twice the number of directions). The monomials have a dependency graph of bounded maximum degree: disjoint pairs use independent signs. The order-r joint cumulant of such a sum is O_r(n), because disconnected lists of monomials have zero joint cumulant, and there are only O_r(n) connected ordered lists. After division by n^(r/2), every cumulant of order r≥3 tends to zero. The covariance formula gives the limiting variance. Moment convergence to the Gaussian, which is moment-determinate, and Cramér–Wold prove the claim. This argument requires neither Fourier eigenvalue independence nor a prime modulus.

## Exact transfer for the pair d,2d and beyond

For ℓ=ord(d), there is one central orbit of length ℓ and (n/ℓ−1)/2 paired orbits under inversion. On an arbitrary member of a paired orbit let e_i indicate equality of consecutive bits on the cyclic word. The e-word has odd weight, and each such word has two preimages. Its contributions to R_d,R_(2d) are Σe_i and Σ1[e_i=e_(i+1)]. Thus, for M_(a,b)=x^a y^[a=b] with a,b∈{0,1}, the unnormalized e-word polynomial is (tr M(x,y)^ℓ−tr M(−x,y)^ℓ)/2. Normalize by its value at (1,1). Central orbit h=(ℓ−1)/2 uses h−1 free e-bits, with first read Σ e_i and second read Σ_[i<h−1]1[e_i=e_(i+1)]+1−e_(h−1) (zero if h=1). The signs at the seam are forced complements. Multiply normalized orbit factors. This is a full joint histogram, not a claim of independence.

For an additional 4d read, each cyclic e-window of four contributes exactly when its four e-bits have even sum. An eight-state transfer remembers the last three bits, appends the fourth, and charges x^e y^[last=e] z^[even four-bit sum]. Use the same odd-parity projection in x and cyclic trace on paired orbits. The central contribution can be obtained by literal reflection of the h independent bits and counting the equal endpoints, avoiding any fictitious periodic closing edge at zero. Alternatively the signed Ising partition on the half-label graph gives every joint histogram on arbitrary G:
\[
E\prod_g t_g^{R_g}=\left(\prod_g t_g^{(n-3)/4}\right)2^{-(n-1)/2}\sum_\varepsilon\prod_g t_g^{\frac12\varepsilon^T B_g\varepsilon}.
\]
Half exponents cancel in the actual R_g. The covariance and third-moment reads above extract a much smaller register than this full partition function.

Exact replay: exhaust all 2^((n−1)/2) skew sets in cyclic groups n=5,7,9,11,13,15,17; compute R_g from the literal membership indicators and average centered products for each triple of distinct positive representatives. Test counts [[5,0,0],[7,1,0],[9,4,0],[11,10,0],[13,20,0],[15,35,0],[17,56,0]] (n, triples, mismatches). No homology detection is inferred from these moment laws.

Archive lenses: [nonperturbative triple resonance cancellation](https://github.com/eliottcassidy2000/math/commit/f5c3082ca742fff4c500f6478ab8ec4b173153ea) motivates computing the exact signed trace instead of approximating pair products; [Fano embedding and Morse theory](https://github.com/eliottcassidy2000/math/commit/6275e8e20d1e671a7e21afebe74c881b0e145f59) motivates retaining the three actual direction labels; [Walsh degree dominance](https://github.com/eliottcassidy2000/math/commit/534ad9ea07c6607a209ac8859902271778904af5) separates the low-degree exact register from deeper topology. The peer's [full histogram law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) first detects individual order ℓ through its ℓth marginal moment; our joint law detects a three-way additive resonance already at degree three. The next question is the extent to which mixed fourth moments recover the signed additive geometry, without relying on complete named difference counts.
