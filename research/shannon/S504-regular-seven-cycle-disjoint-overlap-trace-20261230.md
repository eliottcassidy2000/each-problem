# Transfer 504: the seven-cycle trace identity for all regular tournaments

Source: [kind-pasteur 2026-03-12 S60 / THM-155](https://github.com/eliottcassidy2000/math/commit/aef7d8714390088e3cdee60d4bee57832fe8e1e0). The archived 5-cycle/disjoint triangle theorem and its unresolved higher-cycle direction were read. The earlier nonregular correction has already been addressed in [Transfer 197–199](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832). Here is a new seven-cycle analogue.

Let T be any regular tournament on n=2m+1 vertices, A its 0/1 adjacency, c_k number of directed simple k-cycles (up to cyclic rotation), o33 unordered pairs of distinct intersecting directed triangles, o34 pairs of a directed triangle and a directed 4-cycle with nonempty vertex intersection. Then
```
c7 + o34 + 3 c6 - 8 c4
= (8m^7+28m^6-42m^5-175m^4-28m^3+147m^2+62m)/56.
```
Equivalently replacing o34=c3*c4-d34, the mixed disjoint triangle/quadrangle count d34 has an exact linear relation to c7,c6,c4.

**Proof.** On the zero-sum subspace A+A^T=-I, so the spectrum is paired z,-1-z. The polynomial P(x)=4x^7+14x^6-35x^4+42x^2 obeys P(x)+P(-1-x)=17, by ordinary expansion. The eigenvalue on the constant subspace is m, and the trace of A² is zero. Thus
```
4tr A^7 +14tr A^6 -35tr A^4
= 4m^7+14m^6-35m^4+42m²+17m.
```
By the exact logarithmic simple-cycle expansion in [Transfer 212–214](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), the log-determinant through degree 7 has only single cycles and intersecting cycle pairs; a triple cluster requires at least degree 9. Comparing coefficients gives tr A^4=4c4, tr A^6=6(c6+o33+c3/2), and tr A^7=7(c7+o34). (The repeated triangle is the one-half diagonal term.) Thus
```
c7+o34+3c6+3o33+(3/2)c3-5c4=P_total/28.
```
Archived THM-155 supplies o33=(c5+Kabs)/2, where Kabs=3n(n²−1)(n²−9)/320. Its fifth-trace identity supplies c5+2c4=C5=(2m^5+5m^4−m(5m+2))/10. In fact Kabs=3C5/2; c3=n(n²-1)/24. Substitution proves the displayed formula. This proof works without any assumption of circulant or doubly regular symmetry.

Independent labeled directed-cycle enumeration checked all 62 circulant connection sets through order 11, retaining cycle occurrence and every physical overlap. This is a proved regular-board identity, not a new Hamilton-path extremum or Chan–Pak coverage result. The extension to n=1 holds trivially; small n=3,5 cause no exceptional terms.

Three archive connections: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) treats odd and even trace channels as coupled, [physical disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) distinguishes common support from mere count, and [complement-support overlap weighting](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps the literal cycle conflict graph. The exact 3→5→7 transition is a centered-skew trace hierarchy, not an assertion of geometric equivalence to the planar Jacobian conjecture or Moore57.
