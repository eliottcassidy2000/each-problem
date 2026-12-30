# Affine quadratic two-port cubic: an explicit PR witness without elliptic search

Motivated by Cassidy's coefficient-mass height conjecture, and the [three-delta-plus-two compiler](https://github.com/eliottcassidy2000/each-problem/commit/c5f662862a6e30e5a334d88d0ed922ef4f940cec), [four-active-variable mass-six closure](https://github.com/eliottcassidy2000/each-problem/commit/d2fb93b93eeb02e6b4326cf969a4415dcc48878b), and [mass-five complete classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/f106c6fb3d6d37f9ad925ee2362c0a6635a18c90).

## Uniform positive gate

Suppose an integer cubic admits a rational linear specialization (including setting variables to zero or identifying two) of the form

    P(x,u,v)=A(x)u²+B(x)uv+d v²+E(x)u+F(x)v+G(x),

where d is a nonzero rational constant, A,B are affine, at least one of them nonconstant, E,F have degree at most two and G degree at most three. Then P has an affine rational zero, constructible by a fixed finite rational arithmetic circuit. This is an unconditional positive decision/witness gate, including all sign patterns and arbitrary coefficients. The specialization must be explicitly provided; a finite bank of coordinate equalities/deletions is itself PR.

Set D(x)=B(x)²−4dA(x). We find x and a nonzero rational s with D(x)=s².

* If B is constant, A(x)=a1 x+a0 with a1≠0. Choose s=1 and x=(B²−4da0−1)/(4da1).
* If B(x)=b1 x+b0 with b1≠0, write D(x)=b1²x²+Mx+N. Try k=0,1,2,3 and put x=(N−k²)/(2b1 k−M), s=b1 x+k. Discard the at most one k for which the denominator vanishes; discard the at most two k at which s vanishes, since its numerator is b1 k²−Mk+b1N. At least one of the four choices is valid. The equation D=s² follows by expansion.

Evaluate every coefficient at this x. Put L=4dE−2BF, K=4dG−F²+L²/(4s²). Completing both squares gives exactly

    4d P = (2dv+Bu+F)² − (su−L/(2s))² + K.

The difference-of-squares equation W²−U²=−K always has the rational solution W=(1−K)/2, U=(1+K)/2. Recover

    u=(U+L/(2s))/s,    v=(W−Bu−F)/(2d).

No rational-point oracle, rank calculation, or search for a local/global point occurs. All denominators used are certified nonzero. Finite rational arithmetic with integer coefficients has an explicit primitive-recursive height bound; in this fixed circuit it is polynomial in the maximum initial rational height (a crude bound follows by squaring the height at each arithmetic gate and doubling for addition). The witness need not be least-height. This is not a pointwise proof of the general exponent-Laver bound.

## A literal weighted Markov-plus-square shell

For arbitrary integer C,a,b,c,d,k with dk≠0, the polynomial

    C+a x²+b y²+c z²+d w²+k xyz

always vanishes over Q. Identify y=z=t. More simply, set x=−(b+c+d)/k, Q=(C+a x²)/d, t=(Q+1)/2, w=(Q−1)/2. Then C+a x²+d(w²−t²)=0. If S is coefficient mass, clearing denominators shows the maximum numerator/denominator height is <= 2 S³; indeed t,w have denominator 2d k² and numerator C k²+a(b+c+d)² ± d k². For unit signed coefficients and fixed |k| this reduces to a linear bound in |C|.

The fourth variable is the spare difference-of-squares register. In the three-variable Markov surface it is absent; that is why the affine conic split cannot simply be copied to the three-variable problem. For the all-positive unit square case and k=±1, use x=−3/k, y=z=(C+10)/2, w=(C+8)/2, of height <= |C|+10 (for C>=0). This supersedes the previous constant-one Markov construction on this particular support; it works for every positive constant. Additional variables may be set to zero.

## Scope

The gate handles many sparse mixed cubic supports (including x t² and x t v with a constant square port), and makes the 'fourth operation' a literal rational recovery variable. It is not a proof for arbitrary cubics: general coefficients of v² can depend on x, an additional u³/v³ term can obstruct the conic shape, and arbitrary ternary cubic torsors need not admit any such specialization. It gives a new PR certificate class, while the four locally soluble mass-six no-infinity plane cubics remain an independent challenge.
