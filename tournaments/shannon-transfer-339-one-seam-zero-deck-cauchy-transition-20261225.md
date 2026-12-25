# Transfer 339 — a single spectator changes the limiting zero deck

Source: [opus S11](https://github.com/eliottcassidy2000/math/commit/b14bb211a7696fb529c6e023beeee8f94b8ce539), which recorded real-root tests and the early Paley ratios. The universal real-root extrapolation is false even for triangle-only packs (see [one-seam polynomial](https://github.com/eliottcassidy2000/each-problem/commit/2045e607635b7eaf9fbaac7237766e9abbb51254)); Paley's limiting ratio e and the distinct carousel extremal ratio are addressed in the [apex normalization](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6). Neither the March finite samples nor that ratio settles Chan–Pak exact attainment.

## Theorem (empirical root measures)

Take m ordered cyclic triples, optionally insert s>=0 singleton blocks in between the first and last triple, reverse one named arc from first to last. Let P_m,s(z) count packs of directed odd cycles by their number. For each fixed s, its m roots counted with multiplicity have a limiting empirical distribution on C.
* s=0: the vertical line Re z=-4, with imaginary coordinate Cauchy(0,6), density 6/[pi(36+y^2)].
* s>=1: the vertical line Re z=-11/2, with imaginary coordinate Cauchy(0,9/2), density (9/2)/[pi((9/2)^2+y^2)].

A single physical spectator changes the entire bulk root distribution, despite leaving the degree m unchanged. This strengthens the [real-axis census](https://github.com/eliottcassidy2000/math/blob/8220b8771007c298a1da414377d0a6e65fd1192f/research/ramanujan-odd-cycle-packing-exact-global-maximum-nonreal-root-pairs-one-seam.md), not a Hamilton extremal claim.

Proof. Put p=1+z. Old packs contribute p^m. Every new cycle uses the reversed edge; precisely one may be selected. An endpoint triple has path-size inventory t+t^2+t^3; an included middle triple has three of each size. For each singleton, skip or include, inventory 1+t, killing the minus evaluation as soon as s>=1. Odd extraction gives exactly
P=p^m+z[9*2^s*(p+9)^(m-2)-1[s=0]*(p-3)^(m-2)]/2.

When s=0 use w=(z-2)/(z+10), z=(2+10w)/(1-w). After multiplying by (1-w)^m/12^(m-2), the polynomial becomes
G_m(w)=144*((1+3w)/4)^m+(1+5w)(1-w)(9-w^(m-2)).
Leading coefficient 5+144*(3/4)^m and constant 9+144/4^m are bounded below; its circle sup norm is uniformly bounded. When s>=1 use w=(z+1)/(z+10), z=(10w-1)/(1-w). Multiply by (1-w)^m/9^(m-2):
G_m(w)=81*w^m+(9*2^s/2)*(10w-1)*(1-w).
Again constant and leading terms are bounded away from zero, circle norm bounded for fixed s. In both cases G(1) is nonzero (144 or 81), and full degree shows no missed root z=-10.

Elementary circle lemma: for degree m polynomials with leading and constant bounded away from zero and bounded sup norm on |w|=1, the empirical roots converge to uniform unit-circle measure. Jensen on G and its reciprocal gives O_epsilon(1) roots off 1-epsilon<=|w|<=1+epsilon. Cauchy's inequality bounds every coefficient, hence all roots uniformly in modulus by the Cauchy root bound. Newton power sums give sum w_j^q=O_q(1) for each fixed q because normalized top coefficients are bounded. Removing the O_epsilon(1) outliers and then taking epsilon to zero shows all nonzero Fourier moments of the angular empirical measure vanish. Trigonometric approximation proves equidistribution. The inverse Möbius maps are continuous off w=1, which has measure zero; weak convergence follows by cutting out shrinking arcs around that point. For w=e^(i theta), z=-4+6i cot(theta/2) in the first chart and -11/2+(9/2)i cot(theta/2) in the second. The cotangent of a uniform half-angle has standard Cauchy distribution. QED.

## Small negative zero (a distinct scale)

Uniformly for bounded complex u, take z=u/10^(m-2). Then p^m->1, (10+z)^(m-2)/10^(m-2)->1, and (z-2)^(m-2)/10^(m-2)->0. Thus P converges locally uniformly to 1+(9*2^s/2)u. By Rouche on any small circle around its simple real zero, there is exactly one zero there, necessarily real. The root nearest the origin is asymptotic to -2/[9*2^s*10^(m-2)]: uniform convergence on a circle containing only that limit root excludes closer roots. The bulk Cauchy law does not see this single exponentially small zero. This is a deterministic finite polynomial counterpart to the [peer's mixed-limit zero estimator](https://github.com/eliottcassidy2000/each-problem/commit/242b109f802b2cec1f067d98e8f3e9e983996a35), not its stochastic limit.

Archive lenses: [S164 staircase hook/RSK](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd) separates strip coordinates from bulk; [S20 terminal anti-involution fold](https://github.com/eliottcassidy2000/math/commit/11329b44e84dd72ab75de637badbc0fa9fa3a02e) warns that a single additional bit can change the entire quotient; [S404b arctanh/Riesz fingerprint](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2794-from-klein-2026-07-23-klein-s404b-paper-hunt-close.md) motivates the independent Cayley chart rather than matching scalar constants. Here the singleton kills exactly the parity-minus term, changing the Möbius chart. No proof of general real-rootedness, exact Hamilton attainment, Collatz or an unrestricted open problem.