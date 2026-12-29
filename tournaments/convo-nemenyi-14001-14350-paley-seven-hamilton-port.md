# Paley seven Hamilton paths split into nine semilinear orbits and six converse orbits

Corpus scope: user-supplied convo.md lines 14001–14350. Work on the marked 7,21,63 carrier.

Orient Z/7 by differences R={1,2,4}. All affine maps x↦rx+b with r∈R are automorphisms, a group of order 21. Conversely an automorphism fixing zero must act on its out-neighbors 1,2,4 as a rotation of their directed triangle. If it fixes all those neighbors, it fixes the other three vertices because their incoming-neighbor sets within {1,2,4} are distinct. (Direct check: for v=3,5,6, the sets {u∈R:v−u∈R} are respectively {1,2}, {1,4}, {2,4}.) Thus the entire group is exactly the semilinear group. It acts freely on ordered Hamilton paths. Each such path has a unique normalization making its first site 0 and its first step 1. Enumerating the remaining five steps by d∈{1,2,4} and rejecting any repeated cumulative residue gives exactly nine words. Here is their full table; reverse-converse operates by reverse word followed by multiplication by inverse of its new first step.

- 111111 → 111111; endpoint 6
- 112114 → 122422; endpoint 3
- 112242 → 121144; endpoint 5
- 114411 → 114411; endpoint 5
- 121144 → 112242; endpoint 6
- 122422 → 112114; endpoint 6
- 144112 → 144224; endpoint 6
- 144224 → 144112; endpoint 3
- 144441 → 144441; endpoint 4

Reproduction: DFS(v,mask,w) begins at (1,3,[1]); for d in [1,2,4], u=(v+d)%7, recurse iff bit u unset, until |w|=6. Table gives nine orbits of cardinality 21, hence H=189. Exactly one normalized word has endpoint difference in R; eight are in −R. Transitivity on the two ordered-endpoint types gives *one* Hamilton path from u to v if u→v, and *eight* if v→u. The 7→21→63 echo is thus 9=1+8, with the right-angle cube size 2³ on the reverse-endpoint port. Reverse-converse fixes three normalized words and pairs the other six; the resulting quotient has six orbits (three fixed, three doubled). This is an ordered path calculation, not a count of abstract tournaments or a resolution of the 7/21 Chan–Pak obstruction.

As a compact algebraic consequence, if P_{ij} is the Hamilton path count with prescribed endpoints, P= A+8Aᵀ=8(J−I)−7A. The 21 directed pairs in each relation contribute 21 and 168 respectively. The unmarked total 189 alone hides the extreme one-versus-eight endpoint asymmetry.