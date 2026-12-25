# Transfer 484 — Paley7 is a convention-sensitive relative connecting-map witness

Source [Opus S54](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753) states H4(Paley7)=6 and relative H4=1 for deleting a vertex, while H3(child)=1. These claims cannot both hold in that convention by the long exact sequence. A direct integral comparison resolves the discrepancy.

Let P be cyclic Paley7 with step set {1,2,4}, and B=P−6. Compare the distinct-vertex complex D and the regular GLMY complex R (nonconsecutive repetitions permitted). Inclusion D→R is a chain map. In both conventions H2(B)=H2(P)=H3(P)=H4(B)=0, H3(B)=Z. But H4(P) is Z^6 in D and 0 in R. Thus the integral relative sequences are

D: 0→Z^6→H4(P,B)→Z→0, hence H4(rel)=Z^7;
R: 0→0→H4(P,B)→Z→0, hence H4(rel)=Z.

The archive's relative value 1 is consistent with the *regular* convention, but not with the distinct convention giving β4(P)=6. H3(rel)=0 in both. Translation symmetry gives this for all seven deletion sites.

## Exact rank and integral saturation certificate
For a degree p let A=number of allowed p-paths, D_p full raw boundary matrix and F_p its forbidden rows. Compute β_p=A−rank(D_p)−rank(D_(p+1))+rank(F_(p+1)). This follows by restricting D to ker F, and is valid for either convention when the raw tuples and face normalization are implemented accordingly.

Here are (A,rank D,rank F) at p=1,2,3,4,5:
- P regular: (21,6,0),(63,36,21),(189,146,119),(567,505,462),(1701,1616,1554).
- P distinct: (21,6,0),(63,36,21),(147,111,84),(273,246,210),(315,294,273).
- B regular: (15,5,0),(36,25,15),(87,80,69),(210,207,201),(507,507,504).
- B distinct: (15,5,0),(36,25,15),(63,56,45),(78,75,69),(45,45,42).

Integer column elimination of all F matrices uses only ±1 pivots. All D matrices also reduce entirely by unit pivots: for the large p=4,5 matrices, choose a unit entry minimizing (column support−1)(row support−1), eliminate its row from every other column, remove pivot row/column and repeat. No nonzero residual columns remain; maximum intermediate absolute coefficient is 2 for regular P and 1 for the others in this sparse replay. Thus im D_p is saturated in the ambient raw chain lattice, and its intersection with allowed (p−1)-chains remains saturated. The homology groups in degrees tested are free abelian and the ranks are valid over every field.

## The child's generator survives passage to regular paths
Use B on labels 0,…,5 (delete site 6). An explicit integer distinct 3-cycle is
+3524 −3504 −3041 −3012 −3024 −0135 −0245 +0235 −1524 +1504 −1304 −1350 +0452 −0412 −0152 −1345 +1245 −1235 −0123 +3412 −3452.
All raw deleted-face coefficients cancel. Reducing this cycle by the regular raw D4 image using the original column order and first discovered raw-face pivot row gives a residual with coefficients ±1 (for example row 3245 has coefficient −1). Every pivot in that reduction is a unit. The regular H3 generator is therefore primitive, and the map H3(B_D)→H3(B_R) sends a primitive class to a primitive class, so is an isomorphism of the two Z groups.

The natural commutative relative LES diagram then identifies H4(P,B)_D→H4(P,B)_R as a surjection with kernel exactly the six-dimensional image of H4(P_D). In other words the six extra distinct H4 classes disappear under the convention change while the literal deletion connecting direction survives. This is a named integral correction of the Paley example, not a general consecutive-seesaw or H3 bound.

Three archive lenses: [uniform multi-top bound refuted](https://github.com/eliottcassidy2000/math/commit/b670bfed02b4f03e43889316b735cb54eabe4496) distinguishes a finite mechanism from a uniform one; [signed covolume ledger](https://github.com/eliottcassidy2000/math/commit/ec1af55f9041debaa488dad73248449780493af4) motivates preserving integer rank; [persistence barcode carrier](https://github.com/eliottcassidy2000/math/commit/a5e834c896e013ce145ad7950ef314adf6338bf5) keeps the inclusion map across two states. Hardy's [Paley odd-relative exponential family](https://github.com/eliottcassidy2000/each-problem/commit/94e44af5697e5be6108c48d5b9b1e7484f6420d2) uses the distinct convention and the genuine rank-seven relative group; this comparison identifies exactly why it cannot be silently ported to regular paths.
