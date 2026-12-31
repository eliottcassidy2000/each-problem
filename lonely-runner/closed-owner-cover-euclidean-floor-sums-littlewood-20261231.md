# S595 — closed-tooth correction and exact Euclidean owner-cover oracle

Source [Opus S595, HYP-2142](https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0), building on [S574 cover-congruence translator](https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b). The determinant identity is correct. However the endpoint inequalities for suppressing an OPEN strict-good component must be NONSTRICT. The resulting exact bounded coverage count on any arithmetic progression can be computed by two Euclidean floor sums, without scanning candidate heights. This repairs the boundary of the CRT automaton, not the unrestricted C-prime conjecture.

## Literal endpoint theorem

Let n>=3, delta=1/n, let (a,b) be a positive-length component where the core's margin is strictly greater than delta. Put A=na, B=nb. Adding speed v=nw for a positive integer w suppresses all strict improvement in this open component iff a SINGLE integer j satisfies
```
wB−delta <= j <= wA+delta.
```
Indeed the closed bad teeth for v on the time line have disjoint components (delta<1/2), so the connected open interval must lie inside one tooth. By continuity its endpoints are in that closed tooth. Conversely the inequalities put the whole interval in that tooth. At interior points the inequalities are strict unless the interval is degenerate, which is excluded. Strict endpoint tests are therefore too strong.

The width cap is W_c=floor(2delta/(B−A)). For w<=W_c the interval for j is nonempty and has length<1. Its exact 0/1 count is
```
C(w)=floor(wA+delta)+floor(−wB+delta)+1.
```
Outside the cap it is zero (do not continue the signed formula beyond that cap). If one instead requires strict inequalities at the two endpoints, use W_s=ceil(2delta/(B−A))−1 and
```
S(w)=−floor(−wA−delta)−floor(wB−delta)−1.
```
This is the corresponding exact strict count; the strict cap is essential when width is zero.

For n>=5 under the closed width cap, separate near-integer endpoint conditions automatically pick the SAME j: if the two integers differed, w(B−A)>=1−2delta>2delta. For n=4 equality can violate this implication: A=1/4,B=3/4,w=1 satisfies the endpoint-distance tests and width bound but the two closest integers differ. Thus keep same-j inequality at small n. Even at n>=5 periodic endpoint residue conditions are equivalent to cover ONLY inside the common all-short bound. A positive length component cannot have a nonempty unbounded periodic cover language.

## Exact fast count along arbitrary progression

Take w=w0+Lk with positive integers w0,L and k>=0, and truncate by an arbitrary upper bound W as well as W_c or W_s. The number of admissible k is K=max(0, floor((min(W,W_c)−w0)/L)+1) in the closed case (use W_s for strict). Write A=P/U, B=Q/V in reduced or unreduced integer fractions with U,V>0. Define
```
F(K,M,d,e)=sum_(0<=k<K) floor((d k+e)/M).
```
Then the exact count is
```
closed: F(K,nU,nPL,nPw0+U) + F(K,nV,−nQL,−nQw0+V) + K;
strict: −F(K,nU,−nPL,−nPw0−U) − F(K,nV,nQL,nQw0−V) − K.
```
This includes arithmetic progressions selected by preceding owner residue tests. To evaluate F, divide out integer parts of d,e by Euclidean division, adding quotient terms q_d K(K−1)/2+q_e K. For the remainder 0<=d,e<M, if d=0 or K=0 return zero remainder. Otherwise Y=floor((d(K−1)+e)/M), and counting the integer positive levels j=1,...,Y gives
```
F(K,M,d,e)=KY−F(Y,d,M,M−e+d−1).
```
The new modulus d is smaller; normalizing coefficients at the next recursion is the Euclidean algorithm. The arithmetic operation count is logarithmic in M, rather than linear in W. Signed coefficients use floor, not truncating division. Prefix counts are monotone, so binary search also finds the least candidate in a progression, if nonempty, with logarithmically many calls. This counts each single specified component exactly; it does NOT replace the intersection of different components by a product of their counts.

## Equality and genuine boundary counterexample

In reduced A=P/U, endpoint equality ||wA||=1/n is possible iff n divides U, and then it is exactly the two residue classes
w congruent ±(U/n) P^(-1) mod U.
The same applies to B. In the owner presentation A=(kn±1)/u, U divides u; thus n dividing u is necessary. If neither reduced owner denominator is divisible by n, strict and nonstrict endpoint tests give identical coverage at all integer w. Otherwise the equality must be retained.

Actual counterexample to strict endpoint coverage: n=5, core speeds {1,2,15}. The component (7/25,8/25) is one full strict-good component: speed 15 runs from 21/5 to24/5, while speeds 1 and2 stay strictly above the floor; speed15 pins both boundaries. Add v=10 (w=2). Its phase at the two endpoints is 14/5 and16/5, precisely the two closed extremes of the tooth at j=3. Hence it suppresses this entire open component, but the strict endpoint automaton rejects. The two Euclidean sums give exactly one accepted positive w and none strict for this component at W>=2. Other components may still survive, so this is not a counterexample to the global loneliness conjecture.

The determinant formulation remains exact with closed slack windows; when both original owners u_a,u_b<n the windows force r_a=r_b=0 and the rank-one obstruction persists. With larger owners integer slacks at the closed endpoints are essential. The corrected CRT combination can first cap all by the narrowest component condition, then operate on periodic residue languages (n>=5) within that cap.

## Verification

12,000 seeded rational endpoint/progression proposals with n=3..14, owner denominators <=200, W<=250; discard unordered/nonpositive widths. Independent signed integer endpoint test (nearest integer chosen from first endpoint; explicitly check both) agrees with the Euclidean floor sums for all 17,986 closed/strict count checks; 5,915 nonzero counts and 244 differences caused by closed boundary. The concrete n5 component above gives closed count1, strict0. Independent audit confirmed the endpoint topology, both floor sums, cap, small-n separation and actual example.

Three archive lenses: [S574 small-owner congruences](https://github.com/eliottcassidy2000/math/commit/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b), [marked opposite-owner maximum](https://github.com/eliottcassidy2000/each-problem/commit/c8c17ec14ab13ce9018bd7fc0b4f5a77cb06b7d7), [monotone interval endpoint profile](https://github.com/eliottcassidy2000/proven-conjectures/commit/d42e3d3797dd907683efde3e164eb57bebaea0d9). The [Cauchy composite radial cut](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) retains actual unit endpoints rather than an average count: this oracle instead compresses the exact bounded same-tooth condition using lattice arithmetic. Inspection of the actual archived `lrc_rank1_twoblock_s595.py` is reassuring: its sampled 400 rows at each of n=10,12,14 (1,200 total) use `dist(n*w*mid)<=1/n−(n*w/2)*length`, the correct closed same-tooth test, rather than the strict endpoint equation in the prose. Also the sampled core excludes multiples of n before normalization; the unique multiple-of-n outsider is removed whenever it survives normalization. Thus this correction does not invalidate that reported finite sample. The determinant demo itself verifies the identity but never checks the slack-window inequalities, so its printout does not establish that the listed example components are covered. The new oracle is independently checked on its own test bank. No full C-prime proof or unconditional emptiness claim.
