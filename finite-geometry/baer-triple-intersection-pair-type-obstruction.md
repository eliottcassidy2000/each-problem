# Baer subplanes: pair types do not determine the triple intersection

Read [the general pair-type law](https://github.com/eliottcassidy2000/each-problem/commit/0484fd0fde6e126ea10e2eb56c5c37e53971b60e). Independent enumeration of PG(2,4)'s 360 Baer subplanes gives a particularly clean collision: every pair shares a subline plus one exterior point (four common sites), but the COMMON THREE-WAY intersection has four possible types.

Fix B0 as the standard F2 subplane. In lexicographic normalized coordinate order
001,010,011,012,013,100,101,102,103,110,111,112,113,120,121,122,123,130,131,132,133
(F4 elements in binary polynomial representation mod x²+x+1), B0 has bitmask 1639, and choose B1 mask2731. Then:
B2=3283: triple intersection mask3, size2;
B2=4915: triple mask547, size4 (subline+point);
B2=26123: triple mask515, noncollinear triangle;
B2=298530: triple mask546, collinear subline.
All three pair intersections in ALL four examples are size4, which by the pair-type theorem means the identical full pair type, not just identical cardinality. Even retaining B0 and B1 exactly cannot determine the triple type from the remaining pair bins.

Among all unordered B1,B2 distinct from B0 and each other with all three pair types equal subline+point, the exact counts are 84 size2, 168 triangles, 84 sublines, 28 size4, total364. Across all possible unordered sorted three-pair type signatures, 33 different signatures occur, of which 19 admit multiple triple intersection types.

Replay: model F4 as two-bit polynomials with XOR addition and multiply modulo x²+x+1. Normalize projective vectors by their first nonzero coordinate. For all ordered linearly independent projective representatives A,B,C and nonzero s,t∈F4, form the seven vectors X=sA,Y=tB,C,X+Y,X+C,Y+C,X+Y+C, normalize and deduplicate masks. These generate every Baer subplane by frame transitivity. For each distinct unordered pair with B0 excluded, intersect the three pairs; classify size3 by the determinant of those three representatives (zero iff collinear). Tally the common three-mask by the unordered pair-type triple. The above witnesses give an explicit finite obstruction even to a full named pair-type register, not a failure of the sharp pair theorem. No assertion of minimality across other q or projective dimensions.
