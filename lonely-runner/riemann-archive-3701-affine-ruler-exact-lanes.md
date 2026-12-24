# S66: exact affine-lane ruler compiler, true versus surrogate good periods

**Source:** [mac-mini S66](https://github.com/eliottcassidy2000/math/commit/04b83867a2217832387c4bc2c3a1b9e44595e2dd) and actual frozen [joint-residue script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_joint_residue_existence_macmini_S66.py), chronological index 3701. S66 asks for a physical residue-count answer to [Klein S193](https://github.com/eliottcassidy2000/math/commit/b6f48d91f677b7cc7bc84708da03f37f035af95b)'s near-AP large-spread resonance problem. We solve the count exactly on every fixed affine family, not by equidistribution, and certify actual LRC witnesses for all four S193 near-AP examples at every admissible d.

## 1. Affine-lane theorem (all integer parameters)

Fix positive A and integer B, speeds/co-offsets e_i(d)=c_i d+r_i with integer coefficients, ruler V=A d+B>0 and midpoint grid t_j=(j+1/2)/V. For j=Aℓ+h, 0≤h<A, use the identity
$$d t_j=\ell+(h+1/2)/A-(B/A)t_j.$$
Thus on lane h, every phase has the exact t-coordinate
$$e_i(d)t_j \equiv c_i(h+1/2)/A+(r_i-c_iB/A)t_j\pmod1.$$
All affine phase slopes/marks are **independent of d**. Any fixed finite predicate made of comparisons of circular gaps and rational band distances consequently has a finite rational partition on each lane, independently of height. For maxgap>δ use all pair-equality and pair-difference =±δ mod1 cutpoints; for individual band tests use their endpoint crossings. Test a rational midpoint of each open cell and the endpoints separately. Adjacent cells merge only if the shared endpoint is accepted.

For an accepted open interval (a,b) on lane h the exact number of grid points is
$$\max(0,\lceil(Vb-h-1/2)/A\rceil-\lfloor(Va-h-1/2)/A\rfloor-1).$$
Include each accepted boundary separately if Vx−1/2 is integral in [0,V) and congruent to h mod A. Summing gives the exact count for every d. The grid limiting density is the sum of the A lane lengths divided by A. If their total length is L and there are K merged open cells, the count is at least (V/A)L−K. Threshold d> K/L is sufficient when B≥0. All remaining d are finitely checkable.

In fact the count is a degree-one quasipolynomial in d, once V>0: take the common denominator of all accepted endpoints as period T; increasing d by T increases the interval counts exactly by T times their lengths (the floor/ceil both translate integrally), and leaves all point tests unchanged. This yields the actual signed arithmetic clock rather than an estimate proportional to raw arc count. Count formula remains correct even with huge spread.

## 2. Full near-AP count and actual witnesses

Use V=9d+14, offsets E={0,d,...,9d,p}, P={1,2}, p∈{1,2,7,11}, d≥2, p<9d and d∤p so that the thirteen reconstructed speeds S=P∪(V−E) are distinct. No coprimality of d,p needed (S already contains1). Two distinct surrogate predicates appear in the archive: S193 actually uses maxgap>1/7 while S66 uses >2/7; both require each P speed safe.

|p|2/7 grid density exact|merged lane intervals|cutoff d|all zero counts|
|---:|---:|---:|---:|---:|
|1|3690331/19818540|52|32|2|
|2|2867/15435|54|33|none|
|7|5767/30870|50|30|2|
|11|762496689909509/4051260374653800|58|35|2|

The cutoff means every d≥cutoff is positive by the L,K bound; finite below-cutoff exact enumeration proves the zero classification. 2/7 counts at d300 are 508,502,504,512. The weaker 1/7 counts at d300 are 1612,1606,1612,1618 respectively, and positive at all admissible d. That is the source's cited ≈1612, *not* the stronger S66 predicate.

More important, at a literal ruler midpoint Vt_j≡1/2, the actual safety conditions are **all** ||e_i t_j−1/2||≥1/14 and ||p' t_j||≥1/14 for p'∈P. Directly compile these marked band predicates without relying on an unanchored maximum gap.

|p|actual midpoint-safe limiting density|merged intervals|sufficient d|all zero counts|safe centres d300|
|---:|---:|---:|---:|---:|---:|
|1|1565/12348|70|62|14|338|
|2|313/2744|66|65|14|308|
|7|3163/24696|70|61|14|340|
|11|2983/24696|82|76|14|320|

At d=14 every list avoids multiples of 11, so t=1/11 proves M≥1/11 (and these exceptions are not divisor complete). Thus **every actual S in these four near-AP families at every admissible integer d satisfies M≥1/14**. The result is unconditional for the displayed structured family, not unrestricted LRC.

At d=2,p=1,7,11, the strong gap predicate returns zero even though S is primitive divisor-complete and has actual M=4/23. Direct exact sweep of endpoints gives 22,24,24 ruler periods containing a safe point, respectively. So the claimed finite-period iff is false in THM-527's strong reading, and its sampled threshold changed. Also, at d=14 the strong surrogate has good hits but no safe midpoints (actual safe periods still exist). A max gap omits its physical center; it is not a substitute for all anchored distances. Similarly an occupied-to-occupied residue gap G contains G−1 empty grid sites, not G empty sites. The source joint-arc width must additionally take the P-safety slack min_p (||pt||−1/14)/p into account; equality at a P wall gives no symmetric joint half-width.

## 3. Nonvanishing grid-vs-continuous discrepancy

The source claims the grid count divided by V tends to the ordinary continuous measure. That is not true in this large-spread family, despite bounded error relative to the *correct* lane limiting density.

For ordinary t∈[0,1), the pair (t,s=frac(dt)) converges weakly to independent uniform Haar (split t into d thin intervals; Riemann sum). The corresponding continuous limiting predicate is the AP10 orbit in s plus phase pt, with t∈G_P. The grid instead retains 9s+14t≡1/2 mod1. Its limiting density is the average of the nine marked lines, not the two-dimensional torus integral. The difference need not vanish:

|p|continuous limit for >2/7|grid limit minus continuous|
|---:|---:|---:|
|1|28501/153664|1620127/2219676480|
|2|183031/987840|457/987840|
|7|9053161/48404160|−2101/9680832|
|11|101747/543312|7619976176543/8102520749307600|

All four differences are nonzero. For p1 at >1/7, continuous limit 46252771/77792400 vs grid limit 32909918215690291/55225244981699793, difference≈.001354928. It is small but constant. Therefore the proposed uniform o(V) difference relative to the true continuous measure cannot follow merely from d-independent AP-supported resonances: the mixed resonance 9(dt)+14t=Vt is exactly pinned on the finite ruler. The correct object for this affine family is a marked **subtorus** law. This rigorous negative result does not refute positive grid-hit existence, which §2 proves.

Continuous calculation: partition s at k s≡0,±δ,±2δ (mod1) for k=1,...,9, sorting AP10 phases on each cell. If no AP gap>δ, reject; if ≥2, accept all t∈G_P. If exactly one big gap (l(s),r(s)), g>δ, then the extra phase kills it iff pt lies in [r−δ,l+δ] modulo1 (empty when g>2δ). Subtract the area of that interval's p inverse images intersected with G_P=[1/14,13/28]∪[15/28,13/14]. Each length is piecewise affine, so cut at crossings of endpoints and integrate exactly by trapezoids over rational s intervals. This computes the table, no floating estimate or independence heuristic on the actual finite grid.

Replay: implement the lane formula and rational cuts from §1. For direct centre use the thresholds e_i t=±3/7 modulo1 equivalently phases 3/7,4/7, plus the P endpoints. For each lane, exact test of all boundary points separately ensures weak inequalities and strict gaps are distinguished. Literal integer residue sweeps independently agreed for d=2,...,200 (all four p and both gap thresholds, plus direct centre tests); repeat with noncoprime d included for finite zero classifications. For actual d2 and d14 period sets, sweep endpoints (14m±1)/(14v), test exact interval midpoints/boundaries, and collect floor(Vt). For d2 max M use exact candidates t=a/(v_i+v_j) including i=j; this gives 4/23 for all three exceptions. The inequality proof does not require exact maxima.

## Cross-archive routes

* [Marked congruence contact and noncoverage](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-marked-congruence-noncoverage.md): keep the constructive residue mark, here the affine lane h and exact midpoint phase, not merely a local covering hole.
* [14/182 twofold triple bank](https://github.com/eliottcassidy2000/numerology/blob/main/14/erdos-s131-14-shore-182-195-762.md): its conductor loss counts a physical boundary rather than an aggregate capacity. Here V=9d+14 is the conductor whose mixed relation persists, changing the limiting measure.
* [S141 annular rotation transportation dictionary](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s141-rotation-transportation-dictionary.md): row/column intersections and shared arcs matter; sorting nine lanes into an iid torus forgets the physical phase just as independent shore relabeling loses that cost.
* Peer [S334](https://github.com/eliottcassidy2000/each-problem/commit/b3d968ff12a0ec8e69fb3fc15f0cac95dd1d0c31) proves the cheap-witness translation clock can differ from continuous clearance; the present exact formula gives a different parametric residue clock and a permanent finite-ruler density bias. The live single-return tournament H3 counterexample also shows why retaining actual named seam (rather than applying a uniform split after the seam changes) matters. The mathematical objects are different.
