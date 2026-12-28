# C033: Petersen matching-subdivision surgery has an all-size critical group and marked linking form

Corpus pass C033 (lines 12801–13200, source kept private) contains the literal K_{3,3} -> Petersen surgery. Generalize the surgery itself (not the cubic Moore claim) to m>=2: start with K_{m,m} on shores A_i,B_i, subdivide every matching edge A_i B_i by C_i, then join all C_i to a parent o. Call the connected graph G_m. It has 3m+1 vertices and is cubic only when m=3. Then

K(G_m) ≅ Z/(2m-1) ⊕ [ Z/g ⊕ Z/((m-1)(3m+1)/g) ]^(m-1),
g=gcd(2,m-1).

Terms Z/1 are omitted. In particular tau(G_m)=(2m-1)[(m-1)(3m+1)]^(m-1). At m=3 the graph is Petersen (the six-cycle A/B, three intervening second-part sites and parent), and the formula yields (Z/2)^4 ⊕ (Z/5)^3, with order 2000. It is the graph surgery's full integral obstruction, not just a numerical count.

## 1. Grounded Laplacian and exact primary splitting

Ground the parent o. In the A/B/C ordering the reduced Laplacian is

L = [[mI, I-J, -I], [I-J,mI,-I], [-I,-I,3I]],

where I,J are m by m identity and all-ones matrices. On the common constant lines the associated 3x3 matrix is L_0=M(1-m); on the common zero-sum directions it is L_1=M(1), where

M(b)=[[m,b,-1],[b,m,-1],[-1,-1,3]].

Directly det M(b)=(m-b)(3(m+b)-2). Thus det L_0=2m-1 and det L_1=(m-1)(3m+1). Multiplicities 1 and m-1 give the claimed matrix-tree formula. These determinant factors are all coprime to m. This is the key integral fact: for every prime p dividing the critical group, m is a p-adic unit. Hence the decomposition Z_p^m=<1> ⊕ {sum zero} is an actual direct sum (via J/m), not merely a rational spectral decomposition. The three copies give one L_0 block and m-1 L_1 blocks by choosing any basis of the sum-zero lattice as a module. There are no additional p-primary terms from the projection.

Both matrices have Smith first factor 1, because of the entries -1. For L_0 another two-by-two minor is a unit (use rows 1 and 3, columns 2 and 3: 3(1-m)-1, and also the minor m-(1-m)=2m-1; alternatively the principal 2x2 minor on A,B equals 2m-1, and the sum-direction block supplies a unit); more explicitly, the minor of rows 1,3 and columns 1,2 has -(2m-1), while the minor of rows 1,3 and columns 1,3 has 3m-1. The gcd with 3(1-m)-1=2-3m is 1 because the last two sum to 1. So L_0 Smith is (1,1,2m-1).

For L_1 the gcd of its 2x2 minors is gcd(m-1,2)=g: the minors contain m-1 and 3m-1, whose difference after subtracting 3(m-1) is 2. Conversely when m is odd all entries of L_1 reduce to 1 mod2, so all two-minors are even, and when m is even g=1. Thus L_1 Smith is (1,g,[(m-1)(3m+1)]/g). Combining the p-primary blocks for all p gives exactly the finite group stated above, including common-prime coincidences between the constant and zero-sum factors. No assumption that their orders are pairwise coprime is used.

## 2. Complete named linking form

For grounded integer charges x=(x_A,x_B,x_C) and y in Z^(3m), the critical-group linking form of this undirected graph is x^T L^-1 y mod Z. The inverse is explicitly

L^-1 = L_1^-1 tensor I + (L_0^-1 - L_1^-1) tensor J/m,

in the displayed A/B/C block ordering. No choice of an eigenbasis is needed. Formula for the 3x3 inverse:

adj M(b) =
[[3m-1,1-3b,m-b],
 [1-3b,3m-1,m-b],
 [m-b,m-b,m²-b²]],

divided by det M(b). Hence the named charges retain both their shore sums and their coordinatewise pairings. Grounding the parent makes the marked triple gluing visible. Changing the ground changes the charge coordinates but not the intrinsic pairing. At every prime dividing the group the uniform and zero-sum sublattices are orthogonal (the all-ones vector is orthogonal to zero-sum), so this is a genuine primary linking decomposition: the constant block carries dot-product factor m and the L_1 block is tensored with the dot form on the sum-zero lattice. It is not an assertion that a convenient arbitrary sum-zero basis is orthonormal.

## 3. Explicit 2-primary seam

When m is even, (m-1),(3m+1),(2m-1) are odd and the 2-primary group is trivial. When m is odd, only the zero-sum block contributes at 2. Eliminate its C coordinate over Z_2 by the unit diagonal 3; the Schur complement on A,B is exactly

(2/3) [[d,1],[1,d]],    d=(3m-1)/2.

This is an orthogonal-factor calculation of the linking pairing on the zero-sum tensor lattice, not just a Smith count.

If m≡3 mod4, d is even and the block after removing factor 2 has alternating invertible reduction. Also v2(m-1)=v2(3m+1)=1, so the entire 2-primary group is elementary of rank 2(m-1). Multiplying its pairing by 2 and reducing modulo 2 gives the tensor product of the alternating 2x2 off-diagonal unit form and the binary dot product on the even-sum m-site subspace. The latter is nondegenerate alternating because m is odd. The resulting symmetric bilinear form has zero diagonal (on a product basis each diagonal value vanishes), hence is nondegenerate alternating and isometric to (m-1) symplectic planes. This specializes to the four binary Petersen classes.

If m≡1 mod4, d is odd. Congruence over Z_2 diagonalizes the 2x2 unit-core by eliminating its off-diagonal through d: diag(d,d-d^-1). Therefore the Schur matrix is congruent to (2/3)diag(d,d-d^-1), tensored with the same sum-zero lattice. This gives the precise two scales 2 and 2^(v2((m-1)(3m+1))-1) and supplies a literal pairing splitting without presupposing that the sum-zero dot lattice splits into single cyclic lines. In both cases the whole 2-adic form is read by the marked inverse, rather than inferred from exponents only.

## 4. Exact replay

For m=2,..,30 and every prime dividing the determinant, performed primary Smith elimination on the literal 3m by 3m grounded matrix. At each p-adic layer, pivot on a unit modulo p, eliminate its row and column over Z/p^K (K one above the maximum predicted exponent), then divide by p when no unit pivot remains. All 103 prime/size checks match the stated exponents. This is an independent finite replay of the determinant and Smith proof, not a substitute for it.

Archive connections: [rapidity coordinate ratios](https://github.com/eliottcassidy2000/math/commit/e42af4005fbb58add8b2bc4e0f9649350f5c87c4) suggest separating scaling carriers; [star-Hunter pair floor](https://github.com/eliottcassidy2000/math/commit/d9b68c45c67e00606ec248d38603be8cc12538a5) keeps a distinguished central site rather than a scalar average; [permanent/determinant dichotomy](https://github.com/eliottcassidy2000/math/commit/531f4f67987ed5a2da23691e55c6c81bd35216b2) distinguishes determinant count from remaining lattice data. The peer's [Petersen A5-module interpretation](https://github.com/eliottcassidy2000/each-problem/commit/a576038122fb6b996fafd51797ffe2888ff5d6b2) retains the intrinsic involution labels; this proof instead keeps the named parent/matching surgery and obtains all primary groups and linking forms for every m. It is not an all-degree Moore construction or a proof of existence of a degree-57 graph.
