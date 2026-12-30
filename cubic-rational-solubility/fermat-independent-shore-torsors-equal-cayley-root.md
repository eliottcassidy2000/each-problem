# Two arithmetically independent smooth shore torsors on the synchronized Cayley-root locus

30 December 2026. This is a **counterexample to a universal arithmetic identification of the two norm-plane torsors**, even with the common Cayley scalar and the nonzero rectangle/reciprocal guards. It does not claim that an ambient ordinary fifteen-node cubic has been constructed from this data.

## 1. Local opposite-shore lemma

Let A,B be cubic étale algebras over a p-adic field k with residue characteristic different from 3. Assume A is split, B is the unramified cubic field, and T:B_0→A_0 is an isomorphism of their integral trace-zero lattices. Write T* for the trace-pairing adjoint; it too is integral unimodular because the trace pairings are unimodular on the trace-zero direct summands. Here A_0,B_0 denote trace zero. Define
```
C:  N_A(t+Ty)=κ N_B(y),   y∈B_0,
C': N_B(u+T*x)=κ N_A(x),  x∈A_0.
```
If κ≠0 has positive valuation, then C'(k)=∅: in integral projective coordinates normalize (u,x) to be primitive. The reduction of u+T*x is nonzero in the residue field of B, since trace separates the constant and trace-zero parts and T* is invertible. Thus its norm is a unit, while the RHS is divisible by the uniformizer. Conversely C has a point: choose y with Ty reducing to a triple of distinct scalars of sum zero, e.g. (-1,0,1). At t equal to the negative of the first scalar the reduction of the equation has a simple root in t. Hensel lifts it with y held fixed. This argument reverses when A is the unramified cubic field and B is split. Neither direction assumes an actual global rational point on C or C'.

## 2. Explicit synchronized global chart

Use the independent cyclic cubic fields
A=Q(a), a³+a²−2a−1=0 (discriminant 49),
B=Q(b), b³−3b+1=0 (discriminant 81).
Both polynomials have no rational root. Both have square discriminant, hence cyclic Galois group; they are distinct since at 13 the first splits and the second is irreducible. Their trace-zero bases are
```
A: U=3a+1, V=3a²−5;
B: b, W=b²−2.
```
Let L:B_0→A_0 send b→U, W→V. The trace Gram matrix of the B basis is [[6,-3],[-3,6]]. In split coordinates let T have entries
```
T_ij = s + ((2U_i+V_i)b_j+(U_i+2V_i)W_j)/9.
```
Its row/column sums are 3s, and its restriction to trace zero is L; its transpose is the trace adjoint in split coordinates. The trace-zero bases are integral bases locally at 13 and 19, since the field discriminants and the basis changes (including the factors 3) are prime to both. Thus the local lemma applies on both sides.

Choose cyclic root orders a,a²−2,(a²−2)²−2 and b,b²−2,(b²−2)²−2. Write q_π=6s−Σ_i T_i,π(i) (the actual balanced height permutation factors). Define E=Π_even q_π and O=Π_odd q_π. Exact multiplication gives
```
E = 27s³−63s−28,  O = 27s³.
```
For replay, if Q_π=9(q_π−3s), then in the tensor basis a^i b^j, i,j=0,1,2 in lexicographic order, the three even Q are
```
[-54,9,27,18,-18,-9,36,-9,-18]
[36,-27,-18,18,9,-9,-18,18,9]
[18,18,-9,-36,9,18,-18,-9,9]
```
and the odd Q are all zero. Multiplying (27s+Q) and reducing by the two monic cubics gives constant coefficient −20412, linear −45927, quadratic 0, cubic 19683 on the even side; the odd side has only cubic coefficient 19683. Divide by 729.

