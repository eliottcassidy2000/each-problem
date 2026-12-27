# Transfer 580 — boxeph S89: sharp energy deficit and an actual forbidden energy band

[S89](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4588-L4592) relates the inverse conjecture to maximum additive energy of the twelve-speed core. We prove a sharp next-energy inequality and close a substantial band of candidate core energies.

**Theorem.** Suppose V is primitive, covering 2..14, has thirteen distinct positive speeds and M(V)<1/13. Let C be any twelve of its speeds. Then either V={1,...,12} union {182k}, k>=1, or E(C)<=1088. In particular the nonmaximal-core energies 1090,1092,...,1116 are impossible for such a counterexample. This is not the full inverse conjecture: lower-energy cores remain open. We also prove that any twelve-speed non-AP has E<=1116, sharp.

## 1. Strict popular-difference majorization

For a sorted n-set A, write r(d)=#pairs (x,y) in A² with y-x=d>0. Then sum r=n(n-1)/2, E=n²+2 sum r². For any k distinct positive differences, the total occurrences are <=S_k=kn-k(k+1)/2 for 1<=k<=n-1: starting at index i one sees at most min(k,n-1-i) outgoing selected differences.

If equality holds for some such k, every vertex saturates its local budget. In particular all positive differences in the final k+1 points belong to the chosen k values. These k+1 points must be a consecutive AP of step d: subtract their minimum, and the k positive elements are all positive differences; closure under positive differences forces every element to be a multiple of the least one with no holes. The selected differences are therefore d,2d,...,kd. Descend through earlier vertices: all their k forward differences occur, and if the later suffix starts at b and is an AP, the next earlier a must satisfy a+d=b (a+d is in the suffix and a+d<b+d). Thus all A is an AP. This proves **strict** inequality for every k<=n-1 whenever A is not an AP.

Consequently the decreasing multiplicity profile of a non-AP is majorized by
 (n-2,n-2,n-3,n-4,...,2,1,1),
with zero padding, because its prefix sums equal S_k-1 through k=n-1 and its total is unchanged. Convexity of x² gives the sharp universal bound
 E <= (2n³+n)/3 - 4(n-2).
