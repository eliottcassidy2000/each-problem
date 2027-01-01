# Transfer 2258: sharp dilation-coverage tail, independent of primitive spread

Source [mac-mini June18 S2e, session-log line 54543](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54543-L54544). The source correctly states scaling invariance of the pure circular gap measure but gives only an eventual Weyl limit for the joint alignment. We give a finite, exact, uniform rate for the entire scaling subproblem, independent of the primitive-offset spread. The other subproblem of arbitrary primitive shapes is not resolved.

Set G_P={x:||p x||≥1/14 for all p∈P}, P⊆[13]. Let A=Good_E={x:circular maxgap of E x>θ}, θ=2/7. Under dilation D_g(x)=gx mod 1, Good_(gE)=D_g^−1(A). Define N_(P,g)(u)=#{0≤j<g:(u+j)/g∈G_P}. The change of variables in each of the g equal cells gives
ρ(P,gE)=g^−1 ∫_A N_(P,g)(u)du.
In particular if the image D_g(G_P) covers the whole circle up to null sets then ρ≥μ(E)/g. No independence or shape discrepancy bound is involved. This is sharp as an assertion for all measurable A of positive measure when the minimum fiber count is one, and a missing interval in the projection permits a measurable A with zero intersection. It is not necessary for a specific actual phase good set.

## Exact all-size scale thresholds

Let s=|P|≤10. Denote by ℓ_s the minimum over all such P of the length of its longest circular safe interval. Let C_s=ceil(1/ℓ_s). Every g≥C_s projects a longest interval over the full circle, so there is a bounded exact search for the last failed projection. Let B_s be one plus the largest g for which some P of size s fails full image coverage (if no such g, B_s=1). Let Z_s be the corresponding eventual threshold for the image to contain a neighborhood of zero. We compute:

| s | ℓ_s | C_s | B_s (sharp full image tail) | failed (P,g) images below per-P coarse cutoff | Z_s (zero-neighborhood tail) | example P failing at B_s−1 |
|---|---|---|---|---|---|---|
|0|1/1|1|1|0|1|∅|
|1|6/91|16|14|37|14|13|
|2|11/168|16|14|359|14|1,13|
|3|3/56|19|14|1693|14|1,2,13|
|4|15/364|25|14|5077|14|1,2,3,13|
|5|8/273|35|19|10641|19|1,5,6,7,9|
|6|23/1092|48|31|16338|31|1,6,7,10,11,13|
|7|16/1001|63|37|19095|31|1,3,4,5,7,8,11|
|8|1/70|70|41|17035|37|1,4,5,6,7,9,11,13|
|9|11/1008|92|61|11723|61|1,2,5,6,7,8,9,11,13|
|10|9/1232|137|87|6281|87|1,2,3,5,6,7,8,9,11,13|

In particular k=5 means s=8, so **g≥41** guarantees full projected coverage for all P, irrespective of primitive E. k=6 means s=7, so **g≥37** suffices. These sharp eventual projection cutoffs replace the vague assertion that a scale break will occur at small g. For s=8 the g=40 witness P={1,4,5,6,7,9,11,13} misses precisely the interval (43/91,48/91); for s=7 the g=36 witness P={1,3,4,5,7,8,11} misses (38/77,39/77). The exact intervals characterize failure of full coverage, not failure of an actual Good_E.

