# The protected cubic kernel shrinks to 3delta+3: only three clean variables survive

This improves the earlier exact deficit compiler https://github.com/eliottcassidy2000/each-problem/commit/06e9da4e73c3ca0cce5c3100fb6e7adcf32e1898 by using the fact that all incoming exceptional selected terms are *linear* in a clean target, and by solving the abundant pure-square sector with a quadratic minimization. Not a rational-solubility algorithm for the remaining kernel.

Use C>0,S,r,delta=S-C-r and e<=3delta as before. A clean vertex has precisely one selected unit monomial with its own square/cube mark; its only other appearances are as a linear target of other selected monomials. All extra or nonunit terms involve exceptional vertices only. The previous clean length-two path shortcut reduces the clean induced graph to pure sinks with source leaves, reciprocal pairs, and source leaves pointing to exceptional vertices.

## Protected leaves no longer require a separate residual bank

Two nonreciprocal clean source leaves, even protected ones, give a PR positive branch. Their targets are distinct from both leaves (if one were the other's target, the clean two-edge shortcut applies, unless reciprocal). If targets differ, set them to +/-1 to give opposite signs of the two square coefficients, other variables zero. Any exceptional selected monomial involving a leaf is then a linear term in that leaf, and the two squares can be completed before solving a rational difference of squares. If they share a target t with opposite signs, same procedure at t=1. If they share t and the same sign sigma, after setting other variables zero the equation is
    B(t)+sigma*t*(x^2+y^2)+a t^2 x+b t^2 y=0
with a,b integer (at most one nonzero if only the selected arrow of t can be active) and B(0)=C. Complete squares by shifting x by a t/(2sigma) and y similarly. This changes B by -(a^2+b^2)t^3/(4sigma) but leaves its nonzero constant untouched. The explicit Chatelet conjugate-secant compiler of the previous pass applies to this rational cubic. Thus at most ONE clean nonreciprocal source leaf in total survives, regardless of protection. All steps are bounded rational arithmetic; no analytic hypothesis. For the cubic norm secant one may equivalently use the simpler explicit fixed Q(i) formula in https://github.com/eliottcassidy2000/each-problem/commit/91990cd7b0f826a6b36a79ed8bd59918955e047c.

## Mixed shortcuts (all kill exceptional source terms by setting them zero, unless the leaf target is exceptional)

- Three clean cube sinks solve by the classical three-rational-cubes identity recorded in the previous note. Two cubes plus one separate pure square solve by fixing x+y=-epsilon/3, where epsilon is the square coefficient, then taking a difference of squares. One cube plus two pure squares of the same sign solves by the same explicit secant for X^2+Y^2=P(u) with nonzero leading cubic coefficient; if the squares have opposite signs, they solve directly.
- Two reciprocal pairs solve by f(u,1)+f(u,-1)=2u with f=xy(x+y). A reciprocal pair plus a clean pure square solves by setting one pair vertex to -epsilon and completing the other square. A pair plus a clean source leaf also solves: the leaf's target is disjoint from the pair, otherwise a clean length-two path appears; fix the leaf target to +/-1, fix one reciprocal coordinate so the other square coefficient is the opposite sign, and complete the squares, including any linear terms from active exceptional targets. Any extra terms depend only on the fixed targets.
- ONE reciprocal pair plus TWO clean cube sinks solves by a new particularly small identity. Absorb signs in all four variables, putting f=xy(x+y). At x=C/2+1, y=C/2-1, u=v=-C/2 we have f+u^3+v^3=-C. This is the affine form of the tangent at infinity (1,1,-1,-1), with a nonzero residual quadratic term. Therefore a remaining reciprocal pair allows at most one cube sink and no leaves or squares.
- One clean nonreciprocal leaf plus a clean pure square distinct from its target also solves: fix the leaf target to make opposite square coefficients on the leaf and the separate square, complete any incoming linear exceptional terms, and solve a difference of squares. Consequently if a leaf survives, a pure square can only be its own target. This argument holds even when both vertices are protected.

## Abundant pure-square branch is fully decidable

If at least FOUR clean pure-square sinks survive, they are the only clean type: any cube, reciprocal pair, or separate leaf gives one of the preceding positive shortcuts (and at least one square is distinct from a leaf target). If the square signs differ, use two opposite squares with all exceptional variables zero. If four negatives exist, zero all exceptional variables and use Lagrange's four-square theorem on C. So suppose all clean squares are positive.

Write the actual polynomial as
    R(E)+sum_j [x_j^2+L_j(E)x_j].
Here R is an integer polynomial of degree <=3 on the e exceptional variables, and each L_j is a homogeneous quadratic with integer coefficients arising from exceptional selected arrows. No other term involves a clean x_j. Complete squares, yielding
    sum_j (x_j+L_j(E)/2)^2 = G(E):=sum_j L_j(E)^2/4-R(E).
Since at least four x_j are available, there is a rational zero iff some rational E has G(E)>=0. This special inequality is primitive-recursively decidable:

1. If some L_j is nonzero, take an integer direction v with L_j(v)!=0 (the sign grid suffices for quadratics, or just a coordinate vector since selected arrows are squares). Along E=t v the degree-four leading term of G is positive. Choose an explicit positive integer t larger than one plus the sum of absolute lower-coefficient ratios. Then G(t v)>0; bounded integer four-square search after clearing denominators gives the clean coordinates.
2. If all L_j=0 and R has nonzero cubic part, a finite four-value grid gives an integer v with nonzero cubic coefficient in R(tv), negate v to make it negative, and choose t by the same leading-term bound. Then -R(tv)>0 and four squares finish.
3. Otherwise R is quadratic or lower. Use rational symmetric Gaussian elimination to test PSD of its quadratic part. If it has a negative direction, take that rational direction times a sufficiently large integer. If PSD but the linear term is nonzero on the kernel, go in that rational null direction with the appropriate sign. If PSD with linear term zero on kernel, its affine minimizers solve rational linear equations and the minimum is an explicitly computed rational. It has R(E)<=0 iff that minimum is <=0. A rational minimizer then gives an actual witness by four squares; if the minimum is positive, no rational zero exists. All loops and rational operations, including four-square search via the known theorem, have primitive-recursive bounds in the input encoding.

This case does not use a general existential theory of real closed fields or assume that an arbitrary degree-four inequality with only a zero maximum is rationally feasible. The leading term of G has the special sum-of-squares form, and the remaining zero case is only quadratic. It is an exact decision-and-witness compiler for this branch.

## Final count

If no immediate positive branch and no abundant-square decision branch applies, at most THREE clean variables remain:
- With a reciprocal pair: no leaves or pure squares, at most one cube sink: <=3.
- Without a reciprocal pair: at most one source leaf, at most two cube sinks, at most three square sinks. If at least two squares, no cube and no leaf (one square would be separate from the leaf target), giving <=3. If exactly one square, at most one cube, and at most one leaf, giving <=3. If no square, at most two cubes and one leaf.

Every protected clean variable is already counted among these exact types. We never delete it or pretend its linear incoming port is absent. Thus the original instance is either already solved (positive, or the exact negative quadratic abundant-square case), or has at most
    e+3 <= 3delta+3
active variables. In the latter case it is simply the original residual cubic after inactive variables have been removed; there is no hidden height charge. At deficit one at most SIX variables remain. Fixed dimension and the positive branches' PR height bounds do not decide all such residual cubics, nor guarantee the literal Laver +5 entrywise bound. This is an independently useful parameterized simplification of the height program.
