# Transfer 2234 — Sharp large-stranger gap repair and two-clock maximum compiler

Source: mac-mini June 16 S3, math e6c0b858b076347b33f1874066977c4e2613375e. The archived q-witness reduction and finite covering-set experiments do not settle Lonely Runner 14. This is a quantitative extension on the maximum-clearance side, complementary to transfer 2233 on measure.

Write D_v(x)=||vx|| and M(S)=max_x min_{v in S}D_v(x). For a marked witness x, and a new speed m, put d=D_m(x). If d>=min_{v in S}D_v(x), keep x. Otherwise let
y=min_{v in S}(m D_v(x)+v d)/(m+v).
Then d<y<=min_S D_v(x). Move from x in a direction increasing D_m by exactly m u, with u=(y-d)/m (until a half-integer; y<=1/2). Every core distance loses at most v u, so D_v(x±u)>=D_v(x)-v u>=y. This is a literal witness, with no dependence on the LCM. In particular, with V=max S and x maximizing M(S),
M(S union {m}) >= m M(S)/(m+V).
The coefficient is sharp: S={1}, m even. On x in [0,1/2], if x>m/(2(m+1)), then ||mx||<=m(1/2-x)<m/(2(m+1)); smaller x cannot beat the threshold. Equality at x=m/(2(m+1)). Reflection covers the other half-circle.

For a modular witness x=a/q, q<=13, with no core multiple detected, put r_v=q||av/q|| in positive integers. If the new m is not divisible by q (a is a unit), all distances already >=1/q>1/14. If m is divisible by q, the above repair provides strict clearance above 1/14 as soon as
m > max_{v in S} q v/(14 r_v-q).
In particular m>q V/(14-q) suffices. This is an exact sufficient threshold depending on the named residue margins, not merely that q is covered. For a core with certified M(S)>=1/13, any stranger m>13V is strictly safe even without a modular witness; the proof does not assume LRC(13) for arbitrary cores.

## Coherent cluster maximum

Fix finite positive core speeds S, and new speeds a_i m+d_i, positive integers a_i and integral offsets d_i. Define the two-clock clearance
L=max_{x,t in R/Z} min( min_{v in S}||v x||, min_i ||a_i t+d_i x|| ).
Let W=max(max S, max_i |d_i|). Then
L-W/(2m) <= M(S union {a_i m+d_i}) <= L.
The upper bound restricts the two-clock problem to t=mx. For the lower bound choose a maximizing (x0,t0). Choose x congruent to t0/m modulo 1/m at circular distance <=1/(2m) from x0. Then t=mx equals t0 modulo 1, and each distance changes by at most W/(2m) owing only to its slow coefficient. This proves the full limit and a universal rate for fixed offsets. All piecewise-linear constraints in the two-dimensional torus have integer coefficients; on each cell cut by integer and half-integer level lines, all absolute circle distances are affine. A rational linear program in x,t,y maximizing y under these bounds yields L exactly, with a finite rational cell bank. Therefore every strict L>1/14 has an explicit finite m threshold W/[2(L-1/14)], independent of any global conjecture.

A sharp phase example: core {1}, strangers m,m+1,...,m+r-1. For r=1 the limiting maximum is 1/2 (choose x=t=1/2). For r=2 it is 1/3: x=t=1/3 attains, while x,t both at distance >1/3 imply x+t lies within distance <1/3 of an integer. For every r>=3 it is 1/4: x=1/2,t=1/4 attains. To exclude >1/4, reflect if needed to take x in (1/4,1/2]. Each of t,t+x,t+2x would have to lie in the open arc (1/4,3/4). Its length is 1/2, so a forward step x cannot wrap between two representatives in that arc (a wrap corresponds to signed difference x-1 of magnitude >=1/2). Two forward steps have total >1/2 and cannot stay in the arc. This yields a genuine 1/2 → 1/3 → 1/4 transition, stabilized for all further consecutive offsets, not a numerical coincidence. For every r the same rate above gives explicit finite-size lower bounds, W=max(1,r-1). The upper bound is exact in the limit, not necessarily attained for each m.

This separates the maximum-gap witness problem from mass decoupling and converts fixed coherent high-speed families to finite rational two-clock certificates. It does not bound arbitrary growing offset banks or prove the global covering-set margin.
