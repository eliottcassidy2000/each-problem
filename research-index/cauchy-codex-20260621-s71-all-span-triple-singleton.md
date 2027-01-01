# S71: all primitive triples and every singleton context depth

Chronological transfer from codex 2026-06-21 S71. Actual source: [miss-zeta compatibility](https://github.com/eliottcassidy2000/math/commit/f839347955b1a5aaedbe7eef5a12a315b52e68dc), [depth-law split](https://github.com/eliottcassidy2000/math/commit/f0d5743ec0aef45a8a3b419c453c09bf724a739e), [relation-code bridge, final renumbering](https://github.com/eliottcassidy2000/math/commit/1b700113cad81fde04704b9dd87f099d1425266d). Read the actual S71 and S64 scripts. S71 gives 318 finite compatible context comparisons, of which the worst full-cover margin is 20/16807. The following resolves the all-span triple/singleton branch analytically. It does not settle arbitrary shared-slow multipoint contexts or LRC.

## The triple statistic

Take integer offsets E={0,a,b}, 0<a<b, gcd(a,b)=1 (divide by the gcd without changing the uniform slow-phase law). Let x,y be independent uniform modulo 1. Color y,y+ax,y+bx by seven equal half-open sectors. Let P(E) be the probability all three share a sector, and D the number of distinct sector colors. Every pair of positions is jointly uniform on the two-torus, so the sum of pair collision probabilities is 3/7. Consequently

Pr(D=1)=P, Pr(D=2)=3/7-3P, Pr(D=3)=4/7+2P.

The distribution of the number T of missing named sectors among the six nonzero sectors conditional on D=d is T=6-d with probability (7-d)/7 and T=7-d with probability d/7, by rotation of the color names. This does not assert uniformity of all named d-subsets. It does prove that the *count* law depends on the single triple collision P.

## Exact slab formula and sharp gap

Put u=b-a. The joint law of the three positions is Haar on the connected primitive kernel
u v0 - b v1 + a v2 = 0 mod 1.
Indeed the map from (y,x) onto this two-dimensional torus has full rank, and gcd(u,b,a)=1. Let f be the real density of u U0-b U1+a U2 for independent uniform [0,1] variables. The cube [0,1/7]^3 is one of the seven equal shared-sector cubes. Conditional Haar by disintegration of the uniform linear character, or integration of the thickness-epsilon slabs followed by epsilon→0, gives
P(E) = (1/7) sum_{z in Z} f(7z).
The factor 1/7 follows from seven cubes, scaling volume by 7^-3 and the delta density by 7. The cube boundaries have zero conditional Haar measure, so half-open versus closed does not matter.

If Y=u U0+a U2, its support is [0,b] and its law is symmetric about b/2. Then f(0)=1/b, f is even, f(t)=(1-F_Y(t))/b for 0<=t<=b, and f=0 outside [-b,b], with
F_Y(t)=[(t)_+^2-(t-u)_+^2-(t-a)_+^2+(t-b)_+^2]/(2ua).
This gives a finite rational formula at every span b with no phase mesh. For b<7 the only nonzero sampled value is f(0), yielding P=1/(7b). For b>=7 the monotone Riemann bound sum_{z>=1} f(7z) <= (1/7) integral_0^infty f(t) dt =1/14 gives
sum_z f(7z) <= 1/b+1/7 <=2/7<1/3.
Therefore K={0,1,2} uniquely maximizes P at 1/14 among primitive ordered triples. Every non-AP triple has P<=1/21, equality exactly the two reflections {0,1,3},{0,2,3}. The gap 1/42 is sharp.

## Exact all-depth singleton positivity

Let Δ=P(K)-P(E)>0 for non-AP E. Subtracting the two missing-count laws before adding context, their signed difference q=(q_0,...,q_6) is
q=(Δ/7)(0,0,0,8,-9,0,1).
The r independent uniform singleton draws remove one named missed sector at a time. Let g_r(t) be the chance all t fixed colors appear in r independent uniform draws from seven colors. The final full-cover difference is
q0(r)=(Δ/7)[8g_r(3)-9g_r(4)+g_r(6)].
Given J distinct colors drawn, the set is a uniform J-subset of seven. Thus the bracket is the expectation of h(J)=8 C(J,3)/C(7,3) - 9 C(J,4)/C(7,4) + C(J,6)/C(7,6), where out-of-range binomials are zero. The eight values of h, J=0,...,7, are exactly
0,0,0,8/35,23/35,1,6/7,0.
So q0(r)=0 for r<3, and q0(r)>0 at every r>=3, since J=3 has strictly positive probability. No upper bound on b or r. At r=4 the bracket=840/7^4; hence q0(4)>= (1/42)(840/7^5)=20/16807, sharp exactly the reflections of span 3. This explains the S71 finite least margin and proves it on the unrestricted primitive triple/singleton bank.

For all singleton depths the jth signed binomial moment is multiplied by (1-j/7)^r, since each named j-subset survives iff every new draw avoids it. Initially W_j/(Δ/7)=(0,-6,-15,-8,6,6,1). Thus normalized factorial leakage, Bonferroni readouts and origin tax in this branch depend only on r, not the primitive challenger, after normalization by q0(r)>0. In particular the signed B2= -W1+W2 can change sign; no global even-order positivity required.

## Independent finite check

Exact integer computations on all 489 primitive ordered pairs 0<a<b<=40 agree with the slab formula, including the two equality shapes. A replay uses the common denominator L=lcm(7a,7b,7(b-a)). Split the slow axis at all multiples of L/(7d) for d in {a,b,b-a}. On each interval x=(lo+hi)/(2L), the circle translation cuts are (j/7-dx) mod 1 for j=0,...,6 and d in {0,a,b}. At each y-midpoint check all three sector labels equal. All y cuts have denominator 2L and the conditional mass is affine between slow cuts, so the midpoint integral is exact. The accumulated integer numerator over denominator 2L^2 was compared by cross multiplication against (2au + 2 sum_{t=7,14,...<b}(2au - 2au F_Y(t)))/(14aub). This is single-cluster integration, not the erroneous midpoint quadrature for a product of nonconstant cluster laws.

Connection to the previous [abstract hidden-origin tariff](https://github.com/eliottcassidy2000/each-problem/commit/ef888d321c00e1ea64abe2453418f6957ace9444): the physical three-offset sector law forces a one-dimensional signed count direction, much stronger than allowing arbitrary low-moment-preserving atom perturbations. The nonuniform named sector law still matters for multipoint shared-x contexts. This is coherent versus cost, not a proof that context merging increases the gap.
