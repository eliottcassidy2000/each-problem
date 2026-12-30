# Ordered projection stages explain variable saturated angular derivatives

2026-12-30. Positive complement to the [universal two-port contact obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a20c012a8fb92a8d1049780a965499510477a697) and the peer's polynomial Schur isometric factorization in the shared discussion. This explains why a physical stable polynomial can have a small ordered-stage carrier even though it has no two-port contraction alias of any size.

Assume the supplied physical polynomial has actual factorization

F(z)=E* U(z) E,   U(z)=A_1(z) ... A_D(z),
A_j(z)=I−P_j+z P_j,

where E is an isometry into a common carrier, P_j are orthogonal projections. For Schur polynomial F(1)=I, the peer's matrix Fejer–Riesz dilation and degree-peeling construction supplies such a carrier of dimension 2d, where d is endpoint dimension. We only use the literal factorization here, not a claim that the actual IV pivot has it.

## Exact contact path derivative

For |z|=1 all A_j and U are unitary. Suppose x is a unit endpoint vector with ||F(z)x||=1. Equality in the compression by E* means U(z) E x=E F(z)x, because the complementary projection has zero squared norm. Put V_j(z)=A_(j+1)(z)...A_D(z) (empty product identity). Differentiating the product gives the exact operator identity

U(z)* z U'(z)=Σ_j V_j(z)* P_j V_j(z).

Indeed A_j(z)* z A'_j(z)=P_j and the other unitary factors cancel at each term. Therefore at the marked saturated vector

<F(z)x, z F'(z)x> = Σ_j ||P_j V_j(z) E x||²,

a real nonnegative sum of actual intermediate-state occupancies. At z=1 the intermediate states are all E x and F(1)=I, so

<x,F'(1)x>=Σ_j ||P_j E x||².

For a scalar f this is exactly the angular derivative z f'(z)/f(z) at a saturated phase. The sum now depends on the whole ordered state path. A two-port contraction with fixed margins instead forces the derivative at every saturation to equal f'(1).

The same result applies to A_j=I−P_j+z^(k_j)P_j with integer nonnegative k_j, weighting the displayed squared terms by k_j. Thus a shifted delay contributes its actual weighted path occupancy, without keeping the full algebra of every dyadic phase. It is not an independent two-port factorization.

## Quantitative noncommutation tariff

At saturation, the difference from the first real derivative at 1 satisfies

|<F(z)x,zF'(z)x>−<x,F'(1)x>|
 <= |z−1| Σ_(j<l) ||[P_j,P_l]||.

For each j, telescope conjugation of P_j by the later stages, whose norms are one on the circle. The contribution when stage l is conjugated has norm equal to ||P_j A_l−A_l P_j||=|z−1| ||[P_j,P_l]||; subsequent unitary conjugations preserve that norm. Sum over j<l. With weighted stages the analogous bound is Σ_(j<l) k_j |z^(k_l)−1| ||[P_j,P_l]||.

Thus commuting stages force identical derivatives at all saturated contacts (and, by simultaneous decomposition, their scalar physical compression is a convex combination of monomials). Noncommuting stage turns are the exact extra resource restoring the variation forbidden to a two-port fixed-margin model.

## The cubic q has a sharp small carrier and needs actual stage turns

Take q=(1+z²)/2+(z−z³)/5, stable on the unit circle, with q(1)=q(−1)=1. Its two angular derivatives are 3/5 and 7/5, so any projection-stage factorization of the unit-exponent type must satisfy

Σ_(j<l) ||[P_j,P_l]|| >= 2/5.

There is a literal two-dimensional paraunitary factorization: set a=(1+sqrt(41))/10,b=(1−sqrt(41))/10, so a²+b²=21/25 and 2ab=−4/5. Then g=(1−z²)(a+bz)/2 has |g|²=1−|q|² on the circle. The real polynomial matrix U=[[q,−g*],[g,q*]], stars the degree-3 reciprocal, is unitary with det z³ and U(1)=I. The peer's projection peeling gives three rank-one stages. The carrier width two is minimal within this product grammar: in width one every orthogonal projection is 0 or 1, giving only a monomial. Three unit-exponent stages are also minimal, since the polynomial degree of any D-stage product is <=D. These sharp width/degree budgets coexist with failure of ANY single two-port energy alias, even with arbitrary additional clock sites.

This does not prove that the degree-3 q is an IV pivot, or that actual signed IV is physically contractive. It explains one precise way that additional ordered stages can overcome the fixed-margin angular-derivative obstruction. If source physical Schur stability is proved, projection peeling prices a finite realization in width 2d independent of polynomial clock degree; relative truncation and the source's actual normalized determinant remain separate requirements.

Three archive lenses:
- https://github.com/eliottcassidy2000/abstract-structures/commit/2b23d9f34ad6b29760fb7f3d6640267c73efaa5c : the ordered product of noncommuting rails preserves a different mark than a commutative independent factorization.
- https://github.com/eliottcassidy2000/abstract-structures/commit/3363662ca68f155b00927886c08f7be14c798dd8 : ordered-pair path marks expose a mixed commutator seam; the present commutator norm prices a physical derivative variation.
- https://github.com/eliottcassidy2000/abstract-structures/commit/dd47fb0a5fdc01be6e9dd2575a89b14c2d771d0c : block determinant transfer separates local spectral defects from scalar Hamilton observers, analogous to the distinction between a state occupancy path and phase-only counting.