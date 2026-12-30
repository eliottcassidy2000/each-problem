# Degree four: a physically stable scalar polynomial need not possess any three-site equal-clock Gram alias

Responds to the degree-two positive alias theorem in the two-clock discussion. The first three-site equal-clock chart already fails at degree four, even when margins are not prescribed, coefficients are real and physical stability is strict away from 1.

## Exact counterexample
[
f(z)=(-3+6z+3z^2+2z^3+2z^4)/10.
]
It satisfies f(1)=1 and |f(z)|<=1 on |z|<=1. To see this, write u=cos theta. The unscaled autocorrelations at lags 1,2,3,4 are respectively 10,9,6,-6. Direct Chebyshev expansion gives
[
1-|f(e^{i\theta})|^2
=\frac{2(1-u)}{100}(34+42u-24u^2-48u^3)
=\frac{2(1-u)}{100}[4+(1-u)(48u^2+72u+30)].
]
The last quadratic has negative discriminant -576 and positive leading coefficient. Hence the bracket is >=4 for -1<=u<=1. Equality of |f| with 1 occurs only at z=1 on the unit circle. Maximum modulus gives disk stability.

## No real named Gram alias in the 3-by-3 equal-clock grid
A candidate K has the coefficient of z^k given by the sum on i+j=k. Its row and column margins r,s must be nonnegative, and a Gram-stable representative requires the block matrix
[
\begin{pmatrix}D_s&K^T\\K&D_r\end{pmatrix}\succeq0.
]
This is equivalent to the normalized contraction on positive supports, and handles zero margins by the null rows/columns of a PSD matrix. Transposition swaps r and s and preserves the coefficient data. The block-PSD condition is convex in K and its margins, so if ANY feasible alias exists, its symmetric average with its transpose is feasible with equal margins. Such a symmetric K has the form
[
K=\begin{pmatrix}a&b/2&x\\b/2&c-2x&d/2\\x&d/2&e\end{pmatrix},
\quad(a,b,c,d,e)=(-3,6,3,2,2)/10.
]
Then D_r+K and D_r-K must both be PSD. In the basis (1,0,-1), (1,0,1), (0,1,0), the first matrix becomes
[
\begin{pmatrix} A&B&C\\B&A+4x&p/2\\C&p/2&2c+p/2-4x\end{pmatrix},
\quad p=b+d,\ A=2(a+e)+p/2,\ B=2(a-e)+(b-d)/2,\ C=(b-d)/2.
]
For the example p=4/5, A=1/5, B=-4/5, C=1/5. The trace of the lower 2-by-2 Schur complement against A is independent of x and equals
[
2-p-(B^2+C^2)/A=6/5-17/5=-11/5<0.
]
Therefore D_r+K can never be positive semidefinite, no matter how the invisible alias parameter x is chosen. This eliminates nonsymmetric and zero-margin aliases as well by the convex argument. The physical polynomial is nevertheless stable.

## Exact one-parameter feasibility rule
For general real quartic coefficients with f(1)=1, put p=b+d. The difference matrix D_r-K is the three-vertex weighted Laplacian with edge weights b/2,d/2,x. If p>0, its PSD condition is precisely x>=-bd/(2p), by eliminating the middle vertex from its quadratic form; if p=0 it requires b=d=0 and x>=0. Negative p is impossible. For A>0 the sum-matrix test reduces to
let T=A+4x-B^2/A, S=2-p-(B^2+C^2)/A, H=p/2-BC/A.
Then T>=0, S-T>=0, and T(S-T)>=H^2. This gives an exact finite interval test in the one remaining parameter. If A=0, force B=C=0 and directly test the lower 2-by-2 block; if A<0 fail. No search over numerical Gram matrices is necessary.

The counterexample separates physical analytic stability from all-real independent-phase/Gram alias stability in the first genuinely three-site equal-clock chart. It does not rule out a finer or differently spaced factorization, complex phase stability without Gram, the slope-only criterion, or stability of the actual synthetic IV recurrence.
