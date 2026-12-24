# Two disjoint directed triangles: exact six-site cross-board profile

Source [S39](https://github.com/eliottcassidy2000/math/commit/70e7c67a84977291aaf8eb204137a292b754f498) studies small odd-cycle disjointness graphs. Keep two marked cyclic triples A,B, and let M be the 3×3 binary cross matrix with M_ij=1 if a_i→b_j. Orient both shores i→i+1 mod 3. Every one of the 512 matrices is a realized six-site tournament. The triangle count has a direct row–column formula. For precise orientation: the mixed triangle a_i,b_j,b_{j+1} exists iff M_ij=1 and M_{i,j+1}=0 (a→b_j→b_{j+1}→a), giving one term. The mixed triangle a_i,a_{i+1},b_j exists iff M_ij=0 and M_{i+1,j}=1. Hence sum those two terms over cyclic i,j and add the two shore triangles. In a binary 3-cycle each nonconstant row or column has exactly one such transition, so c3=2+#nonconstant rows+#nonconstant columns.

For disjoint triangle pairs, one is the two shores. Every other pair is a mixed triple of type 1+2 and its complement of type 2+1; the two omitted-point labels i,j determine it uniquely. Thus
i2=1+Σ_{i,j} M_{i,j+1}(1−M_{i,j+2})(1−M_{i+1,j})M_{i+2,j},
all indices mod3. The two factors are exactly the directed-cycle checks on complementary triples. This is a literal 3×3 paired-port read, rather than a count of all pair overlaps.

Complete finite cross-profile table, (c3,i2,c5): count of matrices:
(2,1,0):2
(4,1,2):18
(5,1,4):36
(5,1,6):12
(6,1,6):54
(6,1,7):36
(6,2,4):36
(6,2,6):36
(6,2,8):36
(7,1,7):36
(7,1,9):36
(7,2,7):72
(8,1,11):36
(8,1,12):6
(8,2,8):36
(8,4,6):24

Replay enumerates every triangle and every 5-cycle starting from its minimum vertex, so rotations are counted exactly once; opposite direction is tested independently. In particular for the unique-pair case i2=1, total odd-cycle count on this six-site card is in {2,6,9,11,12,13,14,16,19,20}, never 8 or 10. This is an exact marked-card obstruction only: additional outside vertices can change both counts. The full H=21 absence was already settled by the [SCC cutoff proof](https://github.com/eliottcassidy2000/each-problem/commit/b958bae1b985bc12a0e086c6488923c892d98373), so no open-prize claim.

Related [anti-aligned shore deletion](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331) uses a similar cross-board but for H3. The actual 3×3 symbols distinguish a single cross-arc repair from a generic scalar triangle count.
