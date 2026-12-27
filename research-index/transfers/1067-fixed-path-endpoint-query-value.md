# Transfer 1067 — endpoint information, not exponential range, determines the first Hamilton query

Pinned [Kind-Pasteur March 22 S20an](https://github.com/eliottcassidy2000/math/commit/d520b1258a3478c19754c334a51c6112f7ee4383), index 803/raw804. The source mistakes a single-return Hamilton count increase for bits of information from an unknown pair comparison, then claims 67% practical experimental savings. We give the actual conditional first-query law in the uniform fixed-path tournament ensemble, including a uniform asymptotic and exact small-order replay. This requires no empirical ranking or advertising assumption.

## Exact query objective versus the range heuristic

A binary comparison answer has entropy at most one bit, hence cannot reveal 2^d bits of an unknown total ranking. Under the uniform random permutation prior every named pair gives exactly one bit; with a prior already knowing the extreme order but not an adjacent pair, the extreme read gives zero and the adjacent read gives one. No universal A/B-test time or money savings follow. The archive's 2^d is the additive *increment* of H on the completely transitive board with that one nonconsecutive arc reversed, not the value of observing an arbitrary unknown orientation.

One can salvage the greedy range rule for a specified mathematical objective: independently fair tile bits B_e, additive proxy A=sum w_e B_e, w_e=2^range. If reading a fixed set Q noiselessly and optimizing mean-square prediction of A, explained variance is sum_{e in Q} w_e²/4, so exchange proves choose the largest weights first. The fraction remaining after reading all k widest strips tends, for fixed k as n grows, to (3k+4)/4^(k+1), because the reversed strip multiplicities are r and squared relative weights 4^-r. Six queries (three strips) thus explain ~94.9% of **additive-proxy variance**, not ranking entropy or H. The exact full additive maximum is 2^n-2n, and uniform-input entropy was determined in [pass1066](https://github.com/eliottcassidy2000/each-problem/commit/8fa5f4fb66b71801a07ce01078cc1ed26309a11a).

## Theorem: actual fixed-path H first-level coefficient

Fix the marked ascending base path P on vertices 0,...,n-1, all consecutive arcs fixed forward and all other orientations independent fair signs x_e (forward +1). Let H count directed spanning paths and mu=n!/2^(n-1), its mean in the full uniform orientation cube (used only as normalization). For tile e=(i,j), j>=i+2, let a_e=E[H x_e | base path P]. Uniformly over all tile positions,

    a_e/mu = -2 b_e/[n(n-1)] + O(n^-3),
    b_e = 1[i=0]+1[j=n-1].

Moreover when b_e=0 the coefficient improves to **O(n^-4)**. Hence for any sufficiently large n the extreme tile (0,n-1) is the unique best single read by explained variance of H, but *every* endpoint tile, including range-one tile (0,2), asymptotically beats *every* fully interior tile, even the very wide (1,n-2). Squared explained-variance ratios grow at least on the n^4 scale when the interior coefficient is nonzero. Single-read explained variance is exactly a_e², since conditional expectation on a fair sign is a constant plus a_e x_e. The total first-degree energy is

    sum_e (a_e/mu)^2 = 8/n^3 + O(n^-4).

Thus even the unique extreme query accounts only for asymptotically 2/n of the *first-degree* energy, not a fixed quarter of all Hamilton information. This is not a full optimal multivariate query theorem: higher Walsh levels matter for multiple revealed signs.

### Exact contraction formula

On the full orientation cube expand the indicator for a directed Hamilton permutation pi as 2^(-(n-1)) times product over its adjacent arcs of (1±x_e). For a support F to appear its edges must form a disjoint union of paths. Each component can be traversed in either direction; odd-length components cancel because reversing traversal changes sign. If all components have even lengths, contraction gives coefficient 2^c (n-|F|)! times the product of their traversal signs, multiplied by 2^(-(n-1)); c is the number of nontrivial components. Otherwise the coefficient is zero. The sign is independent of traversal direction for even components.

Fixing consecutive arc signs to +1 means the tile coefficient is the sum of full-cube coefficients over F=S union {e}, S subset of P. Divide by mu to get the exact finite rule

    a_e/mu = sum_{S allowed} sign(S,e) 2^c (n-|S|-1)!/n!,

where allowed means all components of F are paths of positive even lengths (isolated vertices ignored). This is an actual Fourier restriction, not the Taylor increment around the transitive corner.

For |F|=2, the second edge must be incident with e. At i the incoming path edge contributes + and outgoing -; at j the outgoing contributes + and incoming -. Interior pairs cancel. For i=0 one positive term is missing; for j=n-1 the other positive term is missing. The signed sum is precisely -b_e, and c=1 yields the leading term.

### Uniform tail, including the stronger interior cancellation

Fix |F|=2r. The component containing e has even length k>=2, formed by e plus up to two attached intervals of the base path; there are at most 4k choices (directions and splitting k-1 positions between the ends). All other components are even runs of consecutive base-path edges. If there are t runs, t<=r-1; choose their starting sites in at most n^t ways and their positive half-lengths in at most 2^r ways. Their orientation factor including the e component is <=2^r. Summing over t,k gives, for an absolute constant C, at most C^r n^(r-1) total absolute numerator multiplicity before the factorial ratio. For r<=n/4 that ratio is <=(2/n)^(2r), yielding absolute contribution <=(4C)^r n^(-r-1). Summing r>=2 in this range is O(n^-3), or r>=3 is O(n^-4). For r>n/4 bound the number of S by 2^(n-1), orientation factor by 2^(n/2), and factorial ratio by 1/(2r)! <=1/floor(n/2)!. Their total is smaller than any fixed inverse power of n. This proves the first uniform bound.

For interior e, at |F|=4 there are two possibilities. A single four-edge component containing e has only O(1) choices. Or a two-edge e-component uses an incident base arc, and the other is a length-two base run disjoint in vertices. All four incident choices have signs +,-,+,-. Each permits n-2-O(1) possible length-two runs, since only runs touching one of the three marked vertices are forbidden; each excluded vertex rules out at most three. The common n-2 cancels in the signed sum, leaving O(1) choices effectively. So the entire degree-four contribution is O(n^-4). Together with r>=3 tail, this proves the interior improvement.

Finally there are 2(n-3) one-endpoint tiles and one two-endpoint tile, so sum b_e²=2(n-3)+4=2n-2. Summing squares of the leading values and their uniform errors gives 8/n^3+O(n^-4), with absolute interior contribution O(n^-6). No assumption of regularity or qualitative comparison strength is used.

## Independent exact replay

Enumerate S subset of n-1 path edges and each nonconsecutive tile. Add e, check degree <=2, traverse all nontrivial components starting at endpoints, omit cyclic components and odd-length paths. Multiply their travel signs, factor 2 per even run and factorial (n-|F|)!. This is integer arithmetic; the numerator is a_e multiplied by 2^(n-1). It takes O(n^3 2^n) operations and does not enumerate all tilings. Exact numerator examples:

| n | extreme (0,n-1) | short endpoint (0,2) | long interior (1,n-2) |
|---:|---:|---:|---:|
|5|-32|-14|0|
|6|-128|-64|8|
|7|-636|-314|24|
|8|-3720|-1848|104|
|10|-199136|-99392|3272|
|13|-187878864|-93902498|1662336|

All tile coefficients reproduced through n13; n5 matches the archived fixed-path Walsh table independently. At n10 observing range-one endpoint (0,2) explains about (99392/3272)^2 ≈923 times as much single-read H variance as the much wider (1,8). The maximum in the small census is the extreme tile, followed by the two shortest endpoint tiles, not the next widest range. We have proved the uniform endpoint/interior separation and unique extreme asymptotically; the exact second-best ordering at every n is a separate question.

## Archive lenses

* [Hamilton Walsh needle-stalk](https://github.com/eliottcassidy2000/math/blob/28d8adc9e89b0ba0f600ab6def8fa5e7133375f2/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) concerns the full independent arc cube; fixing P folds its support coefficients rather than preserving individual degree.
* [Hamiltonian forest size bias](https://github.com/eliottcassidy2000/math/blob/28d8adc9e89b0ba0f600ab6def8fa5e7133375f2/05-knowledge/results/session31_mirror_mrb_20261022/HAMILTONIAN_FOREST_SIZE_BIAS.md) conditions on actual Hamilton incidence rather than a ranking score.
* [Metagraph blue degree second scale](https://github.com/eliottcassidy2000/math/blob/28d8adc9e89b0ba0f600ab6def8fa5e7133375f2/05-knowledge/results/metagraph_blue_degree_triangle_second_scale_20261210.md) keeps the wedge and quartic interaction; the present cancellation is tied to the endpoints of one marked path.
* Peer [endpoint triangle Walsh coefficient](https://github.com/eliottcassidy2000/each-problem/commit/9114f3e8999986900350a33789320c9786603021) established the exact triangle first-level signal, and this extends it to actual H with a uniform tail. Searches of abstract-structures, numerology, translations, each-problem yielded no identical H-query asymptotic.

Next: characterize the second-best endpoint query exactly, and price a fixed multibit window by the full conditional Walsh support. No general ranking algorithm or practical test budget is claimed.
