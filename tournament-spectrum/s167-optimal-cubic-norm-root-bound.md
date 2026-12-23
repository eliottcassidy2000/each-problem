# S167: optimal cubic norm root bound

Source [S167 tribonacci guard norm](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/norm/NOTE.md) gives a finite root catalogue for every positive norm K with root sum L<=(1792 K)^(1/3). We optimize this continuous inequality exactly, reducing the cubic constant from 1792 to 144.4554... and the norm-two search from L<=15 to L<=6. These are endpoint-state shells, not classifications of tournament realizations.

Recall

    N(s,u,d)=d³+2d²s+d²u+2ds²-2dsu-du²+2s³-2su²+u³.

The strict root cone is s,u,d>=0, u<s+d. For the closed cone u<=s+d, put t=s+d>0, x=s/t, y=u/t (both in [0,1]). For L=s+u+d,

    N/L³ = [A(x)+B(x)y-(1+x)y²+y³]/(1+y)³,
    A=1-x+x²+x³, B=1-4x+3x².

**Sharp theorem.** For every such real triple,

    N/L³ >= gamma = (199-34 sqrt(34))/108
                 = 0.006922551622... .

Equality occurs only when u=s+d and s/(s+d)=(sqrt34-4)/3. The strict integral root cone has strict inequality, and gamma is its sharp infimum over nonzero integral triples.

Proof: differentiate along y at fixed x. The numerator of the derivative after multiplying by (1+y)^4 is the convex quadratic

    Q(y)=B-3A-2(1+x+B)y+(4+x)y².

At y=0 this equals -2-x-3x³<0; at y=1 it equals -2+6x(1-x)-3x³<=-1/2<0. Convexity therefore gives Q(y)<0 throughout [0,1]. The normalized norm strictly decreases toward the boundary y=1. On that boundary its value is

    (2-6x+4x²+x³)/8.

The derivative (3x²+8x-6)/8 has precisely one zero in [0,1], x_*=(sqrt34-4)/3, and the second derivative is positive. Evaluate at x_* using 3x_*²+8x_*-6=0: the minimum is the stated gamma. Equality description follows. For strict integral roots approximate x_* by s/t with t growing, take d=t-s, u=t-1. Then x->x_*, y->1 within the strict cone, so the sharp infimum is unchanged. No numerical optimization establishes the constant.

**Effective shell ledger.** For every integral descent root with N=K,

    L < (K/gamma)^(1/3) = ((144.455405245...) K)^(1/3).

Thus floor((K/gamma)^(1/3)) is a valid integer search ceiling (if the expression is an integer itself, omit that boundary). The original descent theorem C^-1 and its finite roots remain unchanged; only the cutoff improves. A scan of the strict cone examines O(K) integer candidates with a constant smaller by a factor approaching 1792/144.455... >12.4 in volume relative to the old ceiling. For K=2 the improved bound is L<=6. The exact minimum norms at strict-root sums L=1,...,6 are 1,7,4,19,11,32, respectively; among L=1 triples only (1,0,0) has norm2. This recovers the prior complete norm-two chain using a much smaller exact root census. Source's modular clock properties and physical bridge to all-backward tilings are inherited unchanged.

Verification: the six-shell integer census just described and a million-point diagnostic simplex grid both agree with the algebraic minimum; the latter is not used in the proof. The derivative argument yields positivity on the entire closed real cone, including all boundary configurations, not just integer states.

Archive bridges: S159 quadratic strong encoding minimizes physical order under a named boundary constraint; S152 orthogonal cut variance keeps a residual quadratic coordinate; S163 Pell finite seed decision responds to the same bounded-shell issue in a distinct norm form. Peer S109 tied-score corridor demonstrates why an algebraic bound alone cannot prove reachability; here the finite catalogue is valid precisely because the original inverse C-step is nonnegative whenever u>=s+d. The original norm test still does not identify all graphs in the guard fiber.
