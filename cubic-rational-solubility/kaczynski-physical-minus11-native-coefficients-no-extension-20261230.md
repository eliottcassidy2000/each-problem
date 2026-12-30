# Minus-11 physical triangle: coefficients recovered directly in L

This extends Gauss's [physical rank-two cofactor theorem](https://github.com/eliottcassidy2000/each-problem/commit/c4902ce4342a75ea6f8ca136d3e32574e7e32335). Keep its characteristic, full-spark, rank-two and physical scalar hypotheses. We use its exclusion of noncirculant branches and its rigid circulant derivation, rather than independently claiming all those hypotheses have been audited on the actual Singer chart.

The normalized V is [[1,1,1],[1,A,B],[1,C,D]] with A=D=BC. Over the auxiliary odd-degree extension, Gauss puts it in diagonal-equivalent circulant form with coefficients a,b,c satisfying

    a+b+c=1, ab+bc+ca=1, abc=1/2.

They are roots of 2T³−2T²+2T−1. Row/column scaling leaves the first-row/column normalization unique. Using the circulant convention in the peer note, normalized entries are

    A=D=a²/(bc)=2a³,
    B=ab/c², C=ac/b².

(Interchanging the two off-diagonal labels just exchanges b and c.) These give completely native formulas, with NO auxiliary root extraction.

First a³=A/2 and a²−a+(1−A)/2=0. Multiplying the latter by a yields (A+1)a=1. In particular

    a = (A+1)^(-1) ∈ L.

There are three possible A-values, and each satisfies the native monic polynomial

    A³+A²+A−1=0,

obtained either from a=1/(A+1) or from symmetric sums: the A-values have sum −1, pair sum1, product1. Its discriminant is −44, the same squareclass −11. Next

    B+C = 4a³(b³+c³) = −A(1+A),
    B−C = 4a³(b³−c³) = 4a³(b−c)((b+c)²−bc) = −4a⁴(b−c).

The last identity uses (1−a)²−bc=−a from the given symmetric sums. Thus b+c=1−a and b−c=−(B−C)/(4a⁴) are both in L. Since char≠2, b and c themselves are in L.

Consequently the physical three-transposition exception forces the entire splitting field of the FIXED rigid cubic over the base to be contained in the original splitting-coordinate field L, not merely in its odd-degree enlargement. In particular if L/E is cyclic cubic and the rigid cubic remains irreducible over E, then L must equal its splitting field over E (and −11 must be square in E). If the rigid cubic already splits over E, all normalized entries A,B,C,D are in E. Over characteristic zero an odd-degree or any real-embeddable E cannot contain √−11, so the global exception is impossible under cyclic descent, although exceptional finite residue places genuinely exist (Gauss's 47 example).

This also gives a particularly small finite bad-place compiler: the native matching exception requires A=D=BC, A³+A²+A−1=0, B+C=−A(1+A), after the concrete normalization; denominators must be tracked when reducing. At any good inert place where one of these polynomial equalities fails, the earlier six-match gate produces a smooth residue point. If one of the differences is nonzero over the global field, its norm bounds the finite candidate exceptional primes. A finite candidate-exception list is not a global rational point, nor does it rule out bad places with all equalities reduced true.

The argument removes the ambiguity of choosing a cube root during normalization; it does not replace the actual Singer/transitive geometric guard or solve the smooth genus-one arithmetic.
