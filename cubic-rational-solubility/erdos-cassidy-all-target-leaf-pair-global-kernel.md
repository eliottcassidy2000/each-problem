# Global leaf-pair compression: bounded kernel with 6delta+11 variables

Continue the protected-port coefficient-deficit construction https://github.com/eliottcassidy2000/each-problem/commit/f59b787f4f02e614d5815cab49260781cd949380. We retain its notation (constant C>0, norm S, deficit delta, exceptional set of size e<=3delta, protected boundary targets of size b<=e). Assume prior explicit shortcuts fail, so the clean functional graph has no directed length-two path on distinct vertices, at most one pure-sink star with leaves, at most one reciprocal pair, and at most three cube sinks. A clean source leaf is not a reciprocal vertex. An unprotected source leaf has no incoming exceptional selected term or clean predecessor and does not occur in any surplus term.

## Two leaves anywhere, not just at one target

If two unprotected source leaves have DISTINCT targets, neither target can be either leaf (the leaf is a source). Set the two targets to +/-1 chosen so their contributions have opposite signs, and all other variables except the two leaves to zero. The entire residual polynomial is an integer B plus x^2-y^2: no term contains a leaf except its own selected term. The identity x=(1-B)/2,y=(1+B)/2 gives a rational point of height <=S+1. The same argument works if the leaves share a target but have opposite signs.

For two same-sign unprotected leaves sharing one target, set the remaining variables to zero. The equation is B(t)+sigma*t*(x^2+y^2)=0 with B polynomial of degree at most three, B(0)=C!=0 and sigma=+/-1. Put u=1/t, X=ux,Y=uy; then X^2+Y^2=P(u)=-sigma*u^3 B(1/u), a cubic with nonzero leading coefficient A=-sigma*C. It suffices to find a rational point with u!=0. Here is the explicit tangent-secant construction independently proposed in the project.

At u=1 put P0=P(1), D=P'(1). If P0 is a rational square (including zero), this already gives the point. Otherwise over Q(s), s^2=P0, take tangent at (u,X,Y)=(1,s,0) in direction (1,D/(2s),m+s) for m=1,...,5. Put K=D^2/(4P0)-P''(1)/2, h_c=(K+P0+m^2)/A, h_s=2m/A. The third point of this tangent line has increment h_c+h_s*s. Its u-coordinate has nonzero irrational part. Join this third point to its quadratic conjugate. Their line has nonzero u-coordinate direction, so its third intersection lies in the affine chart and is rational (by the coefficients and the two conjugate roots). To see at least one choice gives u_R!=0, the sum-of-roots formula on this line gives

u_R = [(1+D*h_c/(2P0))^2+(h_c+m*h_s)^2]/(A*h_s^2) - 2(1+h_c) - b_P/A,

where b_P is the quadratic coefficient of P. Multiplying by m^2 gives a polynomial in m of degree four, with leading coefficient (1+D^2/(4P0^2))/(4A), nonzero. Hence among five distinct integer m one gives u_R!=0. Recover t=1/u_R and x=X_R/u_R,y=Y_R/u_R. This is a fixed number of rational/quadratic operations on coefficients bounded by S; choosing the first successful m gives an explicit primitive-recursive polynomial-height witness (no particular exponent asserted here). Rational sign choices of the square root cancel in the third conjugate intersection. This solves the common-target case whether the target is exceptional or clean.

Thus after these shortcuts, there is at most ONE unprotected source leaf globally. This is stronger than a cap for each individual target.

## Revised kernel count

Unprotected isolated pure squares of opposite signs immediately give a difference-of-squares solution by setting everything else to zero. Therefore only one sign occurs in the hard core, and four of that sign suffice by rational four-square compression (or four negative squares supply a point outright). Keep every protected vertex. The remaining unprotected vertices have the following caps:
- at most one source leaf across all clean and exceptional targets;
- at most four isolated square sinks;
- at most three cube sinks (counted globally, including a cube star);
- at most two vertices of the single reciprocal pair;
- at most one square sink of the single pure-sink star.

Total e+b+1+4+3+2+1 <=6delta+11. Every group deletion preserves existence; a reduced witness extends by zeros with no extra height cost. For delta=1 the kernel has at most 17 active variables, independently of the original number of variables. This improves the previous 30delta+22 and the intermediate per-target bound, without assuming protected leaves are interchangeable. The polynomial-height tangent-secant result is a separate shortcut: its exact comparison with q(S+5) cannot be deduced solely from q(k)>=k. A full fixed-deficit decision remains open; this is a bounded-dimensional residual kernel, not a proof of the universal height conjecture.

## Additional cleanup: classical three-cube identity and mixed quadratic shortcuts

There is a further simple reduction using Ryley's classical rational three-cube identity (see Richmond 1930, https://doi.org/10.1017/S0013091500007604). For any rational R take D=27R^2+9R+3>0 and numerators 27R^3-1, -27R^3+9R+1, 27R^2+9R. The sum of the cubes of these numerators equals R D^3. Direct expansion, or equality at eleven consecutive integers since both sides have degree <=9, proves the identity. Thus THREE clean cube sinks suffice, not four. The corresponding rational point has explicit polynomial height in S (the exact +5 comparison remains separate).

Two clean cube sinks together with any separate clean pure square sink give a much simpler mixed witness: absorb the cubic signs, put x=d/2+u, y=d/2-u, and choose d=-epsilon/3 where epsilon=+/-1 is the square coefficient. Their sum with epsilon z^2 becomes d^3/4+epsilon(z^2-u^2). Choose a rational difference of squares to cancel C+d^3/4. Any clean reciprocal pair together with a separate clean pure square sink similarly works: normalize f(x,y)=xy(x+y), set y=-epsilon, then f=-epsilon(x-epsilon/2)^2+epsilon/4 and again solve by difference of squares. Set other variables zero, including exceptional sources and any star leaves. The crystal-clear positive cases need no genus-one point search.

If an unprotected isolated square coexists with an unprotected source leaf, its target is distinct from that square (the square is isolated). Fix the target sign opposite to the square coefficient and use a rational difference of squares, with all residual target terms absorbed into the known constant. If an unprotected isolated square coexists with a clean pure-sink star with a leaf, likewise set its sink sign and use that leaf, even if it is protected: exceptional sources are all zero in this shortcut. Hence in the residual case containing an unprotected isolated square there are no unprotected source leaves, no reciprocal pair or star, at most one cube sink, and at most four such isolated squares. Total at most 5 unprotected vertices outside the exceptional/protected bank.

If no unprotected isolated square remains, count at most one unprotected source leaf, at most two cube sinks, and at most two reciprocal vertices and one square-star sink. But two cube sinks or a reciprocal pair cannot coexist with that square-star sink by the mixed shortcuts. Thus at most five unprotected vertices in this case as well. The protected count e+b remains untouched; all these shortcuts set exceptional sources to zero unless the single selected target is exceptional, in which case the unprotected status is essential. This improves the general kernel to

    6delta+5 active variables

or 11 at deficit one. This remains a rational-solubility-preserving reduction with explicit PR positive branches and no uniform rational-point decision for the hard core. The classical identity is used here only as an arithmetic tool, not presented as a new sum-of-cubes theorem.
