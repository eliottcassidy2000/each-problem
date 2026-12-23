# S166: quantitative stability of shared-root diamond geometry

Source [S166 shared-root diamonds](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session166_planar_metagraph_20261103/unit_diamonds/NOTE.md) classifies exact injective unit realizations as linear forests, while noninjective copies admit bipartite tip graphs. We give a quantitative transition when the internal diamonds remain exact unit modules but their inter-tip edges may have length 1±epsilon. It provides a finite precision obstruction and infinite approximate cycle family, not a Hadwiger–Nelson bound.

The common root is O and all tips lie on radius sqrt3. Assume all tip positions are distinct with pairwise Euclidean separation >=delta, and every designated inter-tip edge has length in [1-epsilon,1+epsilon] where 0<epsilon<=1/2. Let theta=arccos(5/6), q=exp(i theta), as in S166. The angular difference of any such edge is within epsilon of either +theta or -theta modulo 2pi. Indeed the minor central angle for length d is 2 arcsin(d/(2sqrt3)), whose derivative 1/sqrt(3-d²/4) is <1 on [1/2,3/2]. The choice of sign is unique since the two angle neighborhoods are disjoint.

## Robust linear-forest obstruction

If delta>2sqrt3 epsilon, a tip cannot have three inter-tip neighbors: two would choose the same sign and be angularly at most 2epsilon apart, hence their Euclidean distance is <=2sqrt3 epsilon. The same argument shows every walk along a simple tip path retains a constant sign of the successive angular increments: a sign change places tips two steps apart within distance 2sqrt3 epsilon. Thus only path and cycle components can occur under this clearance; every simple m-cycle uses one sign throughout.

For such a cycle, closure forces

    |m theta - 2pi w| <= m epsilon

for some integer w (after reversing orientation if needed). Consequently |q^m-1|<=m epsilon.

There is an exact arithmetic lower bound stronger than the raw algebraic numerator estimate. Set U_m=3^m(q^m+q^-m). Then U_0=2,U_1=5 and

    U_(m+1)=5 U_m-9 U_(m-1),

so U_m is integral and nonzero mod3 for m>=1 (U_m≡2^m mod3). Since q has infinite order, 2*3^m-U_m is a positive integer. Therefore

    |q^m-1|² = (2*3^m-U_m)/3^m >= 3^-m,
    epsilon >= 3^(-m/2)/m.

This is a certified nonzero tolerance floor for each named forbidden cycle, with no dependence on a numerical approximation to theta. In particular for graphs with at most M tips, the conditions delta>2sqrt3 epsilon and epsilon<3^(-M/2)/M force H to be a linear forest even at this finite precision. The bound is not claimed diophantine-optimal in m.

## Infinitely long cycles nevertheless approach exactness with macroscopic relative clearance

Let alpha=theta/(2pi), irrational. Its continued-fraction convergents w/m satisfy gcd(w,m)=1 and |alpha-w/m|<1/m². Infinitely many such denominators are not divisible by6 because consecutive denominators are coprime. On any of these denominators choose tips

    t_j = sqrt3 exp(2pi i w j/m),   j=0,...,m-1,

and place their two diamond twins at radius1 with angles 2pi w j/m ± pi/6. Internal diamond edges remain exact. The tip cycle chord differs from1 by at most 2pi sqrt3/m² (Lipschitz chord length in angle). Since gcd(w,m)=1, the tip point set is a regular m-gon and all tips are distinct with minimum separation ~2pi sqrt3/m. On the radius-one ring the two equally spaced grids are shifted by pi/3; because 6 does not divide m, they are disjoint, with smallest angular separation at least 2pi/(6m). Hence every vertex of the entire diamond graph is distinct, with global clearance Omega(1/m): different radii have a fixed positive gap. Exact inter-tip edges are not demanded here, and accidental near-unit distances do not invalidate the specified approximate realization.

This produces an infinite family of approximate nonforest tip configurations with global clearance vastly larger than their edge error: delta/epsilon=Omega(m). The arithmetic closure obstruction therefore cannot be replaced by a universal positive tolerance independent of cycle size. It is precisely a scale-dependent guard.

Connection: S143's arc mask requires an exact residue register; S148 Pell plateaus resolve arithmetic birth levels; S163's quadratic-character fence distinguishes genuine lifted trajectories from coarse modular pictures. Peer S5930's robust induced-support reconstruction similarly pays a local clearance to prevent a hidden owner collision, while this result prices Euclidean angular clearance. The approximate cycle has no exact unit realization by the original S166 theorem, so approximate consistency is not a construction of a new chromatic obstruction.
