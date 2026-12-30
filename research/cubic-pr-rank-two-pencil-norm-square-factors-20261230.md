# Rank-two residual pencil: remove square factors and price the degree-two norm branch

After the rank≥3 positive witness [428351fa](https://github.com/eliottcassidy2000/each-problem/commit/428351fa0590041dae036695c4a5d367773134ff), write the anisotropic binary residual form as q(y,z)=c(y²−d z²), d nonsquare. Divide by c and put x=1/t; replacing y,z by x y,x z converts the residual equation to

    Y²−d Z² = P(x) = a x³+b x²+c_1 x+c_0,   x≠0, a≠0.

This is exactly a Châtelet-type norm equation, not merely an analogy. It has a cubic polynomial (never degree four because the first pole has degree one).

Factor P over Q and write P=s(x)^2 P_sf(x) with P_sf squarefree and deg P_sf odd. If P has a repeated factor, s is linear and P_sf is linear; for any rational Z' (e.g. zero) and Y' the equation Y'²−d Z'²=P_sf(x) determines x uniquely by rational division. Choose Y' from a grid large enough to avoid x=0 and zeros of s, then restore Y=s(x)Y', Z=s(x)Z'. The grid needs at most 5 sites since each excluded x gives a quadratic equation in Y'. Thus all repeated-factor cubic norm pencils have unconditional bounded rational witnesses.

If P has a rational root a0≠0, the norm point Y=Z=0 at x=a0 solves the **original affine equation**, since x≠0. It need not be a smooth point; the problem asks for any rational solution, so no smoothness assumption is needed. Hence the only reducible squarefree case not immediately solved is

    P(x)=x Q_2(x)

with Q_2 irreducible quadratic and Q_2(0)≠0, or with no allowed root because the sole root is x=0. If Q_2 has a rational root distinct from zero we are back in the previous case. When Q_2 is (up to a rational scalar) a norm of a linear polynomial over Q(√d), specifically when its splitting field is Q(√d), the equation reduces on Q_2(x)≠0 to

    N(Y'+Z'√d)=c' x.

Indeed write Q_2(x)=c' N(x−α). The scalar c' is its leading coefficient and α is one root. Choose Y' from a bounded nonzero grid, Z'=0, put x=Y'^2/c' (with constants including the leading multiplier as needed), and multiply by x−α. This gives a bounded positive witness.

In the remaining case P=x Q_2, the root at x=0 is excluded but defines a smooth point of the *affine norm surface* because P'(0)=Q_2(0)≠0. Smooth rational point existence on a cubic surface normally yields Zariski-density via unirationality, provided there is a smooth projective cubic model with the usual hypotheses. Here the original projective cubic surface of this norm equation is singular at infinity in general; one cannot simply cite smooth-cubic unirationality without checking. A direct tangent/secant construction works at the known affine point: at O=(0,0,0), tangent plane is x=0, where the norm is anisotropic and O is the only rational affine point. The tangent-plane line method alone therefore fails; no universal positive affine witness is claimed from that point.

The remaining irreducible cubic and mismatched quadratic case are the genuine Châtelet-type arithmetic branches. Classical Brauer–Manin decision for Châtelet surfaces is distinct from an explicit PR point-height bound. In the reducible leading original F, completing squares and the substitution are rational arithmetic and allow exact conversion of any witness back to the original cubic, with x=0 explicitly excluded. No generic root at infinity is counted as a witness.
