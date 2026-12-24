# Exact cut-arc lifetime spectrum: the Shelor tournament is a two-state Markov bridge

Source [Opus Nov4 S74 audit](https://github.com/eliottcassidy2000/math/commit/a0518f53cd622f71d2e268effa09519cce3bdc15), [audit section A](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/uh_one_arc_cut_20261104_audit_S74/AUDIT.md). The archive gives the count k=3+#U−#D and bivariate generating function, conditional on classical Shelor grammar bijectivity. Here we refine to **every actual maximum one-arc-cut length**, the joint occurrence moments, and an exact finite Markov bridge for these lengths. It is not a random model asserted from an average.

Let T have n=m+4 vertices. Use the literal seed S4, cycle (0,1,2,3), new vertex v=1, chords 0→2,1→3. Shelor letters U,F,D insert a new vertex x right after parent pred^j(v), j=0,1,2, beating all old vertices except its parent. Legal words have no adjacent D's after deleting F. The seed allows D (type B), U enables D, D disables it, F leaves eligibility unchanged. Audit A proves that old cut arcs survive iff their maximal entering interval contains the parent, and surviving maximum intervals grow by one while the new cut has maximum interval {x}.

## Stack refinement
At the seed the three cut arcs have maximum interval sizes (3,3,1). Order them bottom-to-top as (2,3),(3,0),(0,1). An insertion pops the top j arcs and pushes the new cut, while incrementing all retained maximum interval lengths by one. U pops0, F pops1, D pops2. The top is always the edge entering the newest vertex. The second top, when D is eligible, enters the predecessor of the newest vertex, which also has indegree1. This invariant holds at seed; U makes the old top the predecessor's incoming edge, F preserves the predecessor and its entering arc when type B, and D uses both of them and disables eligibility. From type A, F leaves D disabled. Thus the archive's named loss description indeed pops the most recent surviving cut(s), not just an arbitrary arc of matching count.

The initial bottom never disappears (all legal stacks have height≥2); the initial second cut survives iff the word, after removing F, does not start D. Every later cut, including the initial top, is identified by its birth time i=0,...,m (birth at i=0 for seed top). Its maximum interval at final time, if retained, has length m−i+1. The two old seed arcs have length m+3 when retained. In particular **no maximal cut length m+2=n−2 ever occurs**, and length n−1 occurs exactly once or twice. Every other possible length occurs with multiplicity at most 1. This is a literal interval size invariant, not a statement about all non-maximal cuts.

A birth survives a nonempty subsequent segment exactly when the segment begins U and its remaining letters have no initial D after discarding F. Proof: write suffix stack height above the birth, initially0. Surviving requires strictly positive after each suffix step, since F at depth0 destroys it, D at depth≤1 destroys it, U pushes. In a legal non-F word each D pairs with its immediately preceding U, no two D adjacent. The suffix starts with an unmatched U iff it passes this positive-depth test; equivalently starts U and the remainder has no initial D. This also keeps the initial second seed cut safe unless an initial D occurs before any U. All these statements include empty suffix correctly.

## Exact counts and joint moments
Set B_i=F_(2i+2) (all length-i words from initial B), A_i=F_(2i+1) (initial A), where F_1=F_2=1. They follow from F preserves state, U goes to B, D from B goes to A. Define L_0=1 and L_l=A_(l−1)=F_(2l−1) for l≥1. A survival segment of fixed length l has L_l possibilities, independent of initial state since first U resets eligibility and the remainder must be legal from A.

Total number of words at depth m is B_m. For a distinguished birth i, total occurrences among all final words of a maximum interval of length m−i+1 is exactly B_i L_(m−i). Length m+3 has total B_m+A_m=F_(2m+3), and length m+2 has count zero.

For any marked birth times 0≤i_1<...<i_r≤m,
```
# all survive = B_(i_1) * prod_{j=1}^{r−1} L_(i_(j+1)−i_j) * L_(m−i_r).
```
Cut a word at the birth boundaries. Each segment must preserve its left birth until the next, and preserving the latter preserves all earlier cuts below it. Conversely segments satisfying these tests compose, since every nonempty survival segment starts U. This is exact for every subset, and the initial second seed survival can be imposed jointly by replacing B_(i_1) with A_(i_1).

## Exact finite Markov bridge (not just limiting statistics)
Let phi=(1+sqrt5)/2, lambda=phi², q=lambda^(−2), a=phi^(−1)/sqrt5, b=1−a. Then Binet yields L_l/lambda^l = a+b q^l for every l≥0, including l=0. Read births backwards by age h=m−i. Let X_h indicate survival of the age-h birth (maximal interval h+1), h=0,...,m. X_0=1. Define the two-state Markov chain Z on {0,1}, starting at1, stationarity weight a at1, second eigenvalue q, with
```
P(1→1)=a+bq=1/lambda,
P(0→1)=a(1−q)=sqrt5−2,
P(1→0)=b(1−q), P(0→0)=1−a(1−q).
```
Then *the exact finite joint law of (X_0,...,X_m) for a uniform Shelor word equals the law of (Z_0,...,Z_m) conditional on Z_(m+1)=0*.

Indeed for 0<h_1<...<h_r≤m, the joint occurrence formula divided by B_m is product over gaps of L_gap times B_(m−h_r)/B_m. Binet turns this into
```
prod (a+b q^gap) * (1−q^(m+1−h_r))/(1−q^(m+1)).
```
For the defined chain P^l(1,1)=a+bq^l and P^l(1,0)=b(1−q^l). The conditional Markov formula is identical. All subset moments distinguish a distribution on the Boolean cube by inclusion-exclusion, so the laws agree. No approximations.

Thus for lengths within any fixed finite distance of the newest cut, the law converges to this Markov chain without conditioning as m→∞. Further along the age axis the marginal tends to a≈0.27639320225, away from both ends, and the covariance at separated stationary ages is ab q^d. For an unconditioned stationary chain the exact decay is geometric; the finite bridge retains the explicit terminal factor above. This directly ties the golden-ratio Fibonacci grammar to a micro/macro geometric symmetry, without assuming exchangeable cuts. Total expected cut count is a m+O(1), including the two old marked seed arcs.

## Checks
1596 literal boards through m=7 (n=11), each enumerated in the grammar by actual vertex insertions. For each arc of its unique cycle independently scan all entering cyclic intervals and calculate incoming degree across cut, compare the entire multiset of maximal lengths to the stack. 11789 individual birth survival checks via literal stack and suffix test. Exact aggregate rows (length index 0..m+3):
```
m=0 words=1: 0,1,0,2
m=1 words=3: 0,3,1,0,5
m=2 words=8: 0,8,3,2,0,13
m=3 words=21: 0,21,8,6,5,0,34
m=4 words=55: 0,55,21,16,15,13,0,89
m=5 words=144: 0,144,55,42,40,39,34,0,233
m=6 words=377: 0,377,144,110,105,104,102,89,0,610
m=7 words=987: 0,987,377,288,275,273,272,267,233,0,1597
```
E.g. m=7 oldest interval length10 gets 1597 occurrences across 987 words, newest length1 gets987, length9 forbidden. These are unlabelled counts given Shelor's classical one-to-one grammar (cited and audited in source).

## Connections
- S159 interval cycle gas: recursive slot decomposition produces a finite measure; here legal U/UD blocks are renewal atoms and the bridge prevents an unjustified independent approximation.
- S163 reverse Pythagorean Pell chart: the same golden/ternary height issue becomes an exact birth-time transport. The terminal conditioning matters just as the first-hit boundary matters in Collatz.
- S165 Plancherel marked slots: joint moment rather than scalar count is the real information register; here all subset moments factor precisely by age differences and a single boundary factor.
- Parmenides' S5314–5316 top lattice has one surviving alternating obstruction beyond individual trade counts; the exact end-conditioning here is a different one-boundary correction. Germain's S158 three-point repair similarly preserves directional information rather than merely total mass.
- Next: compute the full distribution of sum of maximal interval lengths (a Markov additive bridge plus old seed mark), or whether their named gaps, beyond length multiset, predict H. Unrestricted Chan–Pak and arbitrary tournament reconstruction remain open.
