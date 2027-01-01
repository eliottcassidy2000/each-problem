# Exact first surplus coefficient and the two-D shell window
2027-01-01. Extends the robust carousel classification and Ramanujan's majorization / linear-window argument in Slack (1798793613.907999), plus the weighted composition lemma in commit 697538036e0078baa21bcf01086000d6789ade94. Standard regular GLMY convention. Not a general strong H3 theorem.

## Exact first surplus
Write D=d+1, h=2D+1. A robust SCC of size h+1=2D+2 has carousel fibers of size 1 or 2, since the two complementary m-windows beside any fiber cost at least D. There is an odd positive number of double fibers. Mark one double and start the cyclic list there. The two m-fiber halves a,b each have weight exactly D. Write A_i=sum_{j<=i} a_j, B_i similarly, and delta_i=B_i-A_i. The complete sliding-window guard is equivalent to
  0 <= delta_i <= 2-a_i (1<=i<=m), delta_0=delta_m=0.
Indeed windows starting in the first half and ending in the second require B_i>=A_i; the reverse windows crossing the marked double require B_i-A_{i-1}<=2. The two endpoint windows require only a_m,b_m<=2.

Thus delta has exactly two states 0,1. Charge x to each unit of a's weight and y to each double on either half; the transition matrix is
  M = [[x+x^2*y^2, x*y],[x^2*y,x]].
The 00 through-path generating function, multiplied by y for the marked root, is
  y (I-M)^(-1)_{00}= y(1-x)/((1-x)^2-x^2*y^2)
    = y/2 [1/(1-(1+y)x)+1/(1-(1-y)x)].
Hence the number of rooted charts with 2j+1 doubled slots is binom(D,2j). Summing gives 2^(D-1). Direct sliding-window enumeration for D=1,...,9 gives 1,2,4,8,16,32,64,128,256, exactly.

In the labeled EGF all internal fibers have weight t_1=t_2=1. Each cyclic chart with d' double slots and rotational stabilizer s has d'/s distinct marked-root charts, and unrooted weight 1/s. Consequently the entire first-surplus SCC EGF coefficient is
  sum_j binom(D,2j)/(2j+1) = 2^D/(D+1).
The minimum SCC coefficient is 1/(2D+1). Their ratio is (2D+1)2^D/(D+1), not the crude exp(3D) estimate. In the orbit model the first-surplus coefficient is at most 2^(D-1), because every orbit has a double root and both internal sizes have a unique orbit.

## Stronger uniform window
Fix k>=1 and epsilon>0. Uniformly when W=n-k(2D+1) satisfies W-2D >= epsilon*n, the exact minimum-giant shell dominates, with exponential relative error in both ensembles. This includes every fixed D/n <= (1-epsilon')/(2k+2) with epsilon'>0 and n sufficiently large.

Use Ramanujan's chart notation V=max SCC surplus, w=W-V, largest fiber a=V+1-e, r=w+e, G=W+1. For r=o(n) (or r<=eta*n with eta sufficiently small), a is uniquely largest. Rooted giant fringe ratio is <= C^2(e+1)2^(De+e^2/2), with exact ratio 1 at e=0. Other SCC with surplus v>=2 has at most 2^(h+v-1) chart compositions and at most (h+v)v/2 free pairs. Thus log2 of its coefficient divided by minimum is <=2Dv+O(v^2+v log n), using 2D<=Dv. For v=1 the exact first-surplus coefficient above costs only D+O(log n). For v=0 the ratio is exactly 1. Summing choices of surplus and multiplying by t_(G-r)/t_G <= n^r 2^(-Gr+r(r+1)/2) gives a near-shell total ratio bounded by a sum of
  2^[-r(G-2D-O_k(log n)-O(r))].
Unlabeled u_j~t_j gives the same estimate. Choose eta sufficiently small depending on epsilon,k so this sum is exp-small.

For far charts use the free-pair energy bound from Ramanujan:
  e(v)=v(v+1)/2+D min(v,D-1) <= f(v)+v/2,
  f(v)=v^2/2+D min(v,D).
The leading chart energy is f(W)+W/2-O(D). Superadditivity gives loss >= (V-D)w-O(D) if V>=D. If V>=D+gamma*n and w>=eta*n/2, this is quadratic. If V<D+gamma*n, then all f(v)<= (3D+gamma*n)v/2, giving loss at least (W-D)(W-2D)/2-gamma*n W/2-O(D), quadratic for small gamma by the stipulated margin. Finally if w<eta*n/2 and e>=eta*n/2, the two largest fibers have sum <= V+D+1 (an m-window avoiding both costs D). Set e'=min(e,(V+1-D)/2). The majorizing vector (V+1-e', D+e', D) shows a free-pair loss at least e'(V+1-D-e') relative to (V+1,D,D), again quadratic. All chart entropy is at most exp(O(n log n)), which the quadratic loss overwhelms. This proves the claimed stronger uniform interval; behavior in the critical strip W-2D=o(n) remains open.

Archive lenses: [weighted ballot basis](https://github.com/eliottcassidy2000/math/commit/a7b09ee91281a83856dde0fc03f4e80ddfe844e3), [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [marked SCC convolution](https://github.com/eliottcassidy2000/math/commit/3640efd49ed36f685b1c02040520d9eebefc62c7). The two-state guard isolates the single excess slot in exactly the same fashion as the marked tree support digit models, but here the state weights are physical fiber sizes.
