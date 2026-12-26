# Gilbreath integer antidiagonal: a push-down obstruction to the nonnegative fold LP

This extends the [integer antidiagonal and prime-collision ledger](https://github.com/eliottcassidy2000/each-problem/blob/a40144d7e867d49a3638841c31b3d6da41734f93/gilbreath/integer-antidiagonal-span-defect-and-prime-collision.md). The source gives an exact nonnegative linear account of the actual folds, and a sufficient LP dual for a target height. Here identify a fundamental limitation of that relaxation: **even the entire exact raw tape and every shallow row cannot by themselves improve the deeper all-sums upper envelope in the fold-positivity relaxation**. The nonlinear sign choice is indispensable.

Let a_t(i) be the actual absolute-difference triangle on length D+1, d_j=a_(D−j)(j) the exact right antidiagonal, M(i,t)=sum_(h=0)^(D−i−t) binom(D−i−t,h)d_(i+h) its all-sums envelope. Define actual nonnegative even fold charges

    q(i,t)=a_t(i+1)+a_(t+1)(i)−a_t(i).

The exact linear backward equation is a_t(i)=a_t(i+1)+a_(t+1)(i)−q(i,t). The additional nonlinear constraint is q(i,t)∈{0,2a_(t+1)(i)}. This latter constraint is not part of the linear relaxation studied here. All triangle entries remain nonnegative integers.

## Integral push-down

Fix any row level r<D. Assume that the whole exact rows 0 through r and the entire right antidiagonal are known, as they could be for the actual primes. Put

    B_i=M(i,r)−a_r(i),  0<=i<=D−r.

The source's fold formula gives

    B_i=sum_(j>=i, t>=r, j+t<D) binom(j−i+t−r,t−r) q(j,t).

Each coefficient is nonnegative. For fixed j,t the coefficient is nonincreasing as i increases (and becomes zero after i>j), hence B_0>=B_1>=...>=B_(D−r)=0. Moreover B_i is even, since actual q is even.

Replace ALL charges at depths >=r by

    q'(i,r)=B_i−B_(i+1),   0<=i<D−r,
    q'(i,t)=0 for t>r,

and retain original q for t<r. This is an integral nonnegative even ledger. Define a' by setting every row t>r equal to the all-sums envelope M, and every row t<=r equal to its actual supplied row a. All entries remain nonnegative integers, and the whole antidiagonal is unchanged.

Check the linear backward equation: above r both M and q'=0 satisfy it; at r,
    a_r(i+1)+M(i,r+1)−a_r(i)
    = (M(i,r+1)+M(i+1,r)−M(i,r)) + B_i−B_(i+1)
    = q'(i,r),
and below r all actual entries and charges are unchanged. Thus a' satisfies every linear equation, all exact observed shallow rows (in particular all exact raw subspans), even integrality and positivity, and every target at depth >r attains M on this SINGLE relaxed triangle.

## Consequence for proposed height certificates

In the relaxation that retains the full linear fold identities and q>=0 (even integer q and nonnegative integer entries are allowed), the best simultaneous upper bounds for all deeper cells are still exactly their all-sums envelopes, even if the complete actual raw tape and all rows through r are supplied. Any certificate based only on additional sums of those known rows cannot lower the deeper bounds. The fold-positivity LP dual in the source is valid, but cannot do more here: its target inequalities are saturated by the push-down witness.

For a genuinely stronger bound one must constrain actual fold support, observe some deeper entries, or exploit the discrete local two-choice equation q∈{0,2a_next}. The pushed charges need not satisfy that last condition. Therefore this is NOT an integer-difference counterexample, not a collision on actual prime tapes, and not an impossibility theorem for arithmetic height certificates that use authentic local signs.

The push-down is simultaneous for every target, not just individual LP extrema; it identifies a precise relaxation failure analogous to eliminating boundary debt without preserving local incidences. In particular a dense collection of exact measured raw prime subspans cannot substitute for the actual fold-selection guard.

Exact verification can reconstruct q' from direct random or exhaustive small triangular arrays and check the equations and target envelopes; the algebraic proof handles every finite D and r.
