# Effective form of S564 conditional compactness: explicit resonance cutoff and mass margin

Follow-up to [S564 qualitative gap](https://github.com/eliottcassidy2000/each-problem/commit/d174275641fcfb0fbd4c5be53a8af4387112b5dd) and [S563 duplicate-direction reduction](https://github.com/eliottcassidy2000/each-problem/commit/43c0a9bae0e9befee03a661d5d255e6b340b8f80). This is a self-contained quantitative argument, using only the preceding integer LRC rung as a hypothesis and elementary Fourier smoothing. It yields a very large finite bound; we do not claim it improves the known literature bounds.

For k distinct positive primitive integer speeds v, set h=1/(k+1), eta=(1/k-h)/2=1/(2k(k+1)), N=ceil(2/eta), beta=N^(-k), alpha=eta*beta/8. Choose integer R>=4k/(alpha*beta). If the preceding integer rung (at most k-1 distinct positive speeds) holds, then either
    max_i v_i <= (k-1)! R^(k-1),
or the strict-safe measure at threshold h is at least beta/2.

## A uniform Haar ball and strict margin
Let W be the real span of every integer relation m dot v=0 with ||m||_infty <R. The rational support space V=W^perp contains v. If dim V>=2, the closest-ray duplicate-direction lemma supplies an integer vector w in V with no zero coordinate and two equal absolute coordinates. The preceding rung supplies a point x* in the rational subtorus H=V/(V intersect Z^k) with all ||x_i*||>=1/k=h+2eta.

For any such H, the Haar measure of its sup-metric ball at zero of radius eta is at least beta: partition the ambient torus into N^k half-open cubes of side 1/N<=eta/2. One cube contains H-mass at least N^(-k), and subtracting any H point in that cube sends its H portion into the eta-ball. Translation preserves Haar. Define
    f(x)=min(1,max(0,(min_i ||x_i||-h)/eta)).
It is [0,1]-valued, 1/eta-Lipschitz in sup metric, and equals one on the eta-ball around x*. Its support where positive is the strict target, so integral_H f>=beta.

## Uniform bounded Fourier comparison
Let P_R be convolution of f with the product of k Fejer kernels of degree R-1. Every Fourier mode of P_R has each coordinate less than R in absolute value. For the one-dimensional kernel F_R(t), t in [-1/2,1/2],
    F_R(t)=(1/R)(sin(pi R t)/sin(pi t))^2 <= 1/(4R t^2)
off zero. Thus mass outside [-alpha,alpha] is <=1/(2R alpha), and product-kernel mass outside the alpha-cube is <=k/(2R alpha). Inside that cube the Lipschitz change is <=alpha/eta=beta/8. Outside it the change is <=1. Our choice R gives tail <=beta/8 and hence ||f-P_R||_infty<=beta/4.

For every Fourier mode present, m dot v=0 iff m lies in W: the forward implication is the definition of W on the bounded bank, and the reverse follows by linearity. The Haar character expectation on H is 1 precisely for integer m lying in W, and zero otherwise. Thus integrals of P_R on H and on the actual v-circle agree exactly. The two approximation errors give
    integral_circle f >= integral_H f - beta/2 >= beta/2.
In particular the strict target's safe measure is >=beta/2.

If dim V=1, take k-1 independent integer rows of W from the original bounded bank. The corresponding rectangular matrix has primitive kernel direction v. Cofactor minors supply a nonzero integral multiple of it; each minor has absolute value at most (k-1)! R^(k-1) by expansion. Removing their common gcd can only decrease the entries. This proves the other alternative. Dimension zero is impossible since v is nonzero.

With N=ceil(4k(k+1)), beta=N^-k, the bound R is O(k^3 N^(2k)) and the exceptional speed cap is exp(O(k² log k)). The uniform explicit safe-mass lower bound for speeds above this cap is beta/2. At or below the cap, a finite exact breakpoint scan decides all strict-safe cases and yields the minimum positive mass if needed. This is conditional on the preceding rung and not a proof of the new integer rung.

Three archive lenses: [degree-sensitive moment tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [marked boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). This replaces the ineffective subsequence with a bounded relation register and a universal Haar-ball lower bound, not a presumed product distribution of the coordinates.
