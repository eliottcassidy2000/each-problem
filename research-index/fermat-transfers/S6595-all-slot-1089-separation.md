# All higher ordered-slot reads separate the equal 1089 seam

Source: [1089 dual seam profiles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_1089_dual_seam_profiles_20261202/README.md). Transfer 660/7425, base1893.

The two equal-height and equal-bundle collar constructions actually differ at every integer slot count q>=2, not merely q=3. Use the weighted disjoint odd-pack expansion Z_T(q)=sum_d D_d q^(n-d) where d is total support deficit (sum (odd cycle length−1)); D_d are the odd-pack weights (2 per cycle). This follows by independently coloring contracted atoms or by the path-cover form of the odd-cycle expansion. For the compact six-site H=33 flank, only d=0,2,4 can occur; the known H and Z(2)=336 force
 Z_compact(q)=q^6+12q^4+20q².
Indeed c+d=32 and 64+16c+4d=336. For the five-site H=11 core, Z(2)=1200/12=100 (triangle factor q³+2q), so its coefficients solve c+d=10 and 32+8c+2d=100, giving q^5+8q³+2q. Multiplication and padding now give
 Z_compact-padded(q)=q^8+12q^6+20q^4,
 Z_split(q)=q^8+10q^6+18q^4+4q².
Difference factors as 2q²(q²+2)(q²−1). Strictly positive for every q>1, identical at q=1. Mirroring two flanks and repeating m times therefore gives at least m+1 distinct q-slot reads for each q>=2 with exactly the fixed ordinary H, order, and bundle signature. The same construction works simultaneously at all such q (the distinct ratio bases are >1). The source's q=3 ratio 171/155 is the special case of this exact polynomial. This is an interface obstruction complementing Hadamard's full-profile substitution theorem and Cauchy's joint golden/H collision. No arbitrary-height realization follows.
