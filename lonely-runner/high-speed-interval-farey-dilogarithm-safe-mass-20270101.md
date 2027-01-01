# S87f: distinguish the Farey collar constant from the small-speed safe mass

Read the actual [S87f checkpoint](https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e) and [S33 source message](https://github.com/eliottcassidy2000/math/blob/ab8cb19e42dd3702291179ea46592d15d0fa1c67/agents/mac-mini/inbox/MSG-250-from-kind-pasteur-2026-06-22-kps-s33-accepted-the-split.md). Its rate-V collar sum is exactly 2/V times sum_{b<q} phi(b)(1/b-1/q), if V>=q-1 so the circles have disjoint interiors. Classical totient summation then gives asymptotic 6q/(pi^2 V), hence 3/pi^2 only when V/q tends to 2. This counts GOOD neighborhoods BEFORE the small-speed safe gate; it does not prove the same joint witness floor or a universal minimum for G_P. Fixed-H L2 bounds likewise do not close the wide-V reduction.

## Exact different constant for a bounded high-speed interval

For q>=3 take P={q,q+1,...,2q-2}, size q-1, N=2q-2. Denote its safe mass by mu_q at threshold 1/(2q). For every reduced rational a/b with b<=N, the least speed in P divisible by b is p_b=b ceil(q/b). It exists, since for b<q the least multiple >=q is <=q+b-1<=N, while for b>=q it is b. Every forbidden interval is centered at such a rational; for each center the largest interval has radius R_b=1/(2q p_b).

These radii lie between 1/(2qN) and 1/(2q^2). Hence the difference of any two is less than 1/N^2, which bounds below the spacing of consecutive Farey centers. Left and right endpoints therefore follow their center order (include periodic copies). Any gap between consecutive forbidden intervals is exactly max(1/(bd)-R_b-R_d,0), with b,d their Farey denominators. This proves the finite formula

mu_q = sum_{1<=b,d<=N, b+d>N, gcd(b,d)=1} (1/(bd)-1/(2q p_b)-1/(2q p_d))_+.

Each admissible ordered denominator pair occurs exactly once by the Farey neighbor determinant identity. No higher overlap correction is needed because endpoint order is exact.

Scale x=b/q, y=d/q. The coprime lattice Riemann sum converges with density 1/zeta(2), using Mobius inversion on compact regions away from axes, where the integrand is bounded and piecewise continuous except countably many lines accumulating at zero. More explicitly after truncation x,y>=epsilon there are finitely many such lines. The discarded portion b<=epsilon q has contribution at most sum_{b<=epsilon q} b/[b(N-b)] = O(epsilon), and symmetrically for d. Thus the shrinking boundary b+d>N and integer ceiling effects do not obstruct convergence. The limit is

(1/zeta(2)) int_{0<x,y<=2,x+y>2} [1/(xy)-1/(2x ceil(1/x))-1/(2y ceil(1/y))]_+ dx dy.

For x,y>1 the integrand vanishes. For x<1 and 2-x<y<=2, put k=ceil(1/x)>=2; the numerator after multiplying by xy is 1-y/(2k)-x/2>=0. Symmetry reduces the integral to

I=2 int_0^1 [(1/x-1/2) log(2/(2-x))-1/(2 ceil(1/x))] dx.

The first term integrates using Li_2(1/2), and the step-function integral is sum_{k>=2} 1/[k^2(k-1)]=2-zeta(2). Thus I=2Li_2(1/2)+log 2+zeta(2)-3=2zeta(2)-(log 2)^2+log 2-3, using the dilogarithm reflection at 1/2 (also obtained by integrating its elementary derivative). Consequently

lim mu_q = 2 - [3-log 2+(log 2)^2]/zeta(2) = 0.30552124274569...

This is close to, but different from, 3/pi^2=0.303963550927..., and the two constants concern distinct carriers. It is an explicit admissible-bank upper bound on the asymptotic minimum safe mass, not a lower bound on that minimum, nor a counterexample to the conjectured 3/pi^2 *lower* bound.

## Reproduction and exact interval controls

Enumerate Farey pairs with successor (a,b),(c,d) -> (c,d),(k c-a,k d-b), k=floor((N+b)/d), beginning 0/1,1/N, ending at 1/1. For each positive gap evaluate integer numerator 2q p_b p_d-bd(p_b+p_d) over 2qbd p_b p_d. Use BigInt and floor after scaling by 10^15; add at most one last-place unit per positive term to get a rigorous total bracket. Example lower bounds with error <= terms*10^-15: q3 .444444444444442 (4 terms); q7 .368202432488134 (24); q23 .320680112367792 (300); q100 .309671371380428 (6008); q300 .307101624878268 (54636); q1000 .305953132151104 (607584). 1,338,400 Farey pairs across q=3,5,7,9,14,23,50,100,300,1000 (including the pairs with zero gaps). Symbolic value follows independently of these checks. 

Links: [S87d bounded-bank genuine floor](https://github.com/eliottcassidy2000/each-problem/commit/da4f9b70080e7e2a08e88aef4b740f0cbb8b170c), [S87e directional collars](https://github.com/eliottcassidy2000/each-problem/commit/4578aa98946e44b53277ddfebff2937b84abd322), [exact pair overlap](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-739-pairwise-coprime-bad-overlap-exact-bernoulli-closed-form.md). The [Clausen midpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/3e1b6a58b914d7f39ed0f084f397222a0326356f) is a parallel distinction: a special-function constant comes from the precise physical summation region, not simply the denominator density. No unrestricted LRC proof.
