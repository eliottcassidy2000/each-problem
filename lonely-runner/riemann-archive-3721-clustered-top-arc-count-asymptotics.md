# S289: the clustered-top obstruction to every arc-count peel, with a direct solution of the entire family

Archive 157/5047 index 3721, Klein S289 2026-07-13. [Source](https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2) resolves a theorem-number collision (canonical THM-732 is Kind-pasteur's exact rational Bernoulli form) and reports that {1,90,...,101} defeats the crude arc-count certificate at every peel. The assertion that only isolated far elements work is not a proved iff. Here the reported obstruction extends to an explicit infinite covering family; its exact arc-count ratios and strict witnesses are calculated separately. No need for a universal cancellation claim.

## 1. A simple strict witness for the whole growing cluster

Let V_N={1,N,N+1,...,N+11}, N>=2. For N>=16 choose
t_N=(floor(N/2)+1/4)/N.
Then t_N=1/2 ±1/(4N), where the sign is plus for even N, minus for odd N. The phase N t_N is 1/4 mod 1. Thus for every k=0,...,11, (N+k)t_N equals 1/4+k/2 ± k/(4N) mod1, whose distance to an integer is at least 1/4−11/(4N)>1/14. The speed1 clears too. In particular every such V_N is strictly lonely at a *named rational time*, even though its top two speeds are nearly equal. For N=3,...,15 the exact finite rational cut sweep gives positive safe measure (values below); N=2 is [1..13], tight with witness 1/14. Thus this entire family is closed. Whenever N is a positive multiple of182, V_N is primitive divisor-complete: 1 gives primitive, twelve consecutive positions hit every modulus <=12, N carries13 and14. This gives infinitely many covering boards on the arc-count obstruction.

## 2. Exact limiting area and endpoint density

Set h=1/14, K={0,...,11}. Let J be K or a one-element deletion. Let u=N t mod1. The indicator of the high-speed constraints is exactly F_J(u,t)=product_{k in J} 1[||u+k t||>=h]. Keeping speed1 restricts t∈[h,1−h]; otherwise integrate over [0,1]. For each u, F_J(u,t) as a function of t is a product of interval indicators with total variation <=2 sum_{k in J} k plus 2 if keeping speed1. Writing t=(j+u)/N and sampling j=0,...,N−1, its Riemann sum differs from the true t-integral by at most the variation/N. Thus the safe measure has limit
A_J = integral_{I} |{u: ||u+k t||>=h for all k in J}| dt
with error O(1/N), uniform given J. This is the affine-window principle from [S285](https://github.com/eliottcassidy2000/each-problem/commit/832ef1971ac1656b51b67357ce087078cc4b598f), here for the unconditioned area.

The limiting maximal component count r_N/N is also exactly computable. Consider a +h crossing for speed N+k: t=(j+h)/(N+k), j=0,...,N+k−1. At such candidate endpoint, every other speed N+l has phase h+(l−k)t mod1. Let B_k(J) be the measure of t in I where all those phases clear. This is a *fixed* finite union of rational intervals. By counting the equally spaced t-grid in every interval, the number of genuine +h endpoints is (N+k) B_k(J)+O_J(1). Simultaneous endpoints of distinct high speeds lie where (l−k)t is integer or ±2h mod1, a bounded finite set independent of N, hence affect only O_J(1) counts. The speed1 endpoints contribute O(1). Reflection t->1−t gives equal minus counts. Each maximal good component has two endpoints, good sets have nonzero complement, so
r_N/N -> C_J=sum_{k in J} B_k(J).
All these integrals are rational and can be computed without a growing N-grid. For A_J split I at ((j+s)/(l−k)) with s∈{0,±1/7} for every distinct l,k in J, retaining those inside I. On each subinterval the covered u-length is affine in t; evaluate it at the midpoint by union of circular bad arcs centered at −k t, each length1/7. Multiply by its t-width and sum. For B_k, split at the analogous phase intersections s∈{0,−1/7}, test all constraints at the midpoint, and sum surviving widths. This is exact polygon slicing, not a sampled asymptotic conjecture.

## 3. Infinite failure of the strengthened arc-count condition

For the full family including speed1 the limit A_K=1039/13860 ≈.07496392496. For high-speed peel v=N+j, J=K−{j}, I=[h,1−h], the exact rational limits are:

| j (and 11-j) | A_J | C_J | limit r_N/(v |G|) |
|---|---:|---:|---:|
|0,11|191/2205|857/630|5999/382|
|1,10|62651/679140|14263/9702|998410/62651|
|2,9|10441/113190|8227/5390|172767/10441|
|3,8|16202/169785|7753/4851|271355/16202|
|4,7|16832/169785|39689/24255|277823/16832|
|5,6|5197/48510|5486/3465|76804/5197|

Each ratio exceeds 14, well above 7 (the improved direct count cutoff [S288](https://github.com/eliottcassidy2000/each-problem/commit/e17b0f32eb126c92465c42cba3f708fdacfbcbcb)), and hence also above 3sqrt(2). For peel v=1, I=[0,1], A_K=3427/24255 and C_K=886/693>0; its ratio diverges linearly. Since all thirteen limiting ratios strictly exceed 7, every sufficiently large N fails at *every* peel, and so do infinitely many primitive covering V_N (multiples182). Yet their full strict safe mass tends to the positive 1039/13860, and the explicit t_N works. This separates the simple arc-count certificate from actual difficulty. It does not refute the more precise per-component or histogram certificates.

Exact growing-size endpoint sweeps: N=90 full safe mass .07488253164, min ratio across peels 15.1394; N=182 full .07535948031, min ratio14.6453; N=1820 full .07499590184, min ratio14.7790. Exact small N controls (3,4,...,15 in order): 11/364, 1969/38220, 10921/152880, 82969/1299480, 161641/1949220, 1818959/29628144, 23267/325584, 21941/316540, 827/10241, 317577/4710860, 481171/6056820, 3166411/41783280, 41147641/580179600. Reproduce by the integer endpoint sweep in S287, denominator lcm(14v).

## 4. Three fresh archive connections and peer

* [Named phase, margin and grid recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/interval-phase-named-margin-and-grid-recovery-20261224.md): the literal phase and endpoint owner determine first escape, not coarse range. Here the joint (u,t) carrier supplies both safe mass and component count.
* [13: conductor and tetrahedral splitting genus](https://github.com/eliottcassidy2000/numerology/blob/main/13/20261212-phase-conductor-and-tetrahedral-splitting-genus.md): conductor13 and genus13 are independent echoes of the 13 positive speeds; the proof works by a half-turn, not an asserted relationship to those structures.
* [Output fiber versus isolated fold](https://github.com/eliottcassidy2000/translations/blob/main/gilbreath-output-fiber-vs-isolated-fold-phase.md): the two constrained minima differ because their physical fibers differ. In the present family full safe area and leave-out boundary density need separate integrals.
* Peer [height-weighted odd-modulus law](https://github.com/eliottcassidy2000/each-problem/commit/b4682515d195b4ebb65c0fb5eb159ce0c40126d3) keeps a common selector rather than multiplying independent marginals. Here the common phase t couples all cluster offsets. Both show why a coarse positive floor does not determine a named event, but here the exact quarter-shift supplies the missing witness.

Status: all V_N proved lonely, infinite failure of the arc-count proxy at every peel with exact limiting densities. This gives a concrete family not served by an isolation hypothesis, not a proof for arbitrary covering bodies.
