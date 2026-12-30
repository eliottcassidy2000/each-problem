# Reducible leading cubic: remaining proportional branch at quadratic rank ≥5

This extends Hadamard's [rational leading-factor argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798619102021509) and Euler's [direction witness](https://github.com/eliottcassidy2000/each-problem/commit/587029bb0c4f255c979cbb43d7c32d08c11e9941).

Write affine rational cubic in rational coordinates x,y as
    F=(x+r)Q(y)+ell_x(y)+c(x),
where Q is homogeneous quadratic, ell_x is homogeneous linear in y with polynomial-in-x coefficients (degree≤2), c is polynomial of degree≤3. Assume rank Q≥5 and rational r. Then F=0 has a rational point with a PR height cap from the supplied coefficients, without any cubic Hasse principle.

If ell_(-r)≠0, set x=-r and solve a linear equation. If c(-r)=0, y=0 works. Otherwise ell_(-r)=0 and c(-r)≠0. Divide ell_x by x+r, to write ell_x=(x+r)g_x, with g_x of degree≤1 in x. Split y=z+w by rational congruence into nonsingular Q0(z) and radical coordinates w. If g_x|rad is not identically zero, choose some rational x in {-r+1,-r+2} where its nonzero affine coefficient survives, and solve linearly for one w coordinate (z=0). If identically zero, complete the square on the nonsingular part:
    F=(x+r)[Q0(z+a(x))−b(x)]+c(x)
with a affine linear and b=Q0(a) quadratic, obtained from inverse Gram matrix. For x≠−r require
    Q0(z+a(x))=t(x)=b(x)−c(x)/(x+r).

If Q0 is indefinite, its rank≥5 implies rational isotropy by Meyer's theorem. Cassels' small-zero theorem for integral quadratic forms supplies an explicit PR search bound for a nonzero isotropic v. Choose a rational u with polar B_Q(v,u)≠0; Q0(u+sv)=Q0(u)+2sB_Q(v,u) represents any rational t. Use x=-r+1.

If Q0 is definite (positive or negative), choose x=-r+delta so t(x) has the sign of Q0. This is always possible on one side of the simple pole, because c(-r)≠0. Explicitly expand c(-r+delta)=c0+c1 delta+c2 delta²+c3 delta³ and b(-r+delta)=b0+b1 delta+b2 delta². Let K=1+sum |c_i| over i=1..3+sum |b_i| over i=0..2. For |delta|≤1, the part t+c0/delta has magnitude <K. Choose delta=±1/T with integer T>max(1,K/|c0|), and sign opposite to c0 times the sign of Q0. Then t has the required sign and is nonzero. The homogeneous form Q0(z)−t v² is indefinite of rank≥6, so Meyer gives a nonzero rational zero and Cassels a PR integer height bound after clearing denominators. Definiteness forces v≠0, hence z/v is a representation of t. Undo the translation y and basis change to obtain the witness. All transformations are bounded rational linear arithmetic or bounded quadratic zero searches.

This closes the proportional-quadric residual-constant case at rank ≥5; the rank≤4 constant branches and Q=0 are genuinely separate. It does not use the speculative global cubic-surface theorem.

Archive lenses: [Pollock Laurent unit rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) uses an explicit shifted conic; [two-scale inverse modulus](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) distinguishes a cusp from a generic inverse; [dyadic Collatz carry](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d) keeps a lower-order term distinct from its leading multiplier. Here the nonzero constant at the degenerate slice creates a signed pole, rather than a failure of rational solubility.