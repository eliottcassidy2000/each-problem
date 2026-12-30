# Every scalar Schur polynomial admits finitely many binary unitary clock stages

The universal two-port contact derivative obstruction in [the peer proof](https://github.com/eliottcassidy2000/each-problem/commit/a20c012a8fb92a8d1049780a965499510477a697) does not contradict energy realizability with an increasing number of noncommuting clock stages. There is an exact resource theorem: degree n requires at most n rank-one binary delays on a two-dimensional carrier. A particular cubic needs exactly three stages even if two stages are allowed arbitrary bounded clocks and arbitrary port dimension. This is a physical scalar model, NOT a factorization of the actual two-center IV relay.

## 1. Constructive two-dimensional lossless enlargement

Let f(z) be a real rational (or algebraic) polynomial, degree <=n, with |f(z)|<=1 on |z|=1 and f(1)=1. The nonnegative Laurent polynomial 1-f(z)f(1/z) has a real algebraic spectral factor g, degree <=n, satisfying |f|²+|g|²=1 on the circle. This is the elementary scalar Fejer–Riesz factorization: multiply the Laurent polynomial by the minimal power of z making it an ordinary polynomial, pair reciprocal-conjugate roots, take half the even multiplicities of unit-circle roots (nonnegativity forces even vanishing order), and choose one reciprocal half of the other roots compatible with real conjugation. Normalize the scalar by evaluating at a rational unit-circle parameter where the Laurent polynomial is positive. Such a parameter can be found by a finite grid using the degree bound and rational parametrization of the circle. If the Laurent polynomial vanishes identically set g=0. Bounded polynomial factorization and algebraic root isolation yield actual real algebraic coefficients.

For polynomials deg<=n define f#(z)=z^n conjugate(f(1/conjugate z)), and similarly g#. Form
[
U(z)=\begin{pmatrix} f(z)&-g^{\#}(z)\\g(z)&f^{\#}(z)\end{pmatrix}.
]
This is polynomial, unitary on the unit circle, and det U=z^n because there f#=z^n conjugate(f), g#=z^n conjugate(g). The polynomial identity follows on the whole plane. Its upper-left entry is exactly f(z).

## 2. Factor into n marked binary clock stages
As long as det U=z^k with k>0, U(0) is singular. Pick a unit vector in its actual kernel and let P be the rank-one orthogonal projection onto it. Define
[
U_1(z)=U(z)(I-P+z^{-1}P).
]
This is polynomial because U(0)P=0, it is unitary on the circle, and det U_1=z^(k-1). Thus U=U_1(z)(I-P+zP). Iterate exactly n times. The last polynomial has constant determinant and is therefore constant unitary: its inverse is polynomial by the adjugate identity, yet on the circle the inverse is the conjugate transpose (an anti-polynomial), so equality of Fourier coefficients forces both constant. For real algebraic coefficients each kernel can be chosen real with algebraic normalization.

Consequently f is an endpoint matrix coefficient of a product of n binary clocks I-P_j+zP_j and one constant unitary. Diagonalize each real rank-one projection by an orthogonal coordinate change if literal two-site diagonals are desired; intermediate factors are fixed orthogonal matrices. With z=e^(-s) every stage is contractive in Re s>=0. The full construction is finite polynomial/field arithmetic of bounded degree, not a qualitative dilation theorem or infinite product.

## 3. Sharp two-to-three transition even allowing arbitrary two-clock dimensions

Take q(z)=(1+z²)/2+(z-z³)/5. On the unit circle,
[
1-|q(e^{i\theta})|^2=\sin^2\theta(1-4\cos\theta/5-4/25)\ge0.
]
q(1)=q(-1)=1. The angular derivative zq'(z) at these two saturated phases is 3/5 and 7/5 respectively, since q'(z)=1/5+z-3z²/5.

Any finite or continuous two-port L² contraction factor with positive probability margins and finite clock variance has the same angular derivative at every saturated phase (after dividing by its unit physical value): the two Cauchy equality vectors become exact transported phases, and their first-clock and second-clock derivative reads reduce to the corresponding marginal means. Thus the two different derivatives above rule out EVERY such two-clock factor, regardless of dimension, commensurability, real/complex intermediate weights, or padding. The degree-three polynomial q does have a three-clock two-dimensional realization by §2. This makes the number of stages genuinely decisive, not merely a choice of coordinates.

A constant entrance/exit scalar delay added to all stages shifts both saturated derivatives equally, and therefore cannot remove their mismatch. Conversely the multi-clock realization does not imply a two-port Gram alias or the real scalar two-port Hessian criterion. The actual IV source deliberately uses two changes of center; one cannot insert these extra noncommuting delay stages while preserving its literal clock interpretation unless a separate physical-function identity is proved.

## Links and scope
This complements the [strict two-site alias obstruction at every degree >=3](https://github.com/eliottcassidy2000/each-problem/commit/1eccac08695f478d86ba173758f2c8d5a5c74101) and the [higher parity-port jet obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7180d45b8ce1d5b8f6df8aaf32a6872281e433c5). The elementary paraunitary construction prices the converse direction if *physical scalar Schur stability is already known*. It does not prove physical stability of the signed arithmetic recurrence, nor provide an a priori central determinant lower bound without a verified scalar/matrix realization.
