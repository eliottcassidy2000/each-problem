# Root-free three-axis Kummer primality certificate

2027-01-02. This complements our [CM square grid](https://github.com/eliottcassidy2000/each-problem/commit/46c5deaf56303b888c40c1ee051f242696dee3f0) and [Ramanujan's one-point CM witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798851303081459). It avoids supplying any square roots, any CM endomorphism identities, or even an elliptic point as a witness. No missing Sierpiński prime is found.

## Three x-directions are enough

Take odd N>1, a,b modulo N with gcd(4a^3+27b^2,N)=1, and ell>=1 satisfying 4^ell>(N^(1/4)+1)^2. On homogeneous Kummer x coordinates define

D(X:Z) = (X^4-2aX^2Z^2-8bXZ^3+a^2Z^4 : 4Z(X^3+aXZ^2+bZ^3)).

Require three initial affine x values. Iterate D ell times on each, using polynomial residues modulo N. Require the top (ell-1) denominators to be units and their three pairwise cross differences X_i Z_j-X_j Z_i to be units. Require final denominators zero modulo N and final numerators units.

Then N is prime. Indeed for every p|N these homogeneous iterates are the Kummer doubling map of E:y²=f(x)=x³+ax+b. The discriminant check implies the map has no common numerator and denominator zero: at a root f(x)=0 the numerator equals (3x²+a)²; infinity also has nonzero numerator. Each starting x is the x-coordinate of a point on E or on its nonsquare quadratic twist d*y²=f(x) over F_p. A root f(x)=0 may be assigned to either. The same D works on both, by passing to F_(p²) and multiplying y by sqrt(d). All three top values are distinct nonzero 2-torsion. At least two initial points are on the same twist (two colors, three objects); their top points are independent in its rank-two 2-torsion. Hence that one curve contains (Z/2^ell)^2. Hasse gives 4^ell <= (sqrt(p)+1)^2, excluding a least prime factor p<=sqrt(N) of any composite.

For a prime N on any of the five norm rays with m>=ell, the previous CM theorem guarantees a full rational 2^ell grid. Choose P,Q,P+Q with independent top P,Q. Their top three x coordinates are distinct and yield this certificate. Thus for sufficiently large candidate exponents the condition is an exact iff, with only the curve coefficients and THREE scalar x residues as witnesses. This is an alternative certificate, not a faster search algorithm.

The third axis is genuinely needed in this unrestricted x-only formulation. If one supplies only TWO x residues, even pairwise unit top separation and the Hasse threshold do not guarantee primeness. A way to safely use two is to provide a square-unit witness for f(x_1)f(x_2) modulo N (assuming both are units). Then their square classes coincide at every prime divisor, so the usual two-axis argument holds. A Jacobi-symbol equality alone would not guarantee this.

## Exact checks, including squarefree composite

Use ell=3. Each row is (X:Z) from the initial value through three polynomial doubling applications. All unit checks and inequalities verified by BigInt residue arithmetic.

N=449, a=6,b=4:
- 0:1 -> 36:16 -> 77:221 -> 359:0
- 51:1 -> 87:228 -> 6:53 -> 122:0
- 111:1 -> 86:343 -> 42:221 -> 394:0

N=641, a=1,b=68:
- 48:1 -> 344:542 -> 20:636 -> 44:0
- 67:1 -> 90:435 -> 330:513 -> 407:0
- 124:1 -> 571:5 -> 484:372 -> 601:0

COUNTEREXAMPLE to two-axis root-free verification: N=1457=31*47=1+91*2^4, a=1,b=440.
- 188:1 -> 471:1149 -> 487:692 -> 4:0
- 1092:1 -> 449:1300 -> 227:60 -> 1400:0

All stated unit checks hold for these TWO rows, and 64>(1457^(1/4)+1)^2. At p=31 the starting x are 2 and 7, f(x)=16 and 15, respectively square/nonsquare. At p=47 they are 0 and 11, likewise square/nonsquare (f values 17 and 43). The two rows are on opposite twists, so they do not create a rank-two grid. This counterexample is even squarefree, on the same dyadic form, and requires no perfect-power pathology. It does not disprove any of the five missing prime candidates.

To reproduce, use the displayed polynomial map modulo N, test gcd of top Z and top cross differences, and check final (unit:0). No modular square root or inversion is used. In particular the three-axis verifier avoids the endomorphism construction cost in the peer's more economical one-point method, at the price of one more Kummer chain.
