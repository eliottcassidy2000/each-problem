# Mixed negative-spectrum return: symmetric freshness and clustered fine frequencies

Follow-up to [two-shift freshness](https://github.com/eliottcassidy2000/each-problem/commit/84ec0cb54332474c66f8bf159bbca117c5084c01) and the [coarse-frequency obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f3f416ae8fc70c36c41437d666ec67e02ce57e67). The latter shows that slow Fourier modes recover a positive continuum mean even though the actual blocker correlation vanishes at shift zero. We can keep the necessary fine cancellation without retaining the entire absolute coefficient bank: use symmetric shifts, retain only negative real coefficients, and group nearby fine frequencies using the finite spatial support of the inside set.

## 1. Symmetric shifts eliminate half the problem exactly

Let A be AP-free in [0,N), B=A outside I, and C a nonempty subset of A in a shielded J⊂I, with a two-sided buffer H so that C±t⊂J for |t|<=H. Embed in Z/P, P odd and P>3N. Let delta=|C|/P, beta=|B|/P. As in the previous proof, define F(x) as half the ordered midpoint completions plus the endpoint completions from B. On J it is exactly the exterior blocker edge count. Its normalized Fourier coefficient at k is
G(k)=bhat(k/2)^2/2+bhat(2k)bhat(-k).
Write a_k=chat(-k)G(k), T(t)=sum_(x in C) F(x+t)=P² sum_k a_k exp(2pi i kt/P). Since A is AP-free and B is exterior, T(0)=0. Let nu_k=max(0,-Re a_k).

Then **T(t)+T(-t) <= 2P² sum_k nu_k (1-cos(2pi kt/P)).**
Indeed the two shifted correlations sum to 2P² sum Re a_k cos(...); subtract the identically zero zero-shift sum. Every term with Re a_k>=0 is nonpositive and can be discarded. The imaginary part cancels exactly. Both T values are nonnegative literal blocker sums.

Freshness is now symmetric: for each c in C, at least one of c-t,c+t is outside A. Otherwise those two and c form an AP. If T(t)+T(-t)<=Gamma |C|, the two shifted lists have at least |C| fresh entries in total; at most |C|/2 of these can have more than 2Gamma blockers. One direction therefore contains at least |C|/4 distinct genuinely fresh sites with tau_x<=e_x<=2Gamma. They form an AP-free subset of a literal translate of C.

The negative-real bank rather than an absolute bank suffices; positive real slow modes require no phase control, and for controlled modes the price is quadratic in the phase error rather than linear. The coarse obstruction precisely implies a nonnegligible negative-real fine mass, so this does not try to discard the necessary cancellation.

A general weighted return criterion: for any finite frequency bank K and phase radii r_k in (0,1/2], set V=sum outside K nu_k. If H>=product_(k in K) ceil(1/r_k), ordinary torus pigeonholing gives 0<t<=H with ||kt/P||<=r_k simultaneously. The sum of the two literal blocker correlations is then at most
4P² V + 4pi² P² sum_(k in K) nu_k r_k².
This allows nonuniform radii; under a fixed quadratic budget the active radii are proportional to nu_k^(-1/2), clipped by the chosen ceiling. It is not necessary to return every slow and fine mode to the same tolerance.

## 2. A mixed bank chosen directly from the inside-set Fourier support

For lambda in (0,1), retain negative modes with |chat(k)|>=lambda delta. Parseval and Cauchy give
sum_(unretained) nu_k <= (3/2)lambda delta beta,
sum_all nu_k <= (3/2)delta beta.
Indeed each unretained nonzero weight has |chat|<lambda delta, and the two b-factor products have total absolute sum <=3beta/2. The selection cannot discard a positive fraction of the necessary negative cancellation if lambda is much smaller than beta.

Now suppose C lies in an interval of diameter <=L. Its Fourier amplitude obeys
||chat(k+ell)|-|chat(k)|| <= 2pi delta L |ell|/P
for circular distance |ell| (rephase at the left endpoint of C first). Set w=floor(lambda P/(4pi L)). Around each retained frequency, every frequency at circular distance <=w has amplitude at least lambda delta/2. Greedily select a maximal set of retained anchors with mutual circular distance >2w. Their radius-w neighborhoods are disjoint, and every retained mode is within 2w of one anchor. Parseval then gives the exact bound on anchor count r:
**r <= 4/[delta lambda²(2w+1)] <= 16pi L/(|C| lambda³).**
The first bound is meaningful even for w=0. The second uses 2floor(x)+1>=x for x>=0. This is a mixed fine bank of actual frequencies, not a low-frequency cutoff. It packages coherent sidebands into one high-frequency anchor.

If t<=H<=L and every anchor has circular phase norm <=eta0, every retained mode has phase norm at most eta0+2wH/P<=eta0+lambda/(2pi). Only the r anchors need simultaneously return, while the nearby offsets cost a known physical aperture. More generally, a cluster with mass V_j and centered second frequency moment M_j=sum nu_k (k-anchor_j)^2 has weighted phase norm squared at most (sqrt(V_j) r_j + (H/P)sqrt(M_j))², by the triangle inequality in weighted l²; this replaces the worst-radius estimate when the actual sideband mass is concentrated.

## 3. A precise sufficient condition for a fresh low-cover fraction

For target eta in (0,1], a desired relative cover budget eta beta²P, take lambda=eta beta/48 and eta0=sqrt(eta beta)/(8pi). If the measured anchor count r satisfies
H >= ceil(8pi/sqrt(eta beta))^r,
then some t within the shield has both-shift sum per occupied source <=eta beta²P/2. To see it, bound retained weights quadratically and the discarded negative mass by the preceding estimates:
(T(t)+T(-t))/|C| <= 6P beta [pi²(eta0+lambda/(2pi))²+lambda].
Since eta beta<=1, the bracket is at most ((13/96)²+1/48) eta beta <(1/12) eta beta. The symmetric freshness result therefore yields at least |C|/4 genuinely NEW AP-free candidate sites in J having tau<=eta beta²P. This is a conditional fresh lower-tail bound on the actual occupied source, needing no independent overlap assumption.

For actual mesoscopic near-extremizer bins with |C| comparable to dL and beta comparable to d, the anchor bound is O(eta^-3 d^-4), independent of the ratio P/L. This improves requiring a return of every significant spectral coordinate when there are many nearby fine frequencies. It does not prove that such an anchor bank fits in the available H: the conservative product condition can still be too large, and the actual measured number/mass of clusters is the missing input. Nor does an individually cheap AP-free candidate pool automatically yield a cheap *shared* outside vertex cover. The two conditions are recorded separately.

## Checks and archive links

On small AP-free subsets of [0,9), using central occupied singleton sources with shield exterior, exact literal two-shift blocker counts agreed with the negative-weight upper bound in 244 tests; 732 clustered-cover/Parseval bound tests at three amplitude thresholds passed (complex arithmetic tolerance only in the replay; proof is exact). The derivation is deterministic.

Three archive lenses: [dyadic boundary layer](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) motivates grouping fine residues instead of ignoring their mass; [conditional phase register](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) distinguishes mixed signed mass from the full scalar norm; [fixed-shore endpoint correction](https://github.com/eliottcassidy2000/math/commit/697801c57ed38046afe69c076dbdc6ea0794a311) emphasizes which endpoint is moved. This is not a proof of either signed mean in Erdős #142.