Set
```
s=4558412,
K=Q(w), w²=EO,
κ=−E−O+2w.
```
This is precisely a synchronized common Cayley root, not an arbitrary independent norm scalar: compare [the necessary equal-root law](https://github.com/eliottcassidy2000/each-problem/commit/0f7f2f484d66f0da234346502b500cc3368c2e37). The sign of w remains part of the common marked chart. E,O are nonzero and unequal. Moduli give the following exact check:
```
p       s     E     O     EO
13      1     1     1      1
19      8    11    11      7
127     1    63    27     50
251     1   187    27     29
```
Since 29^125=-1 mod251, EO is nonsquare and K is a quadratic number field. Hence it is disjoint from both cubic fields and their compositum, and both shore actions remain independent cyclic C3. The roots w≡1 mod13, w≡11 mod19, w≡47 mod127 lift to embeddings K→Q_p by Hensel. At the first two places κ has positive valuation, since E≡O≡w; κ is nonzero globally because E≠O.

At 13 the roots of the first cubic are 7,8,10 and the second has no root. At 19 the roots of the second are 3,7,9 and the first has no root. Both are unramified at the named primes. Applying the local lemma gives
```
place           C        C'
v13             YES      NO
v19             NO       YES
```
Thus neither of the two global plane cubics has a K-point, and their local obstructions are supported differently.

## 3. Smoothness and chart guards, not an ambient existence claim

At the specified 127-place the root lists can be ordered (24,36,66) and (13,40,74); they give, directly by the T formula,
```
T = [[95,73,89],[73,89,95],[89,95,73]],
q even/odd lists (3,3,3), (102,120,41) up to exchanging parity,
w=47, κ=4 mod127.
```
All six q are nonzero and each even q differs from every odd q: this verifies all nine nonzero rectangle contrasts over characteristic zero. The reciprocal node denominators w/(eo)−(9s−e−o), for e from the even list and o from the odd list, are (114,15,55), repeated 3 times; all nonzero. No claim is made about the remaining ambient conditions which might restrict such data further.

In y=(v,z,−v−z) the reduction of C is
```
t³+120 t(v²+vz+z²)+47v³+124v²z+110vz²+80z³.
```
The transposed matrix is the same so C' has the identical reduction. The 18×15 matrix of the three first derivatives multiplied by the six degree-two monomials has rank 15 mod127. To reproduce the minor, order monomials of fixed degree lexicographically by the exponent triples of (t,v,z) in increasing order; order rows by derivative t,v,z then the six degree-two monomials. Select zero-based rows (0,1,2,6,7,3,4,9,10,5,8,12,13,14,15) in that order. Ordinary elimination has nonzero pivots
```
120,120,120,96,99,120,120,20,18,120,41,75,36,53,82
```
whose product mod127 is 99. Thus every quartic monomial belongs to the derivative ideal. A nonzero common projective zero would force every quartic monomial to vanish, impossible. Both characteristic-zero curves are geometrically smooth.

## 4. Consequence in the actual Weil–Châtelet group

The [transpose-kernel matching isomorphism](https://github.com/eliottcassidy2000/each-problem/commit/ca139892a3cf275911d70e7b834af97565ad428f) gives the same geometric Jacobian, and [the matching parity law](https://github.com/eliottcassidy2000/each-problem/commit/3b6292381b1af78fafc1b7328e68fafb076d4934) descends the group identification over K because both cubic actions are even. Write J for the common identified Jacobian and ξ,ξ' for the two torsor classes in H¹(K,J). Each is killed by 3 because the plane has a K-rational hyperplane divisor of degree 3. Both have period exactly 3 by the local table. If aξ+bξ'=0 for a,b∈F3, restricting at v13 gives b=0, and restricting at v19 gives a=0. Hence they are **linearly independent over F3**. In particular the two sum/relative cocycle classes in [Hardy's decomposition](https://github.com/eliottcassidy2000/each-problem/commit/1bd2700e47074eec0bf00f78c0ed60927ebf5eeb) are also independent (the change-of-basis determinant −2 is invertible mod3).

This is stronger than the free formal boundary-lattice obstruction: the obstructions here survive in actual arithmetic cohomology. No universal nonzero F3-linear relation between the two torsors follows simply from the common Cayley root, matching maps, and displayed nonzero guards. Nor does a matching-independent transfer of local solubility follow. It does NOT rule out an additional restriction from the physical fifteen-node ambient cubic, establish any norm/CSA algorithm for all cubics, or imply that the ambient cubic is pointless.

## Cross-session lenses

- [Boundary versus interior tile placement](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61711-L61720): the same contained tiles change H at the boundary but not across interior shifts.
- [A finite Lee–Yang zero bank](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43473-L43482): the scalar nearest-root radius is a useful but incomplete observer of the literal 1716-row sweep.
- [A preserved tight deep-well margin](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13981-L13993): 14/183 in the reach API is stronger than retaining only the 1/14 existence statement.
The shared lesson is to keep the named local boundary rather than passing only the synchronized scalar.
