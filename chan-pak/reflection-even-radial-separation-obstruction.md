# Radially separated even bundles cannot be two affine digits

The [three-digit spine bank](https://github.com/eliottcassidy2000/each-problem/commit/4e1f6af424ae89b196a9f9c738ed3efc7b1b06d5) has a central nested quartet. For a reflection-even bundle disjoint from it, radius i>=0 names the pair (-1-i,4+i) when the quartet is 0,1,2,3. Give both its contacts sign a_i in {-1,0,1}. The mixed kernel between distinct radii i,j, after dividing out the common factor 2 for the two shores, is w(|i-j|)+w(i+j+5), where w(d)=2^(d−1)+1_(d=1).

Suppose the first bundle has outermost radius b and the second has innermost radius c>b. The mixed sum is
2^(c−b−1) V [U+2^(b+5) P] + 1_(c=b+1) a_b b_c,
where U=sum_i a_i 2^(b−i), P=sum_i a_i 2^i, V=sum_j b_j 2^(j−c). These factor the two exponentials. P and V are nonzero by leading-power domination, and |U|<=2^(b+1)−1. Thus |U+2^(b+5)P|>1, so the seam term cannot cancel it. This holds to arbitrary length and even without the zero total-sign balance condition.

The stricter hypothesis is radial separation, not merely disjointness: alternating or otherwise interleaved radii can escape this factorization. A complete obstruction or a fourth active digit in the general case remains open.