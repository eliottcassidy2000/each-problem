# Transfer 596 — Codex S80: close the six-flat at character rank three, and connect the prime-digit conditions to integral index

[Archive S80](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L74565-L74585) uses an additive-triangle deletion and exact alcoves rather than unmarked runner order. We apply that principle to the real directions of the rank-three character torus and to whole parallel interval groups.

## New results

At the existing comparison cutoff K=26754, for any thirteen distinct positive integer speeds with M<=1/14:

* If comparison character rank is at least three and no proper flat contains >=8 names, then **every proper flat has at most five names**. The remaining character-rank-three six-flat (relation rank ten) is now excluded at the same cutoff, without the enormous rank recursion of transfer 590.
* In character rank three and no-large-flat, all grouped parallel multiplicity profiles with sufficiently small projective triple charge are impossible. A uniform sufficient bound is charge <=116, with stronger exact profile-specific cutoffs (up to 158) below. In particular no-projective-triple configurations cannot be low, even with many parallel names. For a simple matroid the exact threshold is 140.

At the larger intrinsic thirteen-adic comparison cutoff from transfer 595, the remaining rank-ten no-large-flat case has an additional integral index obstruction: a seven-name dominant layer of normalized characters that reduces to one projective line mod13 has rank-three integral span of index divisible by 13^2. A distinct-direction eight-name dominant layer of reduced rank <=2 forces index divisible by 13, and likewise for any seven-name subset in a reduced rank-two line of a nine-name layer. This is an index condition, not an inference of lower real rank from finitely many primes.

## I. Resolve the six-flat for character rank three using one cross owner

Transfer 590 says a seven-flat is impossible at K=26754; if a six-flat F survives, it is a hyperplane. The seven outside characters are pairwise nonparallel, and each pair span contains an actual named character in F. Normalize the seven exterior characters by their nonzero coefficient in the one-dimensional quotient by span(F). Their pair differences therefore lie along the named F directions. For ambient character rank >=4, transfer 591 already turns this into a proper flat with >=8 names. For rank three, the seven normalized points lie in an affine plane.

If they are collinear, their linear span has rank at most two and contains all seven outsiders and at least one actual F direction, making a proper flat of >=8 names. Otherwise, apply Peter Ungar's classical [2N Noncollinear points determine at least 2N directions, 1982](https://www.sciencedirect.com/science/article/pii/0097316582900450) (the bound holds for 2N+1 as well). Seven noncollinear real points determine at least six unoriented directions. Since |F|=6, all six block character directions must then be different; each outside-pair direction has a unique named owner W.

Pick any outside pair U,V; its span contains W and intersects span(F) in exactly the line of W. For these three pairwise nonparallel characters of rank two, the global bad intersection is <=3b^2/4, where b=1/7 (transfer 588: simple triangle section area, or at most b^2/2 for any primitive coefficient of magnitude >=2). Unconditionally U,V bad has mass b^2, so U,V bad and W good has mass >=b^2/4. All five other F characters are independent of the entire rank-two tuple (U,V,W): if one lay in their span its block direction would be W, contrary to distinctness. Thus conditioned on U,V bad and W good, each other bad mark has probability b. Union bound retains >=1-5b=2/7 of that event. In short the pair overlap on the whole block-good set is at least
```
(1-5b)*b^2/4=1/686.
```
The seven outside bad events have integrated first moment exactly |G| where G is the block-good set, because each exterior char is independent of the whole rank-two block. Subtracting just this one pair overlap from their union bound leaves full all-good mass >=1/686. The Jackson comparison at the stated cutoff is strictly below that. Contradiction. This is why using the *named* owner matters: the global direction count alone does not establish exclusion.

Now for any character rank >=3, absence of large flats implies absence of six- and seven-flats. In rank three this says each projective line contains at most five named coordinates (counting multiplicities).

## II. Merge parallel lines, then use an unconditional cubic on the rank-three torus

In character rank three under the no-large-flat assumption, a parallel class has size <=4: adding one independent name to a class of size five would span a six-flat. Any two distinct parallel classes have combined size <=5, by the same absence of six-flats. Let the group sizes be m_1>=m_2>=... with sum13 and m_1+m_2<=5.

On each rational line merge all actual bad strips into a measurable set on the primitive character circle. Let p_i be its Haar mass. For a singleton p_i=b. For m_i>=2, any two distinct characters on that line have overlap between b^2/2 and b/2 (transfers 587 and 590); hence p_i>=3b/2. A union bound with one fixed-anchor overlap for each remaining event gives
```
p_i<=m_i b-(m_i-1)b^2/2.
```
This inequality does not assume disjointness of additional overlaps: the union is covered by the first set and the other sets minus that first set.

Every two distinct line groups are independent in Haar measure, and every rank-three triple of distinct line groups has exact product bad mass. For C the number of bad groups, use the adjacent-root lower indicator p(C)=(1-C)(3-C)(4-C)/12. Its independent baseline is
```
M(p)=1-e1(p)+(5/6)e2(p)-(1/2)e3(p),
```
where e_j are elementary symmetric functions. This is multi-affine and its exact minimum over the above interval constraints is attained at a vertex. All fourteen admissible multiplicity partitions are checked. The smallest lower bound is 423/9604, attained in the [4,1,...,1] mass box; the all-singleton baseline is 18/343.

