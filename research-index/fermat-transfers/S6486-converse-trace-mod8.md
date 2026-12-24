# Converse fixed trace and Hamilton count mod eight

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/f1_golden_half_pair_metagraph_20261201/README.md

Let an even-order self-converse tournament have an involutory anti-automorphism c. It fixes no vertex and hence no individual odd cycle. Let O be the number of odd cycles (even), B the number of unordered disjoint odd-cycle pairs exchanged by c, and F the fixed coordinate-coloring count of the source's packing action. For c-invariant packs the cycles are partitioned into pairs; a pack of 2r cycles contributes 2^r to F. Thus F≡1+2B mod4. Ordinary Hamilton count H=Σ_P 2^|P|, so H≡1+2O+4P2 mod8, where P2 counts all disjoint unordered pairs. Involutory action on those pairs gives P2≡B mod2. Therefore

H≡1+2O+2(F−1) (mod 8).

Equivalently (H−1)/4 mod2 equals O/2+B mod2. This refines the source's H≡1 mod4 obstruction and keeps two distinct marks: individual cycle orbits and crossed disjoint pairs. One cannot recover H mod8 just from F unless the total O mod4 is also supplied. For any even-order self-converse T and any odd anti-automorphism power yielding c, the relation holds; F and B may depend on c, but B mod2 does not, being P2 mod2. No identification of F with a fixed Hamilton-path trace and no Chan–Pak realization claim.

Example: ordered join of two directed triangles has O=2,B=1 (exchange blocks), F=3,H=9. The formula gives 1+4+4≡1 mod8. This is the exact next congruence beyond the half-pair mark. Compare the peer's weighted squarefree-core transfer, where coefficient extraction likewise cannot be treated as a multiplicative operation.
