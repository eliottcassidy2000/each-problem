# April 4 S5: exact planted-spine bridge, corrected n=8 range, statistical detection threshold

Historical [Opus S5](https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e) gives the exact total Hamilton count over all fixed-spine tilings by enumerating permutations and reports 319 distinct counts, range [3,661] at eight following sampling. The [signed factorial variance transform](https://github.com/eliottcassidy2000/each-problem/commit/650377723e863095bf39df10da092f070f675cf1) provides the missing all-order computational shortcut. Here give the exact distributional bridge and its sample-complexity consequence.

## Correct exact finite formula

Fix ascending identity spine. A permutation with b backward unit adjacencies and a forward unit adjacencies is compatible with the fixed spine iff b=0; it then has n−1−a free directed adjacencies to constrain, hence appears in 2^(M−n+1+a) charts where M=binom(n−1,2). Put W_n=Σ_σ 2^a 0^b with 0^0=1. Expand adjacency products and contract selected runs of adjacent-label edges. A run of length ℓ contributes 1+(-1)^ℓ from its two possible orientations, so only even runs survive. For s marked edges and c nonempty runs, split s/2 into c positive lengths and place the runs with separating gaps; the resulting n−s blocks permute freely. Thus

    W_n = n! + sum_(s even,2<=s<n) (n−s)! sum_(1<=c<=min(s/2,n−s)) 2^c binom(s/2−1,c−1) binom(n−s,c).
    sum_over_charts H = 2^(M−n+1) W_n.

This is directly the specialization of Hardy's already published bivariate transform, not a claim of priority. It is an exact O(n²)-sum arithmetic computation rather than enumerating n! permutations. BigInt results:
[{"n":3,"W":"8","total":"4"},{"n":4,"W":"32","total":"32"},{"n":5,"W":"158","total":"632"},{"n":6,"W":"928","total":"29696"},{"n":7,"W":"6350","total":"3251200"},{"n":8,"W":"49752","total":"815136768"},{"n":9,"W":"439670","total":"461027409920"},{"n":10,"W":"4327904","total":"580881441882112"},{"n":11,"W":"46963358","total":"1613648693762719744"},{"n":12,"W":"556953448","total":"9798028675294972346368"},{"n":13,"W":"7166360054","total":"129097665875188830370267136"},{"n":14,"W":"99428495088","total":"3668264005044846525580276924416"}]

The exact orbit-flood enumeration at n=8 (method from [S27 purity replay](https://github.com/eliottcassidy2000/each-problem/commit/2cd4465a27daf87e34ea76166ba675865a5d8722)) gives:
{"classes":6880,"sum":815136768,"distinct":320,"min":1,"max":661,"maxClasses":6,"missing":[7,21,611,615,617,619,623,625,635,647,655]}.
Thus 320 distinct Hamilton counts including 1, not 319 with minimum3. The sum and maximum661 from the archive are correct; the missing count list above is exhaustive over all odd values at most661. The six maximizers were separately established in [earlier census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b).

## Exact size bias

Let P be the uniform labeled tournament law, H its Hamilton path count, μ=E_P H=n!/2^(n−1), X=H/μ. Choose a uniformly random permutation σ then plant its Hamilton path, orienting all other arcs independently fairly; call this law Q. Counting tournament/order pairs gives

    dQ/dP = X.

For any relabel-invariant observable its law under Q equals its law under the identity-spine chart ensemble (because every planted order is a relabeling). However the identity-spine law on full labeled boards has TV distance 1−2^(−(n−1)) from P, since it is P conditioned on that event.

For H or isomorphism classes, Q remains exactly the size-biased law, and E_spine[H^r]=E_P[H^(r+1)]/μ. In particular the exact total over charts is
    2^M (μ+Var_P H/μ) = 2^(M−n+1)(n!+K_n),
where K_n=2^(2n−2)Var_P(H)/n! is precisely Hardy's factorial variance integer. Thus the archived spine-total sequence and variance sequence are the same register after the affine normalization, not two independent empirical coincidences.

## Detection in total variation and information

Use the independently reviewed [uniform Hamilton CLT and variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38):
sqrt(n/2)(X−1)→N(0,1) in distribution, and Var(X)~2/n. Hence n(X−1)^2 is uniformly integrable (nonnegative random variables converging in distribution and mean). On H or the isomorphism-class observations,

    TV(P,Q)=.5 E|X−1| ~ 1/sqrt(πn),
    χ²(Q||P)=Var X exactly,
    KL(Q||P)=E[X ln X] ~ 1/n nats.

For the KL assertion use φ(x)=x ln x−x+1, 0≤φ(x)≤(x−1)^2 and ratio φ(x)/(x−1)^2→1/2 near1; uniform integrability supplies the tail. No reverse KL assertion.

For sorted-score observation S, the likelihood ratio is Y=E[X|S]. The same source's degree-two Walsh projection is a function of sorted scores and its leftover L² norm squared is O(n^-2); conditional expectation minimizes squared loss, so E(X−Y)^2=O(n^-2). Thus Y has the same CLT and second moment scale, its TV differs by O(n^-1), its χ² loss is O(n^-2), and its forward KL likewise ~1/n. This concerns statistical planting detection, not exact H reconstruction; [score-shadow result](https://github.com/eliottcassidy2000/proven-conjectures/commit/5d503649b21e8b8f594a29d8edbb6577f7e5d1ef) keeps that distinction.

## Sharp number of independent observations

Take r_n independent observations under the two laws, with r_n/n→c∈(0,∞). For H-measurable invariant observations (such as isomorphism class or H) use likelihood ratio X; for sorted scores use Y. Write Z for the ratio minus1 under P. We have E Z=0, n E Z²→2, and nZ² uniformly integrable. Then
    sum_i Z_i ⇒ N(0,2c),   sum_i Z_i² → 2c in probability,
    max_i |Z_i| → 0 in probability.
First is triangular-array Lindeberg by the uniform tail; second follows by truncating nZ_i² at a large fixed cutoff and applying bounded-variable concentration, then removing truncation; third by union bound and the same uniform tail. Taylor expansion of log(1+Z_i) has error bounded by a constant times max|Z_i| sum Z_i² with probability tending to1. Thus under P log likelihood converges to N(−c,2c). TV of product laws is E_P[(1−exp(log likelihood))_+]; this bounded continuous function of the log likelihood yields limit
    2 Φ(sqrt(c/2)) − 1.
For r_n=o(n), χ² product=(1+Var Z)^{r_n}−1→0, hence TV→0. For r_n/n→∞, project to floor(Cn) samples and send C→∞, giving TV→1. Thus the number of independent invariant observations to distinguish these models has a sharp order-n transition; sorted scores retain its full leading curve. Constant or other arbitrary coarse invariant observables need not do so.

Independent audit PASS on exact size bias, first-order divergences, and triangular-array threshold. Three archive lenses: [signed overlap transform](https://github.com/eliottcassidy2000/each-problem/commit/650377723e863095bf39df10da092f070f675cf1), [score versus exact decoding](https://github.com/eliottcassidy2000/each-problem/commit/c098ccdab236b3df629be6cdf275648e552c58dd), [conditional supplementary code](https://github.com/eliottcassidy2000/each-problem/commit/f221cd560aafcf8dba6e6f45498578277fb31024). A random-geometric or statistical threshold is still not an arithmetic Hardy discrepancy estimate or a general Chan–Pak result.
