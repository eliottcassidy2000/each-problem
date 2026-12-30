# A primitive-recursive gate for an affine quadratic pencil in two ports

Extends the [explicit constant-square-port compiler](https://github.com/eliottcassidy2000/each-problem/commit/6b1e8877bb3df5bd3a864438daa3f7cbea3b983d) from a constant quadratic coefficient to three affine coefficients. It uses only the classical [Cassels small-zero theorem (1955)](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8), rather than any conjectural effective bound on genus-one points.

Consider P(x,u,v)=A(x)u²+B(x)uv+D(x)v²+E(x)u+F(x)v+G(x), with A,B,D affine rational polynomials, E,F of degree <=2, G degree <=3. Suppose D is not identically zero. Define Delta=B²−4AD. The following **split-fiber guard** is primitive-recursively decidable:

    exists (x,s) in Q² with D(x) s !=0 and s²=Delta(x).

Whenever the guard holds, there is a primitive-recursively produced rational zero of P. Failure of the guard does NOT imply P is insoluble.

## Explicit decision and construction

If Delta is constant, the guard is nonzero rational squarehood, and one may take x in {0,1} avoiding the sole possible root of D. If Delta is linear, try s=1,2: the corresponding x values are distinct, and D cannot vanish at both. If Delta is a genuine quadratic with repeated root, write Delta=a(x-r)². The guard holds iff a is a nonzero rational square; choose x among 0,1,2, avoiding r and any zero of D.

The remaining case Delta=αx²+βx+γ with α≠0 and β²−4αγ≠0 is the smooth projective conic

    s²=αx²+βxw+γw².

Clear denominators, and multiply by 2 if needed to obtain an integral symmetric matrix, with maximum entry M. Cassels' theorem in dimension three gives a nontrivial integral isotropic vector of sup-norm <=27M (any larger explicit classical constant suffices). Search the finite cube [-27M,27M]³ excluding zero; if none, the guard is false. Otherwise take the first projective point P0. Avoid the three projective lines w=0, s=0 and d1 x+d0 w=0 (where D=d1 x+d0). A nonsingular conic intersects each in at most two points. There are at most six forbidden rational points, and the tangent line at P0 is one additional exceptional line. Choose any eight distinct rational lines through P0. For example choose a rational basis of the 2-dimensional linear forms vanishing at P0, and use l0+i l1, i=0,...,7. For each non-tangent line solve the known-root quadratic restriction. At least one second point is not in the forbidden set; otherwise eight distinct lines would be accounted for by at most six forbidden second points plus the tangent. Divide by w to recover the guard.

This is a bounded search and a fixed finite rational arithmetic circuit, hence a primitive-recursive guard with primitive-recursive witness height. In fact in fixed dimension all arithmetic growth is polynomial in rational input height.

## Rational recovery

At the chosen x, d=D(x) !=0 and s²=B²−4Ad !=0. Put L=4dE−2BF and K=4dG−F²+L²/(4s²). Then

    4dP=(2dv+Bu+F)²−(su−L/(2s))²+K.

Choose W=(1−K)/2, U=(1+K)/2; reconstruct u=(U+L/(2s))/s and v=(W−Bu−F)/(2d). This gives P=0 exactly.

If D identically zero and A not identically zero, swap ports. If both A,D vanish identically but B is nonzero, choose x avoiding its root, then choose u from {0,1} so B u+F !=0, and solve linearly for v.

The new conic condition is a sufficient and fully decidable positive gate even when both pure-square terms vary with x. Unlike the constant-port case, it can fail: if A=D=x and B=0 then Delta=−4x² has no nonzero real square. That does not decide the original cubic; P=x(u²+v²) itself clearly has zeros. This separates the split-fiber certificate from global arithmetic solubility, and likewise from Cassidy's general exponent-Laver pointwise bound.
