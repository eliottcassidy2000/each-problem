# The real monodromy bridge: one Wallis read, two independent reads, and a shared board

Chronological transfer 1053; [S20ba cross-field dictionary](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). It correctly recognizes a hypergeometric coefficient but incorrectly identifies its monodromy with PSL(2,Z). The actual modular bridge requires a second (coefficientwise) Wallis read.

Let b_m=4^(-m)binom(2m,m), m>=0. A uniformly chosen directed arc in an order-(m+2) tournament is score-neutral upon reversal with probability b_m.

## 1. One read: exact infinite-dihedral equation, finite branch monodromy

The generating function y(z)=(1-z)^(-1/2)=2F1(1/2,1;1;z) satisfies
z(1-z)y''+(1-5z/2)y'-y/2=0.
Put w=sqrt(1-z). Reduction of order gives a second solution
y_2=w^(-1) log((1-w)/(1+w)),
since the reduction-of-order integrand is 1/(z sqrt(1-z)).
Choose a real basepoint 0<z<1 with w>0 and real logarithm there.

A loop around 0 acts by y_1→y_1, y_2→y_2+2πi y_1 (the log argument has a simple zero). A loop around 1 acts by y_1→-y_1, y_2→y_2 (w changes sign and the local logarithm is odd at w=0). Hence in ratio coordinate L=y_2/y_1 the generators are
T:L→L+2πi, R:L→-L.
The group of the full equation is infinite dihedral: R²=1, RTR=T^(-1), with T infinite order. The actual analytic branch y_1 alone has group C2. Neither is PSL(2,Z); the latter contains elements of order three, whereas the displayed dihedral group does not. The fundamental group of the sphere minus three points is free on two generators, not PSL(2,Z). The point 1 is an algebraic branch singularity of y_1, not an essential singularity.

## 2. Two independent reads: genuine elliptic periods and level-two monodromy

For two independent boards of order m+2 ask that each marked arc be score-neutral. The probability is b_m², so its generating function is the coefficientwise (Hadamard) square
F(z)=sum_{m>=0}b_m² z^m=2F1(1/2,1/2;1;z)
=(2/π) integral_0^(π/2) (1-z sin²θ)^(-1/2)dθ.
The last identity follows by binomial expansion and the Wallis integral. It agrees with [DLMF §19.5](https://dlmf.nist.gov/19.5). Under x=sin²θ this is a period of the Legendre family y²=x(1-x)(1-zx).

The equation is z(1-z)F''+(1-2z)F'-F/4=0. A period basis is (F(z),iF(1-z)). The logarithmic coefficient of F(1-z) at zero is -1/π: the integral near θ=π/2 has leading integral (2/π)∫ ds/sqrt(s²+z), giving -(1/π)log z. The regular singular equation has equal exponents zero, so its logarithmic part is exactly -(1/π)F(z) log z; all remaining terms are locally single-valued. By symmetry the coefficient at z=1 is the same. Thus the two based positive loops act by
around 0: F(z) fixed, iF(1-z)→iF(1-z)+2F(z);
around 1: F(z)→F(z)-2iF(1-z), iF(1-z) fixed.
These generate the projective level-two subgroup Γ(2)/{±I}, via the two elementary shears by ±2. For completeness, reducing the first column (odd,even) of a matrix congruent to I modulo 2 by these shears is an Euclidean algorithm: subtract an even multiple of the smaller entry from the larger, leaving magnitude <= the smaller and in fact strictly smaller by parity. Eventually the column is (±1,0), and the remaining upper entry is even. This proves generation projectively. In particular the full modular group is not the one-read monodromy; the level-two modular structure is a precise two-independent-read consequence.

## 3. Two reads on one board: an elementary exact correction to the elliptic series

Now use the two disjoint marked arcs of one order-(m+4) board, requiring each arc individually neutral. Denote the probability c_m. The [named 2×2 cross-board calculation](https://github.com/eliottcassidy2000/each-problem/commit/d1ce4e2bbd63747067a8f39b0f304c986d44629b) gives
c_m=b_m²[1/4 + (1/2)(m/(m+1))² + (1/4)m(m-1)/((m+1)(m+2))]
=b_m²[1 - 1/(2(m+1)) - 3/(2(m+2)) + 1/(2(m+1)²)].
This also holds at m=0,1 by the convention of out-of-range binomial coefficients.

With G(z)=sum c_m z^m and D=z d/dz, the exact differential relation is
(D+1)²(D+2)G=[D(D+1)²+1/2]F.
It follows directly by multiplying the coefficientwise rational multiplier. Equivalently
G=F -(1/(2z))∫_0^z F(t)dt -(3/(2z²))∫_0^z tF(t)dt +(1/(2z))∫_0^z [1/t∫_0^t F(s)ds]dt.
There is a tangible extra iterated-integration register on the same-board joint probability. This relation does not assert that G itself has precisely the same monodromy group as F. The initial probabilities c_0=1/4,c_1=3/32,c_2=37/512 match the exact order-four, -five, and -six enumerations from transfer 1049.

The exact square-root branch, elliptic period, and shared-board correction are three distinct operations: ordinary generating series, coefficientwise product for independent boards, and marked joint read. No product assumption is imported into the physical comparison.

## Crosswalk

- [Archive elliptic lag quotient with terminating hypergeometric law](https://github.com/eliottcassidy2000/math/commit/af393079f83bc556c8bd330037a8509846fa87c4): hypergeometric parameters and marked moments matter, not just the name of the function.
- [Archive finite Legendre bilinear form on Paley terminals](https://github.com/eliottcassidy2000/math/commit/153477e7ee81afab2a290a2b773c86ce8b93455b): there the Legendre connection has a physical finite-field Fourier carrier; here it is an analytic period of independent returns.
- [Archive Dwork versus elliptic-K3 determinants](https://github.com/eliottcassidy2000/math/commit/337a9f31ef30d8099f014f06e10f914584ed62ae): separating rank and comparison scope avoids identifying distinct period systems.
- [Peer's matching parity law and exact support](https://github.com/eliottcassidy2000/each-problem/commit/cdaca702a463884ee5825820c7974a45b7015d76): even two disjoint score reads on the same physical tape retain a joint parity restriction.
- [Atlas, marked mixed direction](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction): record which operation produces the extra relation and which observer forgets it.

Open: compute the minimal differential equation and full monodromy of the same-board G, and determine what happens with more than two marked pairs. Neither the Legendre period nor the group action proves a number-theoretic Hardy estimate or the original tournament conjectures.
