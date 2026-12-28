# Transfer 512: S71d — complementary triangle gap, and the third evaluation register

Source: https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f (opus S71d). Work on literal odd directed cycles, not one representative per vertex support. Write I(z)=1+sum alpha_j z^j for packs of disjoint odd directed cycles. H=I(2) by the archived odd-cycle expansion.

## The six-site missing coefficient: a direct proof

If six vertices have exactly eight cyclic triangles, the number alpha_2 of unordered complementary cyclic triangle pairs cannot be three. More precisely, if at least one complementary pair exists, alpha_2 is 1, 2 or 4, and the four-pair case has an exact matrix description.

Take any complementary pair A_0,A_1,A_2 and B_0,B_1,B_2, cyclic indices in their forward cyclic order. Let M_ij=1 if A_i -> B_j. Besides the two shore triangles, each nonconstant column creates exactly one cyclic triangle with two vertices in A, and each nonconstant row exactly one with two vertices in B. Having eight forces all rows and columns nonconstant. For column j, let f(j) be the omitted A-index of its unique cyclic triangle; for row i, let g(i) be the omitted B-index. Then alpha_2=1+#(i,j) with f(j)=i and g(i)=j.

The mutual condition f(j)=i and g(i)=j is exactly the four entries M_(i,j+1)=1, M_(i,j-1)=0, M_(i-1,j)=1, M_(i+1,j)=0 (all indices mod 3). The central entry M_ij is free. If two such mutual pairs exist, rotate the two shore labels to put the first at (0,0). The second is either aligned (difference of row and column indices same mod 3) or reversed. A reversed pair immediately contradicts a common cross-entry: e.g. (1,2) needs M_02=1 whereas (0,0) needs M_02=0. The other reversed case follows by exchanging the pair order and rotating. Two aligned pairs force every off-diagonal entry in the aligned chart, thus force the third pair. For example (0,0),(1,1) force row 2 to be (1,0,*) and column 2 to be (0,1,*). So exactly two additional pairs are impossible.

Four pairs occur if and only if M_(i,i+t+1)=1, M_(i,i+t-1)=0 for one t mod 3, with the three shifted diagonal bits arbitrary. Thus exactly 3*8=24 cross matrices yield four; the other 78 nonconstant-row/column matrices yield respectively 42 cases of one and 36 of two. Exhaustive replay of the 512 matrices and all 32768 labeled six-tournaments confirmed: at cyclic-triangle count eight, alpha2=1,2,4 occur on 1680,720,240 boards, respectively. No assertion that nonconstant matrices alone decide Hamilton counts at higher order.

## Sharp evaluation bank and first collision

S71d's Vandermonde claim needs the lower endpoint stipulated: for positive integers 1<=a<b, ab(b-a) has minimum 2 at (1,2), NOT 6. If one restricts the fugacities to integers >=2 (as with H=I(2)), then (2,3) uniquely minimizes it, with determinant 6. More generally the degree-d evaluation matrix after subtracting constant 1 has determinant prod_i x_i * prod_(i<j)(x_j-x_i). For distinct ascending integers >=L>=1, each factor is minimized simultaneously by x_i=L+i-1, uniquely. The interpolation bank for n sites has d=floor(n/3), hence the >=2 minimum at n=9 uses (2,3,4), determinant 48. 

At order 9 two literal tournaments even share their sorted score sequence, H and I(3), but not alpha_3. Rows are outgoing-neighbor bit masks, indexed 0..8:
P=[322,352,283,387,459,157,300,327,32]
Q=[498,448,19,23,2,30,188,316,124].
Degrees sorted (1,3,3,4,4,5,5,5,6) on both. Relabeling by stable degree order also gives matching named scores. The packing vectors (alpha1,alpha2,alpha3) are respectively (348,117,1), (342,122,0); H=1173 and I(3)=2125 on both, but I(4)=3329,3321. Difference is z(z-2)(z-3). Independent full DFS listing every cyclic orientation and disjoint-pair/triple replay reproduces the exact coefficients, not just the support count.

This is the minimum possible order for such ambiguity since degree <=2 through n=8. Ordered transitive padding preserves the collision at every n>=9, since it introduces no cycles. Ordered joins of t identical copies preserve H and I(3) in the two families but yield I(4) ratio (3329/3321)^t. The strong case at arbitrary size is not claimed. The archive's speculative I(-1)<0 for ALL tournaments at n>=8 is false (transitive padding gives I(-1)=1); possible strong restricted version remains separate.

Replay algorithm: enumerate every directed simple cycle in ascending minimum-vertex order, extending paths by unused vertices larger than their root and retaining closures of odd length >=3. Store one mask per oriented cycle (duplicate masks retained). Sum 1 per cycle, 1 per unordered disjoint pair, and 1 per unordered disjoint triple. As a second check compute H separately by endpoint subset DP. For the six-site census enumerate 2^15 labeled arcs and all 20 triples, then count cyclic complementary pairs using the half containing vertex 0.

Archive links: the historical source above supplies the 2,3 framework; https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 physical onset of disjoint pairs; https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 Vandermonde extraction. The peer's order-23 DRT three/four-packing split and the fixed-depth Collatz nearest-gap obstruction also demonstrate why independent named marks matter. None of these proves universal Chan–Pak.
