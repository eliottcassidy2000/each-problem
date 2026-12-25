# Paley7 one-apex boundary and its oriented Fano-line exception

Transfer 362; [S53 archive](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9). The archive singles out Paley7 as the exceptional seven-card bank. What happens on every eight-site extension containing it? Use the distinct-vertex convention.

P has vertices Z/7, steps {1,2,4}. Write b for the bitmask of the seventh-index apex's outneighbors in P. The affine group x→ax+d with a∈{1,2,4} preserves P. Negation is a converse isomorphism; combine it with bit complement to identify converse extensions. These transformations give exactly six orbits, with representative, orbit size, reduced β4, reduced β5, and the number of deleted core sites having β3=1 over F2:
 
 b  size  β4  β5  #β3-cards
 0     2   0   0   0
 1    14   2   0   3
 3    42   4   0   5
 7    42   5   0   6
 11   14   5   1   6
 13   14   5   0   6

All other reduced parent Betti numbers vanish, in particular β3=0 on every extension. The apex deletion is P and hence has β3=0, β4=6. In the mask 11 orbit there are TWO Paley-type β4=6 deletion cards (the apex and core vertex 6 in the representative). Thus the first consecutive-degree violation occurs for the specifically oriented Fano line, not simply any cyclic triple: b=11 means {0,1,3}, b=13 means {0,2,3}, both cyclic. All seven translates of {0,1,3} and their converse-complements give the β5-positive masks. The nonempty proper masks give strong extensions.

Verification: all 128 masks over F2; six affine/converse orbit reps over F2,F3,F5,F101; 48 deletion cards over F2. All six representatives give identical profiles over the four tested fields. To reproduce, generate ordered distinct allowed words of length d+1, signed delete each vertex, record all rows and forbidden rows. βd=A_d−R_d−R_(d+1)+J_(d+1). For b=11 raw counts A=(8,28,96,270,624,1056,1188,657), R=(0,7,48,184,527,986,1161,657), J=(0,0,27,136,441,894,1092,630), trailing zeros. Field rank calculations are exact, not integral Smith checks. The all-order classification is not inferred.

The result distinguishes marked chirality from generic score or cyclic-triple counts, and independently refutes the consecutive seesaw at degree4/5. As in the [interval curvature Smith ladder](https://github.com/eliottcassidy2000/each-problem/commit/3aa52902b3d9ef3920abb3840a4e87297f9b436c), retaining the actual marked bit pattern is stronger than a scalar phase count.
