# Lucas torsion clock: complete Smith decomposition by parity of the half-period

Chronological transfer 301/5415, manifest index 4946. Source: [archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3138-from-opus-2026-09-30-opus-s15-eleventh-note-unit-m.md).

The archived S15 eleventh note connects Mersenne, Fibonacci monodromy and Collatz clocks by unit-minus-one fixed-point counts. Strengthen the Fibonacci side from order to the entire group. Put Q=[[0,1],[1,1]], with F_j Fibonacci and L_j Lucas numbers. The finite fixed-point group of Q^j acting on R²/Z² is isomorphic to coker(Q^j−I) (invertible over Q, so multiply a representative by Q^j−I). Its Smith factors are:

* j odd, 3∤j: (1,L_j).
* j odd, 3|j: (2,L_j/2).
* j=2m with m odd: (L_m,L_m).
* j=2m with m even: (F_m,5F_m).

Factors equal to 1 mean trivial cyclic summands. Proof. For j odd, the first Smith factor g is the gcd of the entries of Q^j−I. Mod g, Q^j=I, so determinants give −1≡1 mod g and g divides 2. Mod2, Q has exact order 3; hence g=2 iff 3|j. The determinant has absolute value L_j by det(Q^j)=−1. For even j, left multiply Q^{2m}−I by unimodular Q^(−m). Cayley–Hamilton gives Q^m+(−1)^m Q^(−m)=L_m I. If m odd, the resulting difference is L_m I. If m even, it is 2Q^m−L_m I = F_m(2Q−I) using Q^m=F_m Q+F_(m−1) I and L_m=F_m+2F_(m−1). The primitive matrix 2Q−I has determinant −5 and entry gcd 1, so its Smith factors are 1,5.

In particular n=4 gives (1,5), n=6 gives (4,4), n=8 gives (3,15), n=10 gives (11,11), n=12 gives (8,40). The clock orders in S15 are recovered but the character group has different invariant-factor patterns even at similar orders. The two equal lines at twice an odd period are a genuine algebraic splitting, not merely a repeated integer in a table. Compare with the archive's marked Laplacian dual-lattice split; fixed-point order alone would not identify that pairing either. Collatz's scalar clock Z/(2^A−3^p) is cyclic by construction: it has no corresponding two-coordinate Smith split unless extra geometry is introduced. The unit-minus-one analogy therefore does not identify the actual carry image or prove a cycle exclusion.
