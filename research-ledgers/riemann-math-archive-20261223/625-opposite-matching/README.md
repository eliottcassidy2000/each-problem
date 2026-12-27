# Transfer 625/5047: all very-close four-comb offset triples, via opposite-pair matching

Source [S128c75 / THM-1147](https://github.com/eliottcassidy2000/math/commit/53bf9e4b1e90b7ce4d180ffeed8a4497af3834de) computes the AP continuum bad-zone width 2/21, and conjectures growth with maximal offset for general triples. Rather than sum a guessed number of local runs, we bound the whole bad set through the three possible opposite-pair matchings. This resolves the very-close regime for arbitrary offsets, not only AP or rectangles.

**Theorem.** For every eight-element core P in [1,12] and four extra speeds k,k+a,k+b,k+c with 0<a<b<c<=k/100, there is a full k-gap contained in the strict core, whose longest surviving piece exceeds 1/[7(k+c)]. No dependence on the absolute height k or additive relations among a,b,c. The rectangle case c=a+b follows from [624](https://github.com/eliottcassidy2000/each-problem/commit/cdec5470198c31505478254429e35aef18c54a37), and the proof below handles every other case. The intermediate/wide arbitrary-offset regime and the unrestricted LRC remain separate.

## 1. A bad gap must contain an opposing-pair signal
At the midpoint t_j=(j+1/2)/k the ideal center configuration is {0,a t_j,b t_j,c t_j} mod1 (up to a common rotation/sign). With e=c/k<=1/100, the phase drift of each fast tooth across the full strict k-gap is <=3e/7; the physical longest gap in units 1/k is at least the ideal largest center spacing minus 1/7+6e/7, as in 623–624. Thus an actually bad gap must have all four ideal circular spacings <=T=1479/5050, since the monotone function 1/7+1/[7(1+e)]+6e/7 takes this value at e=1/100. Coincident centers cannot meet this bound, since there would be at most three distinct centers and some gap >=1/3>T.

In their circular order, opposite vertices must be separated by circular distance at least 1-2T=1046/2525: both two-gap paths between them have length <=2T, hence both >=1-2T. There are precisely three ways to choose the opposing matching:
(a,c-b), (b,c-a), (c,b-a).
For each pair (s,t), the necessary event is that BOTH ||s x|| and ||t x|| belong to [1-2T,1/2]. Each is a half-turn arc of length alpha=4T-1=433/2525. In the nonrectangle case both frequencies in each pair are distinct (the first two equalities would require c=a+b; the third is automatically distinct).

## 2. Uniform pair-bank bound, including discrete midpoint charge
For a pair with reduced positive coprime frequencies P<Q, its full-circle half-turn overlap has mean m and c0 closed interval components. Scaling back by gcd h preserves m and multiplies the component count by h, so the number of hits on the k midpoint grid divided by k is <=m+h c0/k. Retain the actual named frequency sum s+t: if it is <=A c (where c is the maximum *offset*), this is <=m+A e c0/(P+Q). For the first matching pair A=1 suffices; for each other pair A=2.

For PQ>=256, the simple Fourier product estimate gives m<=alpha²+1/(3PQ) (each single arc has |coefficient_j|<=1/(π|j|), sum of squares of inverse indices =π²/3). There are at most alpha(P+Q)+2 components: every left endpoint of the overlap is a left endpoint of one of the two combs, falling inside the other, and coprimality makes each collection of other-phase reads a full equally spaced grid. Closed singleton contacts can only increase this count by the same endpoint rule. Thus c0/(P+Q)<=alpha+1/16. This gives upper bounds strictly better than the following finite-row maxima.

Exact Fraction clipping of the half-turn intervals checks all 530 reduced pairs PQ<256 except (1,3). The largest charges in both columns are at (1,8):
```
M_1=4099/90900  (A=1)
M_2=4301/90900  (A=2)
```
At the exceptional ratio (1,3), overlap mass=433/7575, c0=1. Its charges are R1=433/7575+e/4 and R2=433/7575+e/2; use e=1/100 for the uniform upper bounds.

The first and second matching pairs cannot *both* have ratio 1:3: equating c=b+3a or b+a/3 to c=a+3b or a+b/3 either forces a=b or is impossible. The third has ratio 1:3 only if c=3(b-a). Solving together with the first gives exactly (a,b,c)=h(1,3,6) or h(3,5,6). Solving together with the second gives impossible a=0 or c=b. Thus outside these two special families, at most one ratio-3 event occurs, and total bad midpoint fraction is <=max(R1+2M2,M1+R2+M2,M1+2M2)=9367/60600<31/200. This uses a UNION upper bound, not independence.

For the two special shapes compute the literal union of their three pair events at (1,3,6) or (3,5,6) by rational clipping. Both coincide and have three components, with endpoints
```
[3571/15150,2002/7575], [3571/7575,4004/7575], [5573/7575,11579/15150].
```
Its mass plus the discrete charge 3e/6 is 7231/60600<31/200. Hence the universal nonrectangle bad-midpoint fraction is strictly less than .155. The continuum independent three-phase probability is even smaller: the four circular spacings of three independent uniform points and the anchor are uniform on the simplex. When all <=T<=1/3, transform to their four deficits T-gap, summing 4T-1 and automatically <=T. The simplex volume ratio is (4T-1)^3, in particular 1/343 at T=2/7, compared with 1/49 in the rectangle's independent two-phase model and 2/21 on its extremal actual AP line. The progression is a dimension distinction, not independence of arithmetic phases.

## 3. Actual core and finite bank: every remaining nonrectangle passes by counts
The full first-gap count on an actual core of mass mu and r components is >=k mu-13r/7. The exact atlas of 495 cores gives maximum (13r/7)/(mu-31/200)=16216200/4327<3748 at core {1,2,3,5,7,8,9,11}. Thus every k>=3748 passes.

For k=400..3747 and 0<a<b<c<=floor(k/100), excluding c=a+b, use bitsets of actual half-circle midpoint indices satisfying each named half-turn condition, then OR the three pairwise ANDs. (For k<400 there is no nonrectangle with three distinct positive offsets and this span.) Precompute each of the 495 literal core full-gap banks at that same k. If the number of forbidden indices is smaller than the minimum available first gaps, every core passes. **All 6,589,608 nonrectangle tuples pass this count directly**, no per-core search needed even on the remaining bounded range. Reflection justifies taking j<floor(k/2); a full gap crossing the halfway point cannot be core-safe (there is an even core speed). The proof did not assume the midpoint comparison is equality with the true bad set: it is a conservative necessary event. This completes the all-height very-close theorem.

Three archive lenses:
- [S193 arc-count correction](https://github.com/eliottcassidy2000/math/commit/b6f48d91f677b7cc7bc84708da03f37f035af95b): blind variation bounds miss shared clock arithmetic. Here the three named half-turn matching branches replace a raw tooth-count bound.
- [S27 doublet frozen plateau](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51047-L51056): freeze the actual joint phase before charging finite drift; do not assume independence.
- [S18 ternary port chains](https://github.com/eliottcassidy2000/math/commit/5dfac0a1babd7dc2e68c273d889992d228acf577): retain all named branches rather than collapse a marked interface to a scalar.
- [Peer's canonical attachment via antipodal pairs](https://github.com/eliottcassidy2000/each-problem/commit/c9d6394eead2e4c124023cfe1e9329d36a9d9395) is the structural analogue of selecting the unique opposing matching; [sharp last-runner ratio](https://github.com/eliottcassidy2000/each-problem/commit/90133b23ce83b61ffd224d8df5ecac24ed726374) handles a complementary spread branch. The key remaining regime lies between the tight packet and spread tests.

Replay: python r625bad.py; c++ -O3 r625core.cpp -o core; ./core. All explicit weights and interval comparisons are rational; bitsets only accelerate exact Boolean queries.
