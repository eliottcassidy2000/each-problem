# The real card receiver does not automatically give an integral surjection

Transfer 938 [actual S51k source](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). HYP-384 measured the map by SVD: it pairs a full graph cycle with the zero extension of the normalized harmonic cochain on each positive card. Ordinary edge deletion of a cycle is not necessarily a cycle, so this is not a functorial homological restriction. The earlier [real Gram theorem](https://github.com/eliottcassidy2000/each-problem/commit/27bb8ee2287f61c33a6d4bbfd814ebce7532fddb) already proves its real rank. Here we describe an exact integral receiver and a parity-sensitive obstruction to integral surjectivity.

Let T be H1-zero on n vertices. For a bad vertex v let N=n-1 and g_v be the primitive real harmonic cochain of T-v: its evaluation on every live cyclic triangle is 1. Extend by zero. The natural integer receiver is J: Z1(T;Z) -> Z^k, J_v(z)=N<g_v,z>. Indeed the complete-graph Laplacian identity gives N g_v equal to the sum of directed live triangle chains in that card. This is exactly the SVD receiver up to row scalings over R, but specifies a new integer normalization; it is not an integral interpretation of arbitrary SVD units.

**One row, every positive card.** In a positive carousel substitution U=T-v with odd q blocks of sizes s_i, the image of J_v is gcd(s_i) Z. Choose the cycle basis of T rooted at v. On a root triangle vxy its evaluation is simply the signed live triangle codegree of edge xy in U. Codegrees on interblock edges are sums of third-block sizes; within blocks they are zero. Every adjacent coarse directed arc lies in exactly one coarse cyclic triple, whose third block runs over all q blocks as the arc rotates. Thus the gcd of all codegrees is exactly gcd(s_i). This also proves the integer normalization can have nonprimitive image even if its real map is onto.

**Three-row joint theorem on the entire dominant giant shell.** Use [three-bad classification](https://github.com/eliottcassidy2000/each-problem/commit/c72da6184c2c42924b6cf9139570bc3c6b728e50). The repaired P has q=5 carousel blocks, c in B0, a in B1, b singleton B3; T reverses c->a. Suppose exactly one other block is enlarged to size m=n-4, all remaining blocks singleton. Then in row order c,a,b the Smith factors of J are
- giant marked (B0 or B1): (1,1,1);
- giant ordinary (B2 or B4): (1,1,gcd(2,m)).
In particular joint integral surjectivity fails on the even ordinary giant, although all three individual coordinates are primitive and the real receiver is surjective.

**Literal matrix proof.** In P, live triangular counts for T-v coincide with P's live triangles avoiding v (the card primitive dual is the restriction of the repaired chart cochain). Work in antisymmetric edge coordinates, changing orientation of ac if needed, which is a unit sign. The row for v is the sum of those live triangle chains. Sites of the same block and same marked/unmarked status have identical rows to any other type, with zero coefficient on within-type edges. Choose root b. Every fundamental triangle b i j gives a column, and duplicate types have either duplicate columns or zero. Deducing the entries uses only the five coarse cyclic triangles, weighted by the number of available third sites of each type.

For marked giant B0 with m>=2, let the nonroot types be c,C,a,X,Y (C is an ordinary B0 site, X in B2,Y in B4). In lex pair order the columns are:
    (-2,0,0), (m,1,0), (m-1,m+3,1), (-1,0,-1),
    (m+3,1,0), (m+3,m+3,1), (0,0,-1),
    (0,m,1), (-m-3,0,-1), (0,0,m+1).
The columns ca, cY and CY form a determinant +/-1 minor. B1 follows by reflection-converse swapping outer marks (unit changes).

For ordinary giant B2, nonroot types c,a,X,Y, with X any of m sites. All columns in lex pair order are:
    (1,m,0), (0,m+3,1), (-1,0,-m),
    (0,1,1), (-m-3,0,-m), (0,0,2).
The ca and aX columns give a unit 2-minor. The primitive linear form (x,y,z)->m x-y+z is their quotient coordinate. Its remaining values are -(m+2), -2m, -m(m+4), 2, gcd exactly gcd(2,m). This proves both the free rank and exact torsion. For m=1 this ordinary chart still applies and yields unit factors. B4 follows by reflection-converse. Internal arc choices make no difference because live triangles meet three distinct repaired blocks.

**Asymptotic law.** In the uniform labeled ensemble conditioned on exactly three bad vertices, the earlier giant composition count gives probability 1/(n-3) to ordinary giant and (n-4)/(n-3) to marked giant, with total-variation error O(n2^(-n)) from the non-giant configurations (constant absorbed). Hence probability of nontrivial integer cokernel of J is 1/(n-3)+O(n2^(-n)) at even order, and O(n2^(-n)) at odd order. This does not infer the Smith classification of all non-giant compositions.

Exact replay: 256 q5 block charts with s0,s1,s2,s4 in 1..4 and s3=1. Compute every literal live triangle and form the integer root-triangle matrix; gcd minors yield joint factors (1,1,g), histogram g=1,2,3,4 counts 183,56,9,8. Also evaluate the two displayed symbolic matrices for m=2..1000 (1,998 additional Smith checks). The first nontrivial giant is at n6 with ordinary B2 size2. This is a stronger integer distinction than the earlier real Gram rank but a separate scaling from the one-dimensional Euler aggregate in transfer937.

Three archive lenses: [Smith chambers](https://github.com/eliottcassidy2000/math/commit/44f9a517bddd595081855b1cd773b97a9d9caa76) for the marked index, [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) for the actual receiver, [Frobenius rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) for individual versus joint primitiveness. The peer's ATC odd/even determinant mark and the actual fan-winding torsion are different mechanisms illustrating why joint Smith content matters; neither establishes an H2 claim. Next test: characterize all q5 non-giant Smith indices from the finite type bank, not a real inverse.
