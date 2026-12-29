# Transfer S116f3: Hamilton cooling is monotone but has arbitrarily many curvature reversals

The pinned manifest entry [S116f3](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953) is only a session-start marker. It names [S116f2](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016) as its exact starting commit; this session therefore develops a genuinely new mathematical continuation of that source rather than pretending the marker contains a theorem.

Define p(t)=(1+tanh t)/2. On distinct integer scores x_1<...<x_n, independently orient the tournament arc i→j with probability p(β(x_i−x_j)). Let F_x(β) be its expected Hamilton-path count, or that expectation divided by the fair value n!/2^(n−1); curvature signs are the same. The earlier [S116d3 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1268d80e97f3b891de3b7591c3d3e23cb3fff087) proves strict monotonic decrease for n≥3 via positive odd-cycle activities. That theorem used logistic β rather than 2β, which only rescales the inverse-temperature axis.

**Theorem.** For each n≥3 there are scores x such that the cooling curve F_x has at least 2n−5 distinct positive curvature sign changes. This holds for the actual expected Hamilton count (not just forward Bernoulli KL). There is no implication that ordinary deterministic tournament height follows a continuous trajectory.

## Exact apex scaling

Start with m old vertices and fixed scores, append a vertex with score M→+∞. In the rescaled window β=s/M, all internal arc probabilities tend to 1/2 and the new apex beats each old vertex with probability p(s). All first and second derivatives with respect to s converge uniformly on compact s-intervals, as the finitely many arc sigmoids have arguments that are linear in s with coefficients converging.

Count the expected paths in this limit by inserting the apex in each of the m+1 possible slots of an ordered old permutation. The first and last slot weights sum to 1 times the probability of the old fair path. At every internal slot remove one fair arc and insert two arcs involving the apex, so the multiplicative weight is 2p(s)(1−p(s)). Hence the limit ordinary expected count is
```
G_m(s) = [m!/2^(m−1)] [1+2(m−1)p(s)(1−p(s))]
       = [m!/2^(m−1)] [1+(m−1)/2 sech²(s)].
```
Its second derivative is
```
G_m''(s) = [m!/2^(m−1)](m−1) sech²(s)(3tanh²(s)−1).
```
It has exactly one positive zero, s=atanh(1/√3). This is the genuine microscopic Hamilton-curvature cutoff for the one-apex limit, different from the fair KL cutoff 0.771702... in [S116f2's new transfer](https://github.com/eliottcassidy2000/each-problem/commit/c3380701a36959a6f3f61de8849abb2bbb0cb84b).

## Scale-separation induction

For n=3 take old scores 0,1 and a sufficiently large integer M. At β=0 and β=s/M for any fixed s>atanh(1/√3), the second derivative signs are negative and positive by the C² convergence above and the chain factor M². Thus there is one sign change.

Now suppose a score vector with m≥3 vertices has strict alternating sampled curvature signs, beginning negative and ending positive, certifying at least 2m−5 changes. At each fixed β>0 appending M→∞ gives a deterministic source in the limit. Every path containing that source must begin there, and the old path count is recovered. The new edge probabilities tend exponentially to 1 or 0, as do their first and second β derivatives after the polynomial factors M, M². Since the expectation is a finite polynomial in these edge probabilities, both derivatives converge to the old ones at each positive sample. Choose a positive first sample small enough that its old curvature is still negative; this is possible by the initial strict negative sign. For all sufficiently large integer M every old sign survives. Meanwhile β=0 and s/M give a new negative-positive pair before that first old sample. Continuity yields two additional positive sign-changing zeros; induction gives 2n−5. The ordinary curve is still strictly decreasing by the positive odd-cycle formula. This separates monotone information/height from monotone curvature.

A numerical check (not required by the proof) takes scores 0,1,16,256,...,16^(n−2) through n=7, giving alternating second derivative signs at β=0 then s/M with s=1.6 and the early recovery samples 6/M before each subsequent scale. For n=4 the four signs at β=0,0.00625,0.0234375,0.1 have actual derivative values −188643, approximately +45613.2748,−122.7552,+59.7116. Computed directly by differentiating the subset path DP, not by finite differences.

Three pinned archive lenses: [S116d3 logit calibration](https://github.com/eliottcassidy2000/math/commit/41dd912bbc5ca89bd1e380ce7f2886c8f090002a) gives the common arc parameter; [S97b centered score](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d) distinguishes the exact quadratic near zero; [odd-cycle Euler read](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484ad7342020dc2d61) motivates retaining the actual positive cycle packs. The [joint binary blindness theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/68a2bcf21003d52c53dea27b980121b7a1a6f088) is a different observation channel: integer score scales can have curvature not visible in either binary register. No general Hardy or Chan–Pak proof follows.
