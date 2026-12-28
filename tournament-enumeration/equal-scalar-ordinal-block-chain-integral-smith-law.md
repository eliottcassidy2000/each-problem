# S25b: exact integral Smith law for equal odd scalar ordinal blocks

Transfer 341/5413 from [S25b](https://github.com/eliottcassidy2000/math/commit/f278136069cb2bae4cbd3dcc820c2359a84a9f48). The existing [block-continuant theorem](https://github.com/eliottcassidy2000/each-problem/commit/6d2c48171b057251b1cd009a794cc45d0dcc4da6) gives spectra and determinant but leaves the integral Smith factors open. This closes the equal-block integral question. In particular, the [pair-exchange theorem](https://github.com/eliottcassidy2000/each-problem/commit/dbe1ea6d56771b97991daafad6e4d0ca1def1d19) makes all vertex-transitive self-converse blocks applicable.

Let C_1→...→C_l be an ordinal sum of l≥2 scalar vertex-transitive tournaments, each of odd size m≥3. Let H=∏H(C_i), and g=H/m², integral since m divides each H(C_i). Let F_j be Fibonacci numbers, F_1=F_2=1.

**Theorem.** The ordered Smith factors of the signed transfer matrix are g times:
- l even: 1 repeated l times; m repeated l(m−2) times; m² repeated l−1 times; m²F_(l+1).
- l odd: 1 repeated l−1 times; m repeated l(m−2)+2 times; m² repeated l−2 times; m²F_(l+1).

All factors are in a divisibility chain.

**Proof.** Multiply block row i by (−1)^(i−1) and divide by g. The existing ordinal block law gives diagonal mI_m, upper neighbor J_m (all ones), lower neighbor −J_m, and zero elsewhere.

Change each block's integral basis to e_j−e_m (j<m), e_m. The column-sum functional has only its final coordinate nonzero and the all-ones vector has coordinates (1,...,1,m). In the first m−1 coordinates further change the basis to send the primitive vector (1,...,1) to the first basis vector, leaving the last coordinate unchanged. By similarity J_m becomes a matrix whose last column is (1,0,...,0,m) and other columns are zero. Thus l(m−2) isolated scalar m directions split off, with 2l remaining. Group the two types of remaining coordinates separately: the core is

C = [[mI_l, K],[0,m(I_l+K)]],

where K is the skew path matrix (upper adjacent +1, lower adjacent −1). Its determinant is 1 if l even and 0 if l odd, while det(I+K)=F_(l+1) by continuants. For each k<l the minor with first k rows and columns 2,...,k+1 has unit determinant for BOTH matrices. Thus K has all unit Smith factors except one zero for odd l; I+K has l−1 units and F_(l+1).

For even l pivot on K by swapping the two block columns. Eliminating gives l unit factors and residual −m²(I+K)K^(-1), with factors m²,...,m²,m²F_(l+1).

For odd l work modulo p^s for any prime p and any s≥1. The Fitting decomposition at a sufficiently high power of K splits the free R=(Z/p^s)-module into ker(K^N) ⊕ im(K^N): ascending kernels and descending images stabilize, the two stabilized spaces intersect trivially, and their cardinalities multiply to |R|^l. Both summands are free as direct summands over a local principal ring. K is nilpotent on the first, invertible on the second, and A=I+K is invertible on the first. Apply this decomposition to both halves of C.

On the invertible-K part, pivot as above, giving units and m²A factors. On the nilpotent-K part, left-multiply lower rows by A^(-1), obtaining [[mI,K],[0,mI]]. Diagonalize K by independent row/column Smith transformations U,V, preserving mI by compensating with U^(-1) on left columns and V^(-1) on lower rows. Each unit factor of K gives [[m,1],[0,m]] of Smith type (1,m²). Its single zero factor gives (m,m). These are all possibilities, since the full K list has exactly l−1 unit factors and one zero. Further, the only possibly nonunit factor of A is F_(l+1), necessarily supported on the invertible-K part whenever nonunit, because A is invertible on the nilpotent part. Combining, the core modulo any p^s has l−1 units, two m factors, l−2 factors m², plus m²F_(l+1). This determines every integral primary divisor. Add back isolated m directions and the factor g to prove the lists.

Examples: two cyclic triples have factors (1,1,3,3,9,18); three have (3,3,9,9,9,9,9,27,81). The odd number of blocks leaves two m factors instead of one unit and one m²: the local congruence defect of the skew path null line. This is an integral refinement of the earlier spectral block projection, not a claim about strong Hamilton-count realization. Unequal block sizes are not covered.
