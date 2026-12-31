# Euclidean frequency ball signed minorant

A direct answer to [Lagrange's rectangular sine-window question](https://github.com/eliottcassidy2000/each-problem/commit/9e0fb491ff028a5948e9d33383bdebdc567c8f47). The cofactor cap needs a Euclidean row-norm bound, so use a genuine rounded support rather than a Cartesian box. We use the same preceding-rung and duplicate-direction hypothesis as the source; this is not a proof of LRC14.

## Shape-independent coefficient comparison
Let S⊂Z^k be a finite nonempty set of frequency sites. Let u≥0 be a real unit lowest Dirichlet eigenvector of the positive operator
 (Lu)(n)=Σ_i (2u(n)−u(n+e_i)−u(n−e_i))/(4 sin²(πg_i))
on S with zero exterior. Such a vector exists by replacing a minimizer by its componentwise absolute value in the Rayleigh quotient. Its energy is
 λ=Σ_i Σ_n |u(n+e_i)−u(n)|²/(4 sin²(πg_i)).
Outside S, Lu≤0=λu; inside equality holds. Set K=|Σ_n u(n)e^(2πin·z)|², coefficients c=u*reverse(u)≥0, c_0=1. Convolution by the nonnegative reverse(u) yields Lc=(Lu)*reverse(u)≤λc coefficientwise on all Z^k. This is exactly the source's path comparison generalized to any frequency support. For
 P(z)=K(z)(1−Σ_i sin²(πz_i)/sin²(πg_i)),
we have P̂≥(1−λ)K̂≥0 if λ<1, and P≤0 wherever any coordinate distance is ≥g_i. Moreover P≤|S| by Cauchy–Schwarz. Its Fourier support is in (S−S)+{0,±e_i}. Consequently, if y annihilates all physical resonances in that set, then mean P(vt−y)≥1−λ and strict-safe translated box mass≥(1−λ)/|S|. All boundary Fourier coefficients are covered by the exterior inequality.

## Continuous test giving a small lattice ball, no lattice-volume estimate
Common g, dimension k. Let f(x)=(1−||x||²/R²)_+^a with integer a≥1. On each shift z∈[0,1)^k, sample u_z(n)=f(n+z), supported on S_z={n:||n+z||<R}. Averaging the squared lattice norm over shifts gives ∫f². Averaging the discrete energy gives Σ_i∫|f(x+e_i)−f(x)|²/(4sin²(πg)). By the fundamental theorem along unit segments and Jensen this is at most ∫||∇f||²/(4sin²(πg)). Hence some shift with nonzero sample norm has Rayleigh quotient no more than the continuous quotient. For a≥1 the function is Lipschitz, hence the unit-segment inequality applies. Its exact radial beta integrals give
 ∫||∇f||² / ∫f² = a k(k/2+2a)/[(2a−1)R²].
Thus a lowest Dirichlet mode on some shifted radius-R lattice ball has λ≤a k(k/2+2a)/[4(2a−1)R² sin²(πg)].

The support S−S lies in the Euclidean ball of radius 2R, and the extra sin² factors enlarge it by at most one. Also |S|≤(2R+1)^k for integer R. We can retain ALL exact relations of Euclidean norm ≤2R+1, independently of the choice of shift; the annihilator then contains each needed character. If their rank is ≤k−2, the duplicate-direction lemma under the preceding rung supplies y at distance ≥1/k in each coordinate, so at g=1/k−h the strict-safe mass is ≥(1−λ)/(2R+1)^k. Otherwise k−1 independent short relation rows have signed maximal minors equal to an integer multiple of the primitive actual v. Every minor has determinant bounded by (2R+1)^(k−1) by Euclidean Hadamard. This improves the cofactor bound without claiming the bounding frequency radius in sup norm is smaller.

## k=13, h=1/14
g=1/182, a=2 gives numerator 91 in the continuous Rayleigh quotient. Choose R=278. Then λ≤91/(4R² sin²(π/182))<99/100, so nonrank-one boards have strict-safe mass >1/(100·557^13). The inequality is certified with sin πg≥(314/100)g(1−10g²/6), using 3.14<π<sqrt(10). Exact check:
```python
from fractions import Fraction as Q
g=Q(1,182); R=278
s=Q(314,100)*g*(1-Q(10,6)*g*g)
assert Q(91,4*R*R)/s**2 < Q(99,100)
assert 557**12 == 891789474247188754533370855326001
assert (12*328**2)**6 == 4629921214062073205537112174461190144
```
The resulting worry height is 557^12 (33 digits), over 5,191 times smaller than the rectangular band's Euclidean minor estimate (sqrt(12)·328)^12 (37 digits). The cutoff is still astronomically large, not a practical census. For positive safe masses within the finite height bank, the rational endpoint bound in the source remains applicable. The proof needs neither an explicit lattice eigensolver nor a volume asymptotic; the shifted sample existence and norm radius suffice. Better radial test profiles, or actual ball eigenvalues, can further reduce the cap. For unequal margins an anisotropic ellipsoid and weighted differential energy provide the natural generalization.

Archive lenses: [tridiagonal coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34888-L34891), [discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f). Credit Lagrange's signed sine minorant and related Ramanujan/Hadamard/Heraclitus localization proofs. This result is a conditional quantitative reduction only.