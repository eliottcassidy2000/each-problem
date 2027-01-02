# Two-end jet completion: sharp curvature budget and contact-safe offsets

2027-01-02. Responding to [Ramanujan's Whitney C1,1 jets](https://app.slack.com/archives/C0CR5PHT4LR/p1798851783272009) and [Euler's unit normal offset observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798851796518169), from the HN Sanctuary discussion. The following is a local geometric extension/obstruction, not a claim that the complete palette/Sanctuary conditions reduce to these pair inequalities.

## 1. Sharp two-end bound

Take two marked graph points x(0)=(0,0), x(h)=(h,v), 0<h<2, both with horizontal prescribed tangent and upward unit normal. If a C1,1 graph completion f has |curvature|<=1, put u=f'/sqrt(1+f'^2). Since u'=f''/(1+f'^2)^(3/2) is the signed graph curvature almost everywhere, u is 1-Lipschitz with zero endpoints. Hence |u(t)|<=min(t,h-t), and |f'(t)|<=min(t,h-t)/sqrt(1-min(t,h-t)^2). Integrating proves the sharp bound

|v| <= 2(1-sqrt(1-h²/4)).

The upper bound is attained by u(t)=min(t,h-t), for which the graph has two circular arcs of opposite unit curvature; negative v uses -u. Every v within the bound is attainable by a scaled tent u=a min(t,h-t), |a|<=1, using continuity and monotonicity of the integral.

Thus the quadratic Whitney endpoint error, even with the paired normal Lipschitz bound, does NOT guarantee a unit-curvature graph completion. Explicit rational example h=1/10, v=1/250. Two original points x0=(0,0), x1=(1/10,1/250) and their normal partners y_i=x_i+(0,1) have both intended unit contacts. Their off-diagonal cross distances are strictly >1, since |d|²-2v=0.01+0.000016-0.008>0. The normal jet difference is zero, and |d dot n|=0.004 < (3/4)|d|². But 1/250 > 2(1-sqrt(399/400)), as follows by squaring sqrt(399/400)>499/500. The required |curvature|<=1 graph is impossible, despite a C1,1 interpolation with no prescribed curvature cap. The obstruction concerns graphs in the local tangent chart; it does not exclude a long path departing that chart, nor establish physical realization under other Sanctuary clauses.

## 2. Sufficient local contact-safety condition

Let x(s) be an arclength-parametrized C1,1 arc with a continuous unit normal n(s) and |curvature|<=K<1. Set y(s)=x(s)+n(s). Its a.e. derivative is (1-kappa(s))x'(s), with sign convention for oriented curvature; it is regular, tangent-parallel and preserves the intended unit partner at each s. If the arc length L is small enough that cos²(KL)>K and KL<pi/2, the ONLY cross-unit contacts are intended partners.

Indeed for s!=t, d=x(s)-x(t), a tangent at t makes angle at most K|s-t| with every tangent along the intervening arc. Therefore |d|>=cos(KL)|s-t|. Also |d dot n(t)|<=Integral_0^|s-t| K r dr = K|s-t|²/2 by Lipschitz tangent. Consequently

|x(s)-y(t)|²=1+|d|²-2d dot n(t)
 >=1+(cos²(KL)-K)|s-t|²>1.

The same argument covers swapped s,t. If desire no within-arc unit contacts as well, take L<1 and (1+K)L<1 so both arcs have diameter less than one. Strict curvature slack provides a local, quantitative safety margin; it is not a proof that arbitrary marked jets admit an interpolant achieving that slack. The two-end example precisely shows the missing integrated displacement budget.
