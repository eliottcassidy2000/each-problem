# Equal Euler and Betti, opposite marked H3 map

[March 9 S47](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md) reports a relative Euler dichotomy and injective H3 inclusion where both ranks are one; S48 refutes inclusion in larger samples. The following gives an independent literal witness where even the complete Betti data and relative Euler number cannot separate two deletion maps.

On eight sites take outmasks [92,33,170,194,14,153,54,83]. Globally distinct-path convention over GF2. The parent and deletion cards v=1,3,4 all have reduced homology concentrated at H3=GF2; H0=GF2. Yet deletion1 has inclusion rank zero, whereas deletions3 and4 have rank one. The parent is strong and has H3=1 (found at trial181 with deterministic LCG seed98765432 as above, orientations from highest bit).

Exact raw ranks (A_p,B_p,F_p) for parent p1..7:
(28,7,0),(94,49,28),(260,188,143),(582,512,441),(974,931,861),(1088,1076,1033),(601,601,589).
For child v1 p1..6:
(21,6,0),(59,35,20),(131,103,79),(219,201,174),(243,240,222),(133,133,130).
For child v3:
(21,6,0),(59,35,20),(131,103,79),(219,200,173),(243,237,218),(137,137,131).
For child v4:
(21,6,0),(61,36,21),(139,110,85),(243,226,198),(275,271,254),(151,151,147).

Map rank formula: if Q_{p+1}(v) selects the allowed faces containing v, let rproj=rank stack(F_{p+1},Q_{p+1})-rank F_{p+1}. The dimension of parent boundaries supported entirely on child is rank B_{p+1}-rank F_{p+1}-rproj. Subtract it from dim Z_p(child) to obtain rank of inclusion. This computes the ranks above directly by literal GF2 elimination. All other deletion cards have zero H3. In standard regular GLMY the parent itself has H3=0, so the example is specifically distinct-path.

For v1 the exact sequence gives H3(T,T-v1)=H4(T,T-v1)=GF2, while for v3 or v4 the entire relative homology vanishes. Nonetheless chi_rel=0 in all three, because both parent and child Euler characteristics vanish. This is a stronger failure of the old Euler-based interpretation than differing parent and child Betti numbers: the *relative even and odd groups cancel each other*. Compare [the previously archived integral zero-inclusion witness](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), which separately tracks torsion and primitivity. The present result is an independent GF2 check and does not assert integral rank for this new board.
