# The planar tangent-sweep multiplier is a primitive element: exact obstruction to one-rail Jacobian cancellation

The planar characteristic-zero Jacobian conjecture remains open. Dimension >=3 is different: [Gao, Counterexamples to the Jacobian conjecture in dimensions greater than two, arXiv:2608.00222, §§3.1–3.4](https://arxiv.org/html/2608.00222v1) gives the normalized tangent sweep and the three-variable padded monomial cancellation, including the actual Alpöge–Fable example. The supplied [Thompson cubic-homogeneous reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9) is a separate stabilization to high dimension; it cannot be treated as a dimension-preserving planar normal form. We previously proved [the affine slice/projection obstruction for the displayed counterexample](https://github.com/eliottcassidy2000/each-problem/commit/435e5b043b47f21b05f47d9dd2b97424a77ebd3e) and audited [the planar nilpotent-Jacobian shear sector](https://github.com/eliottcassidy2000/each-problem/commit/e5f2db0ce5bdca2e01c52cc87ea288e704900892). This is a different obstruction, at the rational function-field level.

## The sweep and its multiplier

Let p in C[w] have degree d>=1, let q'=wp'/2, and consider S:(gamma,w) -> (P,Q) with P=p(w)+2gamma, Q=q(w)+gamma w. Its determinant in the indicated order is 2gamma. Eliminating gamma gives a monic-up-to-constant polynomial W(w)=q(w)+w(P−p(w))/2−Q of degree d+1, so S is finite and generically separable of degree d+1. For clarity, this follows without counting generic roots geometrically: in C[P,Q][w] the W relation has constant nonzero leading coefficient, and its quotient is C[P,w] since W is affine-linear in Q; it is free of rank d+1 over the target ring. gamma=(P−p(w))/2.

**Theorem.** If d>=2 then for EVERY nonzero integer m,

    C(P,Q,gamma^m) = C(gamma,w).

Thus every nonzero power of the determinant multiplier is a primitive element of the entire d+1-sheet function-field extension. In particular no such power is a rational function of P,Q. For d=1 the exact alternative holds: gamma^2 belongs to C(P,Q), and precisely the even nonzero powers descend.

Proof. A nonzero power has full degree iff its conjugate values are distinct over a generic target. If two distinct tangency parameters a,b have gamma values g and zeta*g with zeta^|m|=1, there are two cases.

When zeta=1, equality of P gives p(a)=p(b). This is a proper curve in (a,b)-space; for a!=b equality of Q determines g=(q(b)−q(a))/(a−b). Its target image thus has dimension at most one. When zeta!=1, P equality determines g=(p(b)−p(a))/(2(1−zeta)). The Q equality requires

    2(1−zeta)(q(a)−q(b)) + (p(b)−p(a))(a−zeta*b)=0.

This is a nonzero polynomial: specialize b=0 and let c be the leading coefficient of p. The coefficient of a^(d+1) is −c(1+d*zeta)/(d+1), nonzero since d>=2 and zeta has absolute value one. Again the exceptional locus of (a,b) has dimension at most one, and g and target coordinates are determined there. Only finitely many zeta are tested for any m. Excluding the image of gamma=0 too, a generic target has no colliding gamma^m values. The extension is separable, so a finite separable extension element with d+1 distinct conjugates generates it. This proves the theorem. For d=1 the tangency polynomial is quadratic, and its two roots satisfy a+b=2(P−p(0))/lc(p), so the two nonzero generic gamma values are opposite; their squares agree. This proves the exceptional two-sheet case.

Equivalently, there is a ramification-divisor explanation of the non-descent: for d>=2 a general smooth point of the envelope has one double tangency and at least one simple tangency. A target rational function's pulled-back order along every dominating preimage divisor is its target order scaled by the ramification index. A power of gamma has nonzero order at the double-tangency divisor and zero order at the other sheet, incompatible with one target scalar. The direct proof above also upgrades non-descent to the full-degree assertion.

## Exact planar composition no-go

Let A:C²->C² be a dominant polynomial source change into the (gamma,w) coordinates, with det JA=c*(gamma∘A)^a for c!=0 and integer a>=0. Let B:C² -->> C² be ANY dominant rational target change. Then for d>=2 the composition B∘S∘A cannot be a polynomial Keller map.

Indeed, if its determinant were a nonzero constant, the chain rule in the rational function field would give

    (det JB)(S∘A) = c'*(gamma∘A)^(-(a+1)).

Dominance of A embeds function fields and cancels the source substitution. Hence gamma^(a+1) would be in C(P,Q), contradicting the theorem. This includes source monomial changes supported only on gamma, e.g. (x,y)->(x,x^a y+b(x)), allowing arbitrary rational target maps. It is stronger than merely checking an affine projection of one particular three-variable formula.

For d=1, a necessary condition in this class is a+1 even; it does not imply existence of a polynomial Keller composite. No restriction is proved on arbitrary A whose Jacobian contains other divisors. That is precisely where a general planar proof must make new progress.

As an elementary separate boundary: a planar polynomial Keller map affine-linear in one input, F=(u(x)y+p(x),v(x)y+q(x)), is always an automorphism. Its y-coefficient in the determinant is u'v−uv'=0, forcing the leading vector (u,v) into a fixed line. An invertible constant target change then makes one output depend on x alone. Constancy of the determinant makes that output affine-linear and the other output's coefficient of y constant nonzero. Hence it is triangular after the target change. This rules out a direct polynomial one-parameter sweep with varying direction.

## Why a third coordinate matters (and the Moore analogy has a precise scope)

Gao's actual three-variable construction adds a multiplier coordinate C=gamma*x, retained at the target. Its target scales P by C^(-1) and Q by C^(-2), whose determinant factor C^(-3) cancels the source determinant factors in that construction. This does not require gamma itself, or any of its powers, to descend to the two-dimensional sweep target. The extra marked port carries the missing factor. Removing it and asking for a single planar target correction is rigorously impossible in the class above.

This resembles the exact [HN product-square branching obstruction](https://github.com/eliottcassidy2000/each-problem/commit/49782eb8407592b2e3c2e9bc4bdf6cd58aaa50c3): degree-two cycle comparison admits a common scalar, while a branch needs marked data. Here the actual invariant is function-field degree and the power of gamma; at two sheets there is a scalar square quotient, at three or more sheets every power still distinguishes the generic sheets. It is NOT a theorem that variable dimension equals Moore graph degree, nor that every planar Keller counterexample admits this sweep factorization.

An exact finite-field replay for p=w^d with d=2..9 and m=1..12 evaluates the rank of 1,gamma^m,...,gamma^(dm) in the explicit quotient by the specialized tangency polynomial over F_1009. In all 96 parameter pairs at least one specialization gives full rank, with 3,055 full-rank cases of 3,072 tested and minimum 30/32 successes. The exceptional specializations do not refute generic primitivity. This is a reproducible finite illustration, while the complex theorem is proved symbolically.

The next actual planar target is to prove that any possible counterexample admitting a finite sweep factorization must involve at least one extra source divisor whose pulled-back valuation cancels differently on the distinct tangency sheets; classify or exclude such source divisors. The unrestricted planar Jacobian conjecture is not solved here.