Attained by [0,n-2] union {n}. At n=12, this is exactly 1116, forty below the AP 1156. Equality of strict-convex majorization forces the displayed profile, hence |A-A|=25. The mixed [Freiman 3k-4 theorem](https://arxiv.org/abs/1911.12858) puts this twelve-set in a progression of length at most 25-12+1=14; the normalized finite test of 12-subsets in [0,13] gives exactly the two reflected hole-at-endpoint cards [0,12] minus {1} or {11}. This classifies the second energy level at n=12. [Exact energy arithmetic](https://github.com/eliottcassidy2000/each-problem/commit/ab25aca39472d529bfd9d2de8bd8c2795bf06414) checks sharp examples n=3..100 and both equality shapes.

More generally if there are at least 16 distinct positive differences at n=12, the prefix of length j is <=min(S_j-1,66-(16-j)) for j<=11, with the natural constant total extension for larger j. This concave prefix sequence has differences
 (10,10,9,8,7,6,5,3,1,1,1,1,1,1,1,1).
It majorizes every such profile, so E<=144+2 sum r²=1088. Thus **a non-AP with E>1088 has <=15 positive difference values**. Freiman with k=12, |C-C|<=31<=3k-4 puts it in a progression of length <=31-12+1=20, i.e. C=a+d I for I subset [0,19], |I|=12, min I=0.

## 2. Physical floor for every twenty-term carrier

Let V=C union {w}, C=a+d I as above (full AP allowed), covering and primitive. Put lambda=1/13 and L=max I<=19.

If g=gcd(a,d)>1, primitivity forces gcd(g,w)=1. Use the settled lower-cardinality LRC at level lambda for the normalized twelve-body and choose a lift where w>=1/4, as in 579. If gcd(a,d)=1,d>=2 and d does not divide w, use t=k/d: the two physical bad grids occupy strictly less than all lifts (one fraction <1/2, the other <=1/2; d=2 immediate because w is odd).

For w=bd and d>=2: if 3 does not divide b, choose d t=1/3 mod1. All body phases are three shifted classes, for which the safe u=a t mod1/3 interval has length 7/39. The projected d-grid has spacing gcd(d,3)/(3d)<=1/6 except d=3 where a/9 mod1/3 is 1/9 or 2/9, safe. Outsider clearance 1/3. If 3|b and d>=3, set d t=lambda/b mod1 and place u in [lambda,1-lambda-L lambda/b]. Length >=(11-19/3)/13=14/39>1/3, so the d lifts hit this interval. For d=2,b>=6 the same width exceeds 1/2. The lone d=2,b=3 case uses d t=1/4: a odd makes u mod1/4=1/8, safe, outsider at 3/4. Thus d>=2 always clears.

For d=1 and a>=2 the first closed body-good interval [lambda/a,(1-lambda)/(a+L)] has length (11a-L)/(13a(a+L))>0. Any w>=B=2a(a+L)/(11a-L) cannot block it fully. If 2<=a<=49, B<=30 (a=2 direct; a>=3 use denominator >=(14/3)a); body max<=68. Any remaining primitive covering family is inside the certified [height-80 bank](https://github.com/eliottcassidy2000/each-problem/commit/b25431434be3a6571eb45b4a4a27c8651bd6de3d) of 579.

If a>=50, B<=a/3. Slow w<B is handled constructively: when 3∤w, t0=1/3 and move a t to 1/6 modulo1/3 by <=1/(6a). Body clearance >=1/6-19/(6a)>lambda. When 3|w but 4∤w use t0=1/4, move a t to 1/8 modulo1/4 by <=1/(8a); body clearance >=1/8-19/(8a)>lambda. In each case the outsider starts at distance >=1/4 and moves <1/12. When 12|w, w>=12, put A=a+L/2, t0=1/(4w), move A t to a half-integer by <=1/(2A); all body offsets <=19/96+19/200<1/2-lambda, outsider clearance >=1/4-w/(2A)>1/12. Thus unbounded origins and outsider heights are cleared.

Finally a=d=1: C contains 1 and lies in [1..20]. The [exact width replay](https://github.com/eliottcassidy2000/each-problem/commit/f72e3d20e5d92816fbbba7cc592967569a3e47e3) considers all 75,582 such bodies, clipping strict intervals. Only the full [1..12] has empty strict locus; it is the known ray w=182k at M<lambda. For all others the last-width cap is at most 272; only five bodies have cap above 80. Applying the exact remaining covering lcm leaves just four outsider tests above 80, all strictly loose. Heights <=80 already certified. This closes the entire twenty-term carrier, and combining with section 1 proves the forbidden energy band.

## 3. Archive connections

* [Rule 126 all-stride additive energy](https://github.com/eliottcassidy2000/math/commit/2c2b5f1d0106dbec9f017a72893c00bf8374bb94) distinguishes a forbidden pattern from the whole relation multiplicity profile.
* [Relative-offset majorization](https://github.com/eliottcassidy2000/math/commit/ab4c81a0178174075030af41805f43efb68807c3) is the parallel convex extremum; here the strict prefix deficit gives a new sharp next-energy level.
* [Shifted-prime additive energy covariance](https://github.com/eliottcassidy2000/math/commit/382b7b17664a7b2b73ab5e419a7c1608660f1133) shows why keeping all pair differences matters rather than a first moment.
* Active support layers: [quadratic projection energy](https://github.com/eliottcassidy2000/abstract-structures/commit/7441f57ae4fe3c57d8efeaf25ec46384f1a8e428), [1088 tropical-mask and tournament coefficient](https://github.com/eliottcassidy2000/numerology/commit/73b85f772b40d8cb170acb96bcf8ea842b64c80a) is a genuine numeric echo but not an implication, [quotient fiber and stabilizer mechanisms](https://github.com/eliottcassidy2000/translations/commit/68eb076f5499453992e5e0c0072f503855a8820a).
* The peer's [score-summary DAG certificate](https://github.com/eliottcassidy2000/each-problem/commit/cf674f5130e9b02c5bddd214e43d64233458d982) is a useful analogue of a sharp one-sided prefix budget. Our energy bound is similarly one-sided, and the width test supplies the additional arithmetic information.

The archived Markoff ladder 14k/(182k+1) is now proved on all cores above the energy threshold (indeed on twenty-term carriers), not asserted for arbitrary covering speed families.