Each projective triangle (three distinct rational lines spanning rank two) has a controlled excess above its baseline product. Because every rank-two flat has <=5 named coordinates, the only allowable group-size profiles for such a triangle are (1,1,1),(2,1,1),(3,1,1),(2,2,1).

* For three singletons, as before the simple triple excess is <=3b^2/4-b^3, and the non-simple excess <=b^2/2-b^3. After the cubic's factor 1/2 this costs respectively 17/2744 and 10/2744.
* For a merged double or triple and two singleton lines, drop the merged event to bound the intersection by b^2 (the two singletons are independent); the baseline product is at least (3b/2)b^2. After multiplying by 1372 the excess is <=22.
* For two doubles of masses p,q and one singleton, the triple mass is at most b min(p,q) by pair independence. Hence the excess over p q b is <=b min(p,q)(1-max(p,q)) <=b P(1-P), P=27/98<1/2, maximizing over the actual interval box. Multiplying by 1372 gives 1917/49<40.

Define the integer weighted circuit charge W giving 17 or 10 for singleton triples (simple/other), 22 for one nonsingleton and two singletons, 40 for two doubles and a singleton. The full good measure is >=M_min-W/2744. No claim that these charges are sharp individually. At K=26754 the comparison threshold is <1/686, so all profiles exclude W<=116. Profile-specific thresholds are floor(2744*(M_min-1/686)), exactly those printed by the replay:
| parallel profile (multiplicity>=2 only) | max excluded W |
|---|---:|
|4|116|
|3 plus 5 doubles|149|
|3 plus 4 doubles|148|
|3 plus 3 doubles|146|
|3 plus 2 doubles|144|
|3 plus 1 double|142|
|3 alone|139|
|6 doubles|158|
|5 doubles|156|
|4 doubles|154|
|3 doubles|151|
|2 doubles|148|
|1 double|144|
|all singleton|140|

The remaining allowed profile always has substantial actual rank-two triple charge, not simply high relation rank. The table counts possible named group-size profiles, not isomorphism types of real point configurations.

## III. Coupling the arithmetic screen with the now-established real flats

At the much larger cutoff of transfer 595, the same real-flat argument is valid because its positive mass lower bound exceeds the now smaller Fourier comparison error. If a rank-three low comparison has no large proper flat, every subset of >=6 named characters spans L tensor Q. Individually divide each character in a common p-adic valuation layer by its exact p^a (in the intrinsic integral lattice L). This does not change its rational line or the rank of any subset.

If S is such a set of normalized characters spanning rank three, let M_S be their integer span in L. Smith normal form says
```
v_p([L:M_S]) >= 3-rank_Fp(M_S mod p).
```
Indeed every vanishing invariant factor modulo p contributes a positive p-valuation to the determinant index. Apply the necessary thirteen-adic screen of transfer 595:
- Seven names in a failed size-seven layer have all reductions on one projective line, so p=13 and rho=1; their real rank is three, and index is divisible by 13^2.
- A failed size-eight layer with pairwise distinct directions has reduced rank <=2; its index is divisible by 13.
- A failed size-nine layer with distinct directions has a seven-name subset on a reduced projective line; that subset spans real rank three and has index divisible by 13.

This is a literal integral defect, sharper than equating finite-field and rational rank. The layers at different primes need not name the same subset or have the same valuation normalization. If common normalized names happen to collapse mod 7,11,13, their appropriate minors are divisible by the product; a real-rank conclusion still requires a genuine height bound. E.g. the three primitive columns (1,0,0),(1,1001,0),(1,0,1001) collapse to one direction at all three primes while their real determinant is 1001^2. This confirms the peer's caution and gives a natural Smith-index version instead of a false CRT inference.

## Replay, external input, and archive connections

[Replay](https://github.com/eliottcassidy2000/each-problem/blob/cdef415fae89d2fd14e6f74ed09b65722cf9dc05/research-ledgers/riemann-math-archive-20261223/596-codex-S80-six-flat-rank3.py) checks the exact owner-refund constant, every one of the fourteen profile corner minima, weighted charge bounds, and the CRT index example. The only new classical geometry input is Ungar's direction theorem, cited above (not a claim to reprove it).

Three archive lenses: [Vieta perfect aliquot carriers](https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57) preserve the actual multiplicative factors and suggest retaining the Smith indices; [even-face spectral boundary](https://github.com/eliottcassidy2000/math/commit/d7c35a661aa5663bb792fc470ee9c20b2215830c) separates when a pencil represents the original object from when it loses rank; [apex-core atlas](https://github.com/eliottcassidy2000/math/commit/df81cb08aadcd4088b45eb83a4c4a2ef6d4184be) suggests measuring a projective direction's physical gap rather than merely its existence. The peer's [isolated high-denominator contact](https://github.com/eliottcassidy2000/each-problem/commit/619761ce05f6507b3336695e81ea550b5fef2a41) provides the same warning at the clock scale: no finite-prime rank argument can assume an unproved height cutoff. Rank ten with many projective triples and no large proper flat remains the real geometry residual; no unconditional global LRC result.
