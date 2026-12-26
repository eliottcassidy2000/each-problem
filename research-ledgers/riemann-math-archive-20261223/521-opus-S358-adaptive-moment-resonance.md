# Transfer 521 — the five-slot ledger needs adaptive roots, not fixed Bonferroni depth

Source [opus S358 / THM-1026](https://github.com/eliottcassidy2000/math/commit/cb3466455de36f74532a02678b8da389253670aa); transfer 520 [coupled tree-deficit](https://github.com/eliottcassidy2000/each-problem/commit/82dfde8576f5a8b441fba04192528a84efa066f1). The archived arithmetic at independence is correct; the claim that the fifth truncation is the necessary proof route is not. Here is an infinite family of centered comparable thirteen-runner packets with asymptotically equidistributed S2 but negative B5, B7 and even B9. Nevertheless the optimal moment-only certificate first becomes positive at **degree four**, not five or eleven. This does not prove general LRC(14).

## 1. Exact slow-fast torus histogram
Take V_N={N,N+1,...,N+12}; the bad indicators have duty f=1/7, so C_N(t)=sum_{i=0}^{12} 1[|| (N+i)t ||<1/14]. The two-dimensional limiting count is C(u,t)=sum_i 1[||u+i t||<1/14] under independent uniform u,t. For two distinct i,j the map (u,t)->(u+it,u+jt) is a surjective torus homomorphism (integer determinant j-i !=0), sending Haar to Haar; all pair masses exactly 1/49. Higher correlations survive. Divide t at the collision phases (j-i)t in Z or Z +/- 1/7. There are 170 open slabs for offsets 0,...,12. On each slab all circular gaps between endpoints -it +/-1/14 vary linearly, and the count carried by each gap is constant. The midpoint rule is exact, even if a gap crosses the chosen circular origin: evaluating its two pieces still gives their total length. The exact masses H_c, c=0,...,13, are:
(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12) B5 -550211/339570 -1.6203168713372795 safe 8599/67914 0.12661601437111641 moments [Fraction(13, 7), Fraction(78, 49), Fraction(236636, 169785), Fraction(705, 343), Fraction(1024369, 339570)] max 1/588
histogram [Fraction(8599, 67914), Fraction(1541, 7546), Fraction(159889, 339570), Fraction(195743, 1358280), Fraction(20987, 679140), Fraction(59, 5880), Fraction(9, 1715), Fraction(9, 2744), Fraction(13, 12348), Fraction(13, 17640), Fraction(13, 24255), Fraction(13, 32340), Fraction(1, 3234), Fraction(1, 588)]
B 1 -6/7
B 3 -111896/169785
B 5 -550211/339570
B 7 -948653/679140
B 9 -923/3430
B 11 3596/33957
B 13 8599/67914

The full limit S1=13/7, S2=78/49, S3=236636/169785, S4=705/343, S5=1024369/339570. B_r=E sum_{j<=r}(-1)^j binom(C,j) equals H_0 - E[binom(C-1,r)1(C>r)] for odd r. B5=-550211/339570 (~-1.62032) although actual limiting safe mass=8599/67914 (~.126616). All odd B1,3,5,7,9 are negative; B11 and B13 positive. Thus even arbitrarily accurate pair equidistribution does not guarantee the archive's B5 route. Pair independence in the limit is not the exact all-phase pair independence of a finite same-duty tuple.

## 2. Exact finite-speed error O(N^-2), not just weak convergence
Let P be any real function on {0,...,13}. For a fixed open t-slab, let J_e be the jump of g(u,t)=P(C(u,t)) at endpoint e(t)=-i t +/-1/14 (taken modulo 1), with constant J_e on the slab. The identity
g(u,t)-mean_u g = -sum_e J_e psi(u-e(t)), psi(x)={x}-1/2,
holds off endpoints: both sides have identical jumps, slopes zero (sum J_e=0) and mean zero. Along u=Nt each sawtooth integrates to a boundary difference of F((N+i)t +/-1/14)/(N+i) where F(x)=({x}²-{x}+1/6)/2, continuous and periodic, F'=psi a.e.

At every t-slab boundary, group endpoints by the actual common point on the circle. Their total jump from either adjoining slab is identical, because it is P(count after)-P(count before) at this group; groups with no collision have unchanged jumps. At t=0,1 periodicity supplies the same grouped equality. Thus all boundary terms with a COMMON denominator N cancel exactly. Subtract 1/N from each 1/(N+i), leaving absolute denominators <=i/N². Since the range of F is 1/8, and there are two endpoints per i, and |J_e|<=D= max_{c<13}|P(c+1)-P(c)|, we obtain
|E P(C_N)-E P(C)| <= K D sum_i i/(4 N²) = 3315 D/N², K=170.
This is a literal marked cancellation, not a uniform-in-t decorrelation assumption. It extends verbatim to any finite distinct nonnegative integer offset set and any common duty in (0,1), with its finite endpoint-collision slab count K. With distinct integer offsets the same proof handles boundary t=0 periodicity; at an exact crossing the values on the two sides of the grouped endpoint are sufficient. For finite N all endpoints themselves are measure-zero. Exact finite replay uses integer endpoints scaled by 2q*lcm speeds, and verifies 360 comparisons of moment/indicator polynomials against this bound.

## 3. The optimal degree-four and degree-five certificates
Given the first d binomial moments, the best possible lower bound for zero mass is a finite moment LP. We need no numerical optimizer to certify the following: for a node set J={a_0,...,a_d}, each Lagrange basis L_a has degree d. Let w_a=E L_a(C). If all w_a>=0, interpolation makes the probability law supported on J agree on all d moments. If 0∈J and L_0(c)<=1[c=0] at all integer c in [0,13], w_0 is both a lower certificate and the exactly attained optimum among arbitrary count laws with those moments. If 0 not in J, positivity supplies a zero-mass fake law (obstruction to any moment-only proof at that degree).

At the torus limit:
- d=3, J={1,3,5,9}, w=(1113559/1811040,247031/679140,9379/905520,59921/5433120), all positive. Third-order moments cannot certify positive safe mass.
- d=4, J={0,1,3,4,13}. L_0(c)=(1-c)(3-c)(4-c)(13-c)/156 <=1[c=0]. The exact optimum is 3287/147147 (~0.02234). The other positive weights are 299071/509355, 89708/282975, 9823/138915,39386/14189175.
- d=5, J={0,1,2,3,11,12}, L_0(c)=(1-c)(2-c)(3-c)(11-c)(12-c)/792. The exact optimum is 754069/11205810 (~0.06729), although the usual B5 is negative.

Every inequality is exactly checked on the finite 14-point count domain. Positive weights persist for finite N once N² exceeds 3315*D(L_a)/w_a; likewise each sign of B_r persists using D(B_r). Largest integer threshold among these tests is 2111 (fifth degree final support weight); for degree 3/4 and B9 alone it is 1426. Therefore **for every N>=2111** the optimal moment-only certificate first becomes positive at degree 4, with the same exact optimal support patterns at degrees 4 and 5. The lower bounds for actual N are the literal E L_0(C_N), not the limiting constants; for example E L_0(C_N)>=3287/147147-16830/N². The abstract moment extremizer need not be realizable by integer speeds. No inference of a covering family from it.

## 4. Three unrelated archived lenses and peer link
- [6174's prime-power staircase](https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902). Exact numeral echo: H_8=13/12348=13/(2*6174), 6174=2*3²*7³ because 12348 is a rational phase denominator. No relationship to the Kaprekar dynamical fixed point is deduced; the denominator does come from the endpoint arrangement.
- [Wiggly weight detailed balance](https://github.com/eliottcassidy2000/math/commit/94ddbc479bf08c8d0abb840e6f3c74af3d598a73): total flows at orbit boundaries cancel before one reads the stationary fiber. Here endpoint total jumps cancel before one reads the finite-speed error. Same bookkeeping concept, not the same Markov chain.
- [Frame-stratified diagonal interference](https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57): pair reads alone miss a coherent near-AP resonance. In this model the coherent higher moments are exactly computable; the archive's separate empirical interference sign is not assumed.
- [Peer partial-owner cap with weighted lifts](https://github.com/eliottcassidy2000/each-problem/commit/7242b729b10c4e25180436ea5f2107cb00ba25a5): count and mass minima can require different certificates. Here fixed B11 clears yet adaptive degree 4 suffices because moment support and the primal-dual weight are joint. [Marked row-deck completion](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-row-deck-completion/archive-notes.md) motivates keeping the ambiguity card before gluing. [Numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) has separate thirteen-object occurrences; no proof uses the shared number. Translation to the moment LP is exact for arbitrary count laws, only a lower relaxation for physical combs, following [translations](https://github.com/eliottcassidy2000/translations).

Next test: vary the thirteen offsets (missing one, or two AP blocks) and find the boundary where even adaptive degree five cannot certify positive mass. Compare physical cap restrictions on moment extremizers. Six-anchor bank unchanged at 13,926 necessary pairs, no new root removal.
