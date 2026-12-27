# Transfer 160 — skew Smith form is not subsumed by the Pfaffian

Frozen index 4805, klein July21 S399, math commit 10283104d3d0037b06da6d1bd8928faa9206f74d. The atlas dismissed skew SNF after odd n≤5 and even numerical checks. Later ramified DRT work already shows nontrivial Smith profiles; here is a small exact two-rail refutation even when the total Pfaffian agrees.

Use lexicographic upper-triangle masks with bit1 meaning skew entry +1; all below refer to skew adjacency. On six sites take masks 80 and 2; each has |Pf|=3 and rank mod3=4. Their all-ones column lies in the first matrix's image mod3 but not the second's: appending 1 gives ranks 4 and 5 respectively. On four sites take mask2, with |Pf|=3, rank2 mod3, and augmented rank3. All these are directly verified by alternating Pfaffian expansion and ordinary modular elimination.

Join each six-tournament to the same four-tournament, all cross arcs from first to second, so skew block matrix is [A,11^T;−11^T,B].

**Pfaffian:** any pairing across the two even shores uses an even number of cross edges. Contributions with ≥2 crossing pairs cancel because the cross block has rank one (equivalently the associated exterior 2-form has square zero). Thus Pf(join)=Pf(A)Pf(B), of absolute value9 on both rails. Their determinant is 81.

**Rank mod3:** if 1 lies in im(A), write Ax=1. Alternation gives 1^Tx=x^TAx=0. A congruence shear using x eliminates the cross block, leaving rank(A)+rank(B)=6. If 1 lies in neither im(A) nor im(B), any kernel pair (u,v) must have both A u=0 and B v=0 and both 1^T u=1^T v=0: otherwise 1 enters one of the images. Each of the two two-dimensional kernels loses one dimension because im(A)=ker(A)^⊥ for alternating A (and likewise B). Thus full nullity2 and rank8. Direct modular elimination on the two ten-site joins confirms ranks6 and8.

Since both determinants are 3^4, the first join has p-primary cokernel (Z/3)^4, and the second has (Z/9)^2 (alternating Smith invariants occur in equal pairs). All other primes have no torsion; the total integer Smith profiles are respectively (1^6,3,3,3,3) and (1^8,9,9). A single diagonal sign switch reverses the sign of a Pfaffian without changing its absolute value or Smith form, so one may also make the signed Pfaffians equal if desired. These are explicit equal-Pfaffian counterexamples at n10; no minimal even threshold is asserted.

Odd-order nontriviality is already visible at n7: Paley7 has skew square J−7I, kernel rank1, and every six-site principal Pfaffian has absolute value7 (adjugate proportional to J and pseudo-determinant 7³). Its alternating Smith pairs are 1,1,7, with final free coordinate. This contrasts with transitive order7, which has all unit nonzero factors. The older n5 census cannot establish odd-order degeneration.

**Bicycle space clarification:** the original complete-graph arc cut and cycle spaces have intersection dimension 0 at odd n and n−1 at even n, because the binary Laplacian of K_n is nI+J and the bicycle dimension is nullity minus one. This is different from the actual quotient metagraph bicycle space, which the later network/electrical archive studies (e.g. results/metagraph_order8_electrical_20261023 and incidence wiring at revision 88d56d5a804aa3b767b7de40adc3992de29db6c2). Do not transfer the K_n parity formula to a quotient graph without its actual incidence matrix.

This closes the specific atlas claim in the opposite direction. It also answers a structural question behind the recent ramified DRT shift: the named boundary line 1 can glue two nonunit factors into one deeper pair without changing their total determinant.


## Exact minimal even order, including strong tournaments

Switch vertex 1 in both ten-site joined witnesses (indexing from 0). Direct reachability checks from every vertex give strong connectivity in both cases. Diagonal switching preserves Smith factors and |Pf|; relabel by an odd permutation if necessary to match Pf signs exactly. Thus even the strong restriction admits the counterexample at order10.

Independently enumerated every isomorphism class at even orders 2,4,6,8 (1,4,56,6880 classes). For each skew matrix, compute Pfaffians on all even subsets by alternating expansion at the least site, take g_k=gcd of the size-2k principal Pfaffians, and extract alternating Smith factors g_k/g_(k−1). This formula follows from invariance of the ideal of size-2k Pfaffians under integral congruence and the alternating Smith blocks. No collision of profiles at the same absolute Pfaffian occurs below10. At n8 the available absolute Pfaffians are 1,3,5,7,9,11,13,15,17,19,21,23,25,27,31,33,35,49. All except49 have paired profile (1,1,1,Pf); 49 has (1,1,7,7). At n6 the values 1,3,5,7,9 have profiles (1,1,Pf); n4 values1,3 have (1,Pf). Therefore 10 is the exact least even order of unequal Smith form at equal absolute Pfaffian, and the same threshold holds when both tournaments must be strong. This is a finite-complete minimum check followed by a literal construction, not a general formula for later orders.
