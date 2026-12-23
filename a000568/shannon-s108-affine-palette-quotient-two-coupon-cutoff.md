# S108: affine palette quotient changes the large-palette refresh cutoff by one coupon

Source [S108 palette symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/tournaments/PALETTE_SYMMETRY.md), which distinguishes the named, linear and affine palette quotients and gives their spectral gaps. Extend S107's [named-palette cutoff](https://github.com/eliottcassidy2000/each-problem/commit/14566e6ea0a43287ac4fc1f4eb6aba02f1facb54). These are genuine refresh Markov-chain laws, not prime character sampling or native guarded moves.

Let q=2^r and attach a color in F₂^r to each of n vertices. Refresh one vertex's color and incident tournament edges independently and uniformly. Quotient by all affine palette transformations AGL(r,2) and by vertex permutations. Let π be the pushforward of uniform labeled stationary measure. Write t=n(log n+c), a=e^(−c), and S the untouched vertex set.

## 1. Universal worst-case profile for q≫n²

If q/n²→∞, the worst-case TV distance of the affine-palette class chain at floor(t) tends

    1−(1+a)e^(−a).

This is attained by any monochromatic initial tournament. Compare S107's named palette profile 1−e^(−a) at q≫n: quotienting by affine palette transformations removes *exactly one* last untouched color as a possible distinguishing mark.

Proof. Conditional on S=empty, the state is stationary. Conditional on |S|=1 and on its vertex, only one color is retained and no tournament edge is retained. Randomize the whole color chart by a uniform common affine transformation; since AGL is transitive, the retained color becomes uniform, while all other independent uniform colors stay independent uniform, conditional on every affine transformation. Thus the quotient conditional law is exactly π for k=0,1. Upper TV ≤Pr(|S|≥2). For monochromatic start, whenever k≥2 there are at least two equal colors. This is invariant under both vertex and affine palette actions, while stationary probability of any repeated color is ≤binom(n,2)/q=o(1). This gives the matching lower bound, and coupon-count convergence |S|⇒Poisson(a) gives the formula. De-Poissonization is the same as S105: couple within n^(3/4) draws of t; the expected change in untouched count at t is O(n^(−1/4)) and the bad Poisson deviation probability goes to zero.

## 2. Individual initial-profile theorem for superpolynomial palettes

Suppose q grows faster than every fixed power of n. For ANY labeled initial colored tournament T, let E_T mean that the list of initial colors on a random untouched set S is affinely dependent (a repeated color is already dependence; empty and singleton lists are independent). Then uniformly over T,

    TV(K^t(T),π) = Pr(E_T)+o(1).

This equation concerns the quotient chain, not the labeled color process. It makes the hidden resource a linear-algebra predicate on the actual sample, rather than the number of colors alone.

**Upper bound.** Fix a bounded k. Given |S|=k, average over all S and a uniform common affine palette transformation, which is legitimate for the quotient. For an S on which the initial colors are affinely independent, AGL is transitive on ordered affinely independent k-tuples (for sufficiently large r). Their images are a uniform independent k-tuple, within O(2^k/q) TV of k independent uniform colors. Indeed the next point lies in the affine span of earlier ones with probability at most 2^(k−2)/q at the final step. The other colors remain independent uniform. Replace that conditioned color tuple by fully uniform colors at cost O(2^k/q).

The tournament part is a planted k-subset of a fixed initial T. Restrict the uniform S-mixture to the independent-color S, giving a subprobability of mass h_k. Its signed deviation from h_k times uniform labeled tournaments has L² norm squared

    E_(S,S′)[1_I(S)1_I(S′) (2^binom(|S∩S′|,2)−1)].

Here S,S′ are independent uniform k-sets and I is the independence predicate on their initial colors. This is ≤ the unconditional expression, which tends to zero for every fixed k by the overlap estimate of S105, uniformly in T. Cauchy–Schwarz bounds the total variation of this subprobability directly; no assumption that h_k stays away from zero is necessary. Thus the independent-color part is indistinguishable from h_kπ up to o(1), and TV is at most the probability of dependent colors plus o(1), first summing over k≤K then letting K→∞ using tightness of |S|⇒Poisson(a).

**Lower bound.** For fixed K observe whether any set of at most K vertices has affinely dependent colors. This property is invariant under the palette and vertex quotients. At stationarity its probability is ≤Σ_(k=2)^K binom(n,k)·2^k/q=o(1) by the sequential affine-span bound and the superpolynomial assumption. Whenever |S|≤K and E_T occurs, the event is forced. Thus TV≥Pr(E_T, |S|≤K)−o(1) uniformly, and tightness again removes K. This proves the theorem.

Consequences:
* For monochromatic starts the formula recovers the two-coupon profile from part 1.
* For every all-distinct-color initial sequence, at this time the quotient is asymptotically stationary. For fixed k, expose sampled positions one at a time. Because all n input colors are distinct, the probability the next chosen color lies in the earlier affine span is at most 2^k/(n−k). This controls all k≤K, hence Pr(E_T)→0. It is an honest initial-state dependence of the quotient mixing profile, despite the identical named labeled process.
* If source colors lie on a fixed finite affine configuration with macroscopic color frequencies, the limiting profile is exactly the affine-dependence probability of Poisson(a) iid sampled colors from that weighted configuration, whenever the frequencies and affine incidences stabilize. It registers higher affine relations even if pairwise equality counts alone look similar.

## Archive crosswalk

* [Free-three-toggle/Hamming versus extended Hamming](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/codes/SYMMETRY.md) changes GL3 into AGL3 only after changing observer; the first coupon becomes invisible for exactly that kind of transitive common palette action.
* [Operational symmetry groups](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/operations/OPERATIONS_AND_OBSERVERS.md) distinguish named-update commutation from arbitrary fiber symmetries. Here the common affine re-marking is applied once to the entire sampled configuration, not independently to vertices.
* [Arithmetic neutral prime-power ports](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session108_sigma_symmetry_20261030/arithmetic/ARITHMETIC.md) retain shared-prime/zero guards; the affine-dependence event similarly preserves the actual joint relation, not a formal increase in palette group order.
* This is a concrete dynamical consequence of S108's source-free palette gap distinction: a changed observable changes the cutoff profile as well as eigenvalue multiplicities.

The intermediate polynomial regime q between n and n² (or equivalently affine-dependence thresholds q~n^d) requires sharper planted-code pattern detection; the theorem does not resolve it or claim an arithmetic convergence consequence.
