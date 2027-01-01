# S80 transfer: Petersen polynomial as an integral marked two-scalar operator

**Source:** complete [S80 Grand Rosetta Stone script](https://github.com/eliottcassidy2000/math/blob/ff46105d599338e488e6d3a91254a1cb08b985b1/04-computation/grand_rosetta_S80.py), [session receipt](https://github.com/eliottcassidy2000/math/commit/ff46105d599338e488e6d3a91254a1cb08b985b1). S79's exterior-cube construction preceded this. The source mixes exact identities and numerical correspondences; the latter are not equivalences of open problems.

## Exact theorem
Let A be Petersen adjacency, f(t)=(t−2)(t−3), F=f(A). Then
```
F=8I−6A+J=6L_P−L_K10.
SNF(F) = diag(1,2,2,2,2,4,20,20,20,0).
tors coker F = (Z/2)^4 ⊕ Z/4 ⊕ (Z/20)^3.
```
More generally on the edge-label augmentation lattice of Kneser KG(n,2), any row-sum-zero operator F=αI+βM^TM+γJ (M is unsigned vertex-edge incidence of K_n) has a canonical two-scalar decomposition over Z_p whenever p does not divide n−2. On the zero-sum lattice it acts by α on ker M (rank binom(n,2)−n) and by α+(n−2)β on M^TΛ_V (rank n−1). When both scalars are nonzero, the quotient by F on the full lattice differs by one cyclic boundary line of order binom(n,2). This line is represented by the image of any marked edge. This last correction may not be discarded even when the rational eigenspaces have been determined.

## Proof
Index the ten Petersen vertices by pairs of a five-set. Then A=J+I−M^TM. The incidence identity on the five vertex coordinates is MM^T=3I+J, and the Petersen identity A²=2I−A+J gives F=2I+6M^TM−5J. This verifies row sum zero, and the rational eigenvalues are 0 once, 2 five times, 20 four times. Their product divided by 10 is 512000, independently giving the order of the torsion group by the cofactor identity.

For general n≥3, set v=binom(n,2), Λ_E=ker(sum:Z_p^v→Z_p), Λ_V=ker(sum:Z_p^n→Z_p). The map M preserves zero sum because sum(Mx)=2 sum(x); M^T likewise because each vertex lies in n−1 edges. As MM^T=(n−2)I+J, on Λ_V the map is n−2 times the identity. When p∤(n−2), every x∈Λ_E decomposes uniquely as
```
x = [x−(n−2)^(-1)M^T Mx] + (n−2)^(-1)M^T Mx.
```
The first term lies in ker M, the second in M^TΛ_V. Thus the two scalar factors above give an actual integral local direct sum, not just a characteristic polynomial. If neither scalar vanishes, the rational kernel of F is the constant line. Globally F Z^v/FΛ_E is cyclic of order v: its kernel under Z^v→FZ^v/FΛ_E is Λ_E+Z·1, and the sum map identifies the quotient with Z/v. Its marked generator is F e for any named edge e. Consequently the torsion of coker F is (Λ_E/FΛ_E)/<F e>.

At n=5, p=2 the decomposition gives Λ_E/FΛ_E ≅ (Z/2)^5⊕(Z/4)^4 over Z_2. The boundary generator has order2 there, and F e=1 mod2 by the original formula. In particular it is not divisible by2 in that quotient (FΛ_E⊂2Λ_E, and its reduction in Λ_E/2Λ_E is nonzero). An order-two element of this group not in 2G can be taken to one of the order-two direct summands by an automorphism: its low-factor projection is nonzero and the remaining high-factor components have order≤2. Taking the quotient removes precisely one Z/2. At p=5 the same decomposition gives (Z/5)^4; the order-5 boundary removes one dimension. All other primes have no torsion by the cofactor order. Combining gives the stated Smith list. This proof is local integral algebra; no integer-elimination certificate or Lean replay is claimed.

## Source corrections and transfer
The script correctly gives the Petersen adjacency eigenvalues 3,1,−2 and its determinant 48. Its dictionary says there are 24 pentagons: in fact there are 12. As the graph has girth 5, every closed 5-walk is a simple 5-cycle traversal. Thus 10 c_5=tr(A^5)=3^5+5−4·2^5=120. The script's partition entry p(24)=1575 is correct but its accompanying expression 3²·2+3²·7=81 is not. Likewise the identity I(K_3 ⊔ kK_1,2)=7·3^k is a graph identity and does not establish which counts can occur as Hamilton paths of a tournament. A correspondence between integers, modular-form coefficients, Lie ranks, and codes requires an actual functor before it transfers a theorem. The new two-scalar decomposition is a literal incidence functor.

Three contrasting lenses: [marked root lattices and Smith splitting](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9), [archived prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [named Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249). The omitted primes dividing n−2 require a different lattice analysis; no universal related tournament-Hamilton extremum is established.