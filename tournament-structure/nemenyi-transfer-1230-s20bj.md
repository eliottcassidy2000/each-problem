# The regular five-tournament frame has exactly S5 times C2 symmetry

Source [S20bj](https://github.com/eliottcassidy2000/math/commit/a41d8b4b6d54a0dc8b1c54b57bab32d4ff1fbfbf). The 24 regular five-tournaments occupy a six-dimensional arc-sign frame, despite each underlying simplex having dimension four. The full metric automorphism group of the frame is exactly S5×C2 (order 240), so no binary tetrahedral group acts freely and transitively by its natural metric symmetries.

Relabeling and converse give 240 distinct isometries. The action of S5 is faithful: the stabilizer is C5, whose intersection with all conjugates is identity. Converse is not a permutation in this action: if it were, the representing permutation would commute with the faithful S5 action and hence be central, but S5 has trivial center. For the upper bound, fix mask76. Its five distance-three neighbors are 105,202,284,326,556 (masks as in preceding transfer). Among them, distance four forms the cycle 105–202–326–284–556–105. Thus the stabilizer acts on a pentagon, at most ten possibilities. Distances to the root and those five neighbors have distinct six-tuples for all 24 masks:
76: 0,3,3,3,3,3
105: 3,0,4,6,6,4
202: 3,4,0,6,4,6
217: 4,3,3,5,7,7
284: 3,6,6,0,4,4
298: 5,4,4,4,4,4
313: 6,3,7,3,7,5
326: 3,6,4,4,0,6
341: 4,5,7,3,3,7
355: 6,3,5,7,3,7
410: 6,7,3,3,5,7
467: 7,6,4,6,4,10
556: 3,4,6,4,6,0
613: 4,3,7,7,5,3
668: 4,7,5,3,7,3
682: 6,5,3,7,7,3
697: 7,4,6,6,10,4
710: 4,7,3,7,3,5
725: 5,6,6,6,6,6
739: 7,4,4,10,6,6
806: 6,7,7,5,3,3
821: 7,6,10,4,6,4
918: 7,10,6,4,4,6
947: 10,7,7,7,7,7
The kernel is trivial, so at most 24·10=240 isometries. Equality follows.

The binary tetrahedral group contains Q8. It cannot embed into S5×C2: its projection to S5 either is faithful, impossible since every proper orbit of Q8 has nontrivial stabilizer containing its central involution (a faithful permutation action needs ≥8 sites), or has a nontrivial kernel of order 2, forcing the projection to be V4. In the latter case the entire image in S5×C2 has exponent 2, contradicting Q8. The four-dimensional Hurwitz-unit 24-cell therefore cannot be identified equivariantly with this frame. The exact natural rooted regular action is S4, obtained by fixing one site. Arbitrary set bijections of 24 objects do not preserve their operations.
