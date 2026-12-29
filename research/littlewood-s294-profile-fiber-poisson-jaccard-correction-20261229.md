# S294: within-class chart profiles are generically all distinct, with a Poisson overlap correction

Archive [S294 wiggly profiles](https://github.com/eliottcassidy2000/math/commit/dcee64b69dbd12501f8bd7f1d55e21b016a0ed85) suggests many chart words of the same tournament class have constant sorted profiles and an unrestricted S_n action on free tiles. For a uniformly typical tournament, the precise result is the opposite: all chart words are individually distinguishable even after sorting their profile. At the same time their neighbor sets have almost maximal overlap, with a literal Poisson second-order correction. Use ordinary classes and optionally merge converse classes as noted below.

## Exact profile transport formula

Fix labeled T and color each physical unordered pair e by the isomorphism class of T^e (include the source class if it is a neutral flip). Color count L_D(T) is the number of physical pairs yielding target class D. For a directed Hamilton path P of T, relabel in its vertex order to form a fixed-spine chart word. Its sorted profile (multiset of all free-tile neighbor classes) contains exactly
`L_D(T)−#{e∈E(P):color_T(e)=D}`
copies of D. The chart excludes the n−1 spine pairs and includes all others. Thus the variation in sorted profile is exactly the marked Hamilton path's color-use bank. Arbitrary relabeling does not give an action permuting the fixed free tiles if it moves the spine; it transports the entire colored physical pairs and the path mark.

For typical T, [S287 generic physical cube ball](https://github.com/eliottcassidy2000/proven-conjectures/commit/38f0f5a9fa85ffb271c2a77d9e57589e37c94552) implies its radius-one physical flip projection is injective, with no loops and all M=binom(n,2) neighbors distinct. The same holds after converse merge. Thus all physical colors are distinct. Two Hamilton paths have the same sorted free profile iff they omit exactly the same physical arc set; the directed Hamilton path order is uniquely recovered from its directed path edge set. T is rigid on the same high-probability event. Consequently its H(T) chart words all have distinct sorted profiles, and each profile is a simple set of size b=M−n+1. If P,Q share r physical edges, their free-profile Jaccard coefficient is exactly
`J=(M−2(n−1)+r)/(M−r).`
This includes r=n−1 if P=Q. In particular any two such profiles have J≥1−4/n despite being distinct whenever P≠Q. Interclass simple-neighbor Jaccard at the same typical center instead equals 0 or 1/(M−1) by S287. The within-fiber and between-class notions are quantitatively opposite.

## Exact limiting overlap in random paths and profile consequence

Choose T uniformly among labeled tournaments, then sample P,Q independently uniformly among its directed Hamilton paths. Then R=|E(P)∩E(Q)| converges in distribution to Poisson(2). This is an overlap law for directed paths (shared edges necessarily agree in orientation under T), and turns the within-class profile identity into
`n²[J−(1−4/n)] => 4·Poisson(2).`
These also hold for T chosen uniformly among ordinary unlabeled classes, with arbitrary representative. This is not a claim of uniform path statistics on every exceptional fixed tournament.

### Two-path planting proof

Under the planted-pair law, choose full-labeled T and two independent uniform linear orders, conditioned on both being directed Hamilton paths. Then the marginal tournament law is H²-size-biased relative to uniform T, followed by exactly the same conditional independent uniform path choices. Write μ=n!/2^{n−1} and X=H/μ. The [Hamilton variance theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives E(X−1)²=O(1/n), E X²=1+O(1/n). Hence E|X²−1|=O(n^{-1/2}), by Cauchy–Schwarz applied to (X−1)(X+1). The tournament size-bias TV is O(n^-1/2) and the joint path sampling preserves this bound. Therefore one can compute the limiting overlap under planting instead.

Fix the first order P as the natural forward order. For an independently uniformly sampled second order Q, let R_+ and R_- count unordered consecutive P pairs traversed by Q in the same and opposite directions. They converge jointly to independent Poisson(1) variables. To see this, take any fixed joint factorial moment of total degree k. Select k ordered distinct P adjacencies with their specified signs (+ or −). If the selected edges are pairwise vertex-disjoint, their count is asymptotic to n^k, and the probability that all occur in Q with specified directions is (n−k)!/n! by contracting directed blocks. Choices sharing vertices number O_k(n^{k−1}); they are either inconsistent (probability zero) or give directed blocks with the same contraction probability and hence o(1) contribution. Every limiting joint factorial moment equals one, giving the independent Poisson limit. Exponential moments are uniformly bounded: if R_total=R_++R_-, for t≥1 expand t^{R_total} by subsets of the n−1 adjacencies. Even overlapping selected edges form undirected path blocks; allow either direction for each, giving probability ≤2^k/(n)_k for any k-edge subset. Thus E t^{R_total}≤ Σ_k binom(n−1,k)(t−1)^k2^k/(n)_k ≤exp(2(t−1)). This also supplies uniform integrability for every fixed exponential tilt.

Under actual planting the pair weight relative to independent orders, after marginal normalization, is 2^{R_+}1{R_-=0}; oppositely traversed shared edges are inconsistent, and agreeing ones reduce the number of required independent orientation bits by one each. Use the joint Poisson limit and exponential uniform integrability. The tilt doubles the forward Poisson mean from1 to2, and forces the reverse count0 (its normalization is e·e^-1=1 in the limit). Thus R under planted paths, and then uniform T, converges to Pois(2). For ordinary uniform unlabeled classes, earlier [automorphism rarity](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57) implies the uniform labeled class law differs in TV by O(n²2^-n), so the result transfers.

On the generic radius-one event, algebra gives
`J−(1−4/n) = 2r b/[M(M−r)].`
The generic event has probability tending to one, and R is tight by the Poisson limit. Multiplication by n² yields the stated scaled distribution. This applies also to free-profile sets after converse merging because generic physical radius-one injectivity holds there.

## Exact finite profile census

For n=3..7 take all fixed-spine words, canonicalize ordinary tournament class by Hamilton order recharting, form each sorted free-target list by all single bit flips and count per ordinary source class. Table (n,ordinary classes, classes with constant sorted profile, classes with all distinct sorted profiles, classes with constant loop count):
3,2,2,2,2;
4,4,3,4,3;
5,12,4,8,8;
6,56,6,33,31;
7,456,10,293,269.
A single-word class vacuously has both constant and all-distinct sorted profiles. This finite table is ordinary (not merged) and is not used to derive the asymptotic theorem. Generic rigidity and local cube injectivity provide a separate all-order high-probability proof.

Three archive lenses: [linear-radius physical cube](https://github.com/eliottcassidy2000/proven-conjectures/commit/38f0f5a9fa85ffb271c2a77d9e57589e37c94552), [avoided-path physical/chart edge flow](https://github.com/eliottcassidy2000/proven-conjectures/commit/60637ee2dbf3017e62ba213964643cad92a4d7f2), and [persistent chart automaton state memory](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c). The two-three-run planting machinery becomes a measurable comparison of profile sets here. The asymptotic Poisson overlap may be known in related random path settings; the use as the exact profile-fiber Jaccard correction is the present conclusion. No general class-by-class assertion of injective profiles, exact-height coverage, or a degree-57 Moore graph solution follows.
