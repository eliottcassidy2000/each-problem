# S303: unlabelled and converse-symmetric ternary peel fibers

Source [S303 confluent exact /3 normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md). Fix a reduced tournament T. The inverse grammar selects a matching of adjacent eligible twin pairs in each maximal eligible transitive run; no eligible pair is created by expansion. Each selected pair becomes a uniform directed triangle and multiplies H by 3. The archive counts named choices. We now count actual isomorphism classes and their converse fixed points.

Write P_L(z)=Σ_j binom(L−j,j)z^j for the matching polynomial of a path on L vertices, including P_0=P_1=1. Let G=Aut(T), acting on the set of eligible runs. Every arc-preserving map between two transitive runs must preserve their unique linear orders. An expansion isomorphism maps peelable triangles to peelable triangles; after replacing each with its canonical ordered pair, it gives an isomorphism of reduced cores carrying the selected matching to the selected matching. Conversely any such core isomorphism extends over each uniform triangle by an arbitrary cyclic identification. Thus **unlabelled expansion fibers are exactly G-orbits of these named matchings**, graded by the number of added vertices j. Their generating polynomial is
```
U_T(z)=1/|G| Σ_{g∈G} ∏_{run cycles C of g} P_{L(C)}(z^{|C|}).
```
Burnside applies coefficientwise. A run cycle of length c requires an identical matching on all c runs, giving degree c times its chosen size. This is not a division by the number of labeled expansions; fixed matchings matter.

If T is not self-converse, no expansion is self-converse by uniqueness of the normal form. Otherwise let A be its coset of anti-automorphisms. For a∈A each mapped run has its order reversed. On an even-length run cycle, the action returning to the first run preserves order. On an odd-length run cycle, the returning action is reflection, so the representative matching must be reflection-fixed. Define
```
R_(2m+1)(z)=P_m(z²),
R_(2m)(z)=P_m(z²)+z P_(m−1)(z²), m≥1.
```
For odd L the two central mirrored edges meet at the fixed vertex and cannot both be selected. For even L the central edge is fixed: omitting it allows any matching on the left m vertices and its mirror; selecting it additionally removes the adjacent pair, leaving m−1 vertices. Therefore the graded count of self-converse unlabelled expansions is
```
S_T(z)=1/|G| Σ_{a∈A} ∏_{run cycles C of a}
   [P_L(z^c) if c even; R_L(z^c) if c odd], c=|C|.
```
Coset Burnside: on a G-orbit, the total number of anti-automorphisms fixing a member summed over members is |G| if that orbit is converse-fixed, zero otherwise. Hence (U+S)/2 is the converse-merged count within a self-converse core. For a nonself-converse core pair one uses the orbit count of one side.

Example: one transitive run of length six has U=1+5z+6z²+z³ and S=1+z+2z²+z³; among three added vertices there is exactly one class and it is self-converse. The reduced H63 core's three named length-two runs may be counted by the same formula without assuming the automorphism action. Each term at j corresponds to H(T)3^j, not to a new 3-free atom.

Replay: 75,023 literal matching masks over L=1..22 counted under reflection; exact polynomial coefficients match.
```json
[{"L":1,"total":[1],"ref":[1]},{"L":2,"total":[1,1],"ref":[1,1]},{"L":3,"total":[1,2],"ref":[1,0]},{"L":4,"total":[1,3,1],"ref":[1,1,1]},{"L":5,"total":[1,4,3],"ref":[1,0,1]},{"L":6,"total":[1,5,6,1],"ref":[1,1,2,1]},{"L":7,"total":[1,6,10,4],"ref":[1,0,2,0]},{"L":8,"total":[1,7,15,10,1],"ref":[1,1,3,2,1]},{"L":9,"total":[1,8,21,20,5],"ref":[1,0,3,0,1]},{"L":10,"total":[1,9,28,35,15,1],"ref":[1,1,4,3,3,1]}]
```
Three old roots: S297 blue cyclic origin reflection; S270 stabilizer-weighted Burnside; S302 finite exact ternary-resource ladders. Parmenides's multipartition Smith result similarly depends on keeping named roles before quotienting; Cauchy's S293 neutral padding changes the available runs without changing H. This formula counts only the inverse peel fiber of a fixed reduced core; it is not A000568 in general, nor a proof of Chan–Pak.
