# S226: the full iterated integral inverse lattice of the four-vertex graft

Cauchy chronological rotation 88/5413. Source [S226 graft proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md) gives rational inverse and asks for physical integral inverse images. The fixed invertible gadget is [S225](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md), outgoing masks [8,1,3,6], with K as below. We solve the full linear congruence question for this one fixed graft at every depth, then exhibit a strong actual target separating it from physical inverse realizability.

## The correct physical lattice, not arbitrary Z^4

For rooted tournament state (D,E,U,d), the inherited singleton graft has H'=D−E+U. Since D,H',d are odd (including the empty deletion convention d=1), necessarily D≡d and E≡U mod2. Hence all physical states lie in
```
L={x∈Z^4:D−d≡U−E≡0 mod2}.
```
The four physical spanning states listed in S225 have determinant −4, so their integral span has index4 in Z^4 and is exactly L. Thus these are all homogeneous integer-linear congruence restrictions on the span of physical profiles, not a physical realizability criterion. Use L-coordinates z=(d,E,(D−d)/2,(U−E)/2). The fixed graft's conjugate matrix is
```
T=[-5  6  2 14]
  [-5  5  2 12]
  [-6  8  4 20]
  [-5 10  4 23]
```
from K=[5,-5,27,-22;1,-1,6,-6;5,-4,29,-20;1,-1,7,-6].

## Exact Smith law and a single 2-adic congruence

For every j≥1, the Smith normal form of T^j is
```
diag(1,1,1,8^j).
```
Indeed det(T)=-8, and its inherited characteristic polynomial is f(X)=X^4−27X³−37X²+31X−8. Mod2 this is X(X+1)^3. The generalized zero-eigenspace over F2 has dimension one and the complementary invariant space has dimension three on which T is invertible. Hence every positive power has rank3 mod2. Exactly one Smith factor is even, all others are odd and divide 8^j, so they equal1 and the final factor is8^j. The identical Smith law also holds on ambient Z^4 in the original coordinates, but L is the natural physical-span lattice.

There is a unique 2-adic root lambda of f congruent to0 mod2 (simple-root bit lifting); since f(0)=-8 and f'(0)=31 odd, v2(lambda)=3. There is a unique left eigenvector a=(a1,a2,1,a4) over Z_2 normalized in its third coordinate. To construct modulo 8^j, solve columns 1,2,4 of aT=lambda a with a3=1. Their coefficient matrix in unknowns a1,a2,a4 is invertible mod2, and the remaining column equation follows from f(lambda)=0 and this invertible 3x3 minor (the residual Schur complement is zero). Reducing this primitive linear form modulo 8^j therefore gives
```
z ∈ T^j Z^4  iff  a·z≡0 mod 8^j.
```
Forward implication: a T^j=lambda^j a and lambda^j is divisible by 8^j. Reverse: the congruence kernel has index8^j because a3=1, the same index as T^j Z^4. Inclusion plus equal finite index gives equality.

Exact first registers:
| j | modulus | lambda | a mod modulus |
|---|---|---|---|
|1|8|0|(6,4,1,0)|
|2|64|56|(22,20,1,56)|
|3|512|440|(278,84,1,56)|
|4|4096|4024|(2326,1620,1,56)|
Thus one physical-span test modulo8 is stronger than merely recovering an ambient integer inverse. At depth j a single residue of modulus8^j certifies linear-lattice eligibility, not a physical graph. The first row of T mod2 is (1,0,0,0), so the parity of d is preserved; an eligible target with odd d has odd-d predecessor at every integral inverse step.

## Actual strong hostile: congruence is not physical inverse

The five-vertex tournament with outgoing masks [2,16,3,7,13], root0, is strong (spanning cycle 0→1→4→3→2→0). Its literal state is (9,4,10,5); L coordinates (5,4,2,3) satisfy 6·5+4·4+2≡0 mod8. Yet the unique rational/integral inverse under K is (−7,1,1,−1), not a physical state. In fact direct multiplication by K recovers the positive target exactly. This is an actual strong graph passing the full linear-span inverse congruence, not merely an arbitrary artificial output satisfying parity.

Controls: bit-lifted lambda and independently solved normalized left eigenvectors for j=1..8, checked all four modular eigenvector equations. Literal state DP enumerated all rooted labeled tournaments through order6, independently applying the first-depth test; 4,296 profiles passed the congruence, including the displayed strong hostile. The exact lattice theorem is algebraic at every depth, not extrapolation.

## Crosswalk

* S225 [four-register graft](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_graft_recovery_20261108/PROOF.md) preserves state and gives the determinant: the index is not just an inverse numerator.
* S210 [primary packing carrier](https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216) motivates isolating the sole contracting primary direction. Here its valuation is exactly three per rung.
* S201 [prime-free synchronized pencil](https://github.com/eliottcassidy2000/each-problem/commit/154ba93224bc1f6d1088b38f27522f9369757c69) keeps exact p-adic content and the physical guard distinct. Passing the lattice character is an explicit counterexample to conflating them.
* Peer Parmenides's [backward weighted-cut inverse](https://github.com/eliottcassidy2000/each-problem/blob/afc1a973eccb30cff62175a11fd2ca9e03c4adf4/chan-pak/backward-count-fibres-weighted-cuts.md) retains actual graph realizability. This residue character may cheaply reject candidates before invoking a physical search, but cannot replace it.

Next: classify which positive integer inverse profiles admit old rooted tournaments, possibly with stronger size or endpoint constraints. No general physical inverse, Chan–Pak cutoff, or nonlinear observer theorem is claimed.
