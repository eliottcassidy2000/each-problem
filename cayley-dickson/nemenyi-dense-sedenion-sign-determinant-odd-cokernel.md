# Dense signed sedenions: exact determinant distribution and odd-primary discriminant group

Source: [S116 tower defect and determinant polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session116_dimension_owner_towers_20261030/tower/TOWER_DEFECT.md). Use exactly its canonical Cayley–Dickson multiplication and integer basis. Let x=(a,b) have all sixteen coefficients independent signs ±1; this is a dense sign source, NOT the sparse real zero-divisor cone.

In the source determinant theorem N=16, |Im a|²=|Im b|²=7, and S=<Im a,Im b> is the sum of seven independent signs. Thus Δ=49-S², and
```
det L_x = 2^20(15+S²)^2.
```
Every such input is real nonsingular. The complete distribution is
```
|S|   probability   determinant                 odd-primary coker
1      35/64        2^28                        trivial
3      21/64        2^26 * 3²                   C3 × C3
5       7/64        2^26 * 5²                   C5 × C5
7       1/64        2^32                        trivial
```
The probabilities are binomial counts of the seven products. In particular the only possible bad odd primes are 3 and5, with exact probabilities 21/64 and7/64 and no overlap. Every input is singular modulo2: in the signed-XOR basis each coefficient of every column is a sign, so L_x mod2 is the all-ones 16-by-16 matrix of rank one. The dyadic invariant factors beyond their total valuation and rank-one residue are not classified here.

## Why the odd cokernels really split
The source real spectrum implies the integer polynomial identity for G=L_x^T L_x:
```
(G-NI)[(G-NI)^2-4ΔI]=0,
char_G(X)=(X-N)^8 [ (X-N)^2-4Δ ]^4.
```
Both are polynomial matrix identities over Z, since established for every real input. Reduce at a bad odd prime p=3 or5. Here N=16 remains nonzero and 4Δ=N² mod p, so the annihilating polynomial has three distinct roots 0,N,2N in F_p. Hence G is diagonalizable there, with nullity4 and rank12 by its characteristic polynomial. Sylvester rank inequality gives rank G>=2 rank L_x-16, so rank L_x<=14 (nullity>=2). Conversely its integer determinant, as displayed, has p-adic valuation EXACTLY2, so at most two invariant factors are divisible by p and the rank mod p is >=14. Equality proves that exactly two Smith factors contain p, each once. This gives the indicated elementary abelian odd-primary cokernel, not merely its order.

For example the probability 7/64 is the binomial mass of |S|=5 and 21/64 of |S|=3; these familiar seven and21 counts here arise from inner-product sign patterns, not Fano incidence or forbidden Hamilton counts. The S115 odd-eighth masses come from group order, S112 norm sign rectangles from composition validity, and S96 tournament skew discriminant groups from perfect alternating pairings. The real sedenion matrix has the displayed odd square group orders on this restricted dense source, but this does not equip it with the same alternating pairing, nor identify it with a Sha. No general higher-stage determinant claim is made.