For g≥2C_s, a longest interval yields N≥floor(gℓ_s) almost everywhere, hence N/g≥ℓ_s−1/g≥ℓ_s/2≥1/(2C_s). For B_s≤g<2C_s full coverage yields N/g≥1/g≥1/(2C_s). Thus
ρ(P,gE)≥ μ(E)/(2C_s) for all g≥B_s.
By [transfer 2255](https://github.com/eliottcassidy2000/each-problem/commit/70d9d7987056189c76ad66c85dc97d4c8e204a40), μ(E)≥(5/14)^(k−1) for every actual integer shape (using the positive Fourier tent). Consequently the scaling tail has a uniform positive joint bound for all k5 and k6 (and other admissible sizes) with no hypothesis about primitive spread: for k=5 and g≥41 the bound is (5/14)^4/140; for k=6 and g≥37 it is (5/14)^5/126. This does not eliminate the finitely many small scaling factors times arbitrary primitive shapes.

### Uniform natural local extension (two distinct scales)

For s=7 and 31≤g≤36, every image contains the centered arc of radius 38/77. For s=8 and 37≤g≤40, every image contains the centered arc of radius 43/91. In each case the radius minimum is achieved by the failing image at the last g quoted above. Both exceed δ=5/14. On the circle let f be the triangular tent f(u)=max(0,1−||u||/δ). Its Fourier coefficients are nonnegative (normalized autocorrelation of an interval of length δ), its mean δ. For E containing 0, the function f(u) Π_{e∈E\{0}} f(eu) is supported inside [-δ,δ] and Good_E up to endpoints, because all phase points fall within an arc of width 2δ=5/7 leaving gap >2/7 wherever the product is positive. Its integral is ≥δ^k by the nonnegative Fourier constant term. The image density N/g≥1/g there, so ρ≥δ^k/g. Thus the uniform scaling tail actually starts at g≥31 for k=6 and g≥37 for k=5, even before full coverage is forced. For the intervening finite g ranges use this new bound, beyond B_s use the full-coverage lower bound. No assertion of optimality for actual joint phase positivity at these cutoffs.

## Exact replay and rate

Take L=14·lcm(1,...,13)=5,045,040. All G_P boundaries are integer multiples of 1/L. The union of their boundaries forms 177 open cells; using midpoint integer residue tests as in [2257 corrected denominator](https://github.com/eliottcassidy2000/each-problem/commit/1aefe25647b7205613267d7533feba9842d47b58), retain cells satisfying P, merge adjacent intervals up to null endpoints, and find longest circle arc. For each P inspect g from 1 to ceil(L/max arc numerator)−1. Project each retained interval [a,b] by taking l=ag mod L, length g(b−a), either whole circle if length≥L or split at L if wrapped. Sort union and test for missing positive-length intervals; the connected component from zero supplies the centered radius by G_P reflection. For checking zero neighborhood directly an interval contains some j/g iff ceil(ag/L)≤floor(bg/L); reflection guarantees positive intervals on both sides of zero. All calculations are integral, and inspection counts s0..10 are 0,99,815,3551,10365,22017,34935,41687,37780,26141,13693. Independent exact implementation reproduced the full projection rows, minima and failure counts, the neighborhood failure counts, and both centered-radius minima.

There is also a simple uniform discrepancy for *any* measurable A. Write F(t)=∫_0^t(1_A−μ(A)) on t∈[0,1], extended periodically. Its oscillation ≤μ(A)(1−μ(A)): the difference across any arc of length h is at most min(μ(A),h)−μ(A)h ≤μ(A)(1−μ(A)), and reflect for the negative difference. Integrating 1_A(gx) over each safe interval yields the main term μ(A) times its length plus [F(gb)−F(ga)]/g. If G_P has J circular intervals,
|ρ(P,gE)−μ(E) meas(G_P)| ≤ J μ(E)(1−μ(E))/g.
No dependence on |E|, maximum offset, or gap-component count is present. This explicitly supplies the missing scaling rate in the archive. It is not a rate for large primitive spread with g=1. The full image result is independent and sharp for the indicated stronger projection requirement.

## Scope and links

Connects the [one stranger residue law](https://github.com/eliottcassidy2000/each-problem/commit/a6309df6d62dddc0eedaa51f4d8a536697150047), [incorrect iid ceiling and exact splitting](https://github.com/eliottcassidy2000/each-problem/commit/0835fd565c519c31eb4bdd92fb859fbebc77c7aa), and [four-window span](https://github.com/eliottcassidy2000/each-problem/commit/c8f3aa81f074652498402df070fd4fed706f603f). All claims concern the joint strong density on scaled offset families. No finite-Vmax physical transfer is asserted here and no global LRC conclusion follows. The primitive offset scaling factor is an actual marked integer; the projection criterion must not be replaced by the scalar measure alone.
