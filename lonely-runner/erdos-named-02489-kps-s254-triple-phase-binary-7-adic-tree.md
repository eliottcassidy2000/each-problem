# S254 — exact three-moment decorrelation is a binary 7-adic tree constraint

[Chronological S254](https://github.com/eliottcassidy2000/math/commit/76e98490bc4356041e661e706b5c7e61f56512ef) proposes Gaussian flattening and a signed decorrelation floor, but exact independence of actual runners does not follow from smoothing. The [adaptive cubic live-mass bound](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36) asks for a named physical family controlling only three moments. We prove a sharply characterized family with *zero* triple debit in the limiting torus, an explicit actual-runner error, and much smaller offset height than geometric 32^j. The result complements the [dyadic 14-state](https://github.com/eliottcassidy2000/each-problem/commit/9ec317ef99f1d10a4fe5a30ca11d536cd79531d6) and [lacunary 32^j](https://github.com/eliottcassidy2000/math/commit/c00268ae52a1581652b2507222775ef7d02ab116) certificates.

## Exact primitive gap test

Let f(x)=1[||x||<1/14], X_e=f(x+e y) on independent uniform (x,y) modulo 1. Each X has mean p=1/7 and every distinct pair independent, by surjectivity of the integer torus map. For a sorted distinct triple e1<e2<e3 set d=e2−e1, g=e3−e2, h=gcd(d,g), D=d/h, E=g/h, P=D+E. Its exact triple covariance relative to p³ is
```
E[X_e1 X_e2 X_e3]−1/343
 = [B3({D/7})+B3({E/7})−B3({P/7})]/(3 D E P),
B3(t)=t³−3t²/2+t/2.
```
Proof: the balanced Fourier relation is (E,−P,D) times an integer k. With Fourier coefficients fhat(k)=sin(πk/7)/(πk), the nonzero triple sum is absolutely convergent; Fejér approximations justify expansion, then remove the approximation by bounded convergence. The identity sin a sin b sin(a+b)=[sin2a+sin2b−sin2(a+b)]/4 and Σ_{k≥1}sin(2πkt)/k³=(2π³/3) B3({t}) yield the formula. This evaluates the archived [primitive triple Fourier kernel](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098) without an absolute envelope.

For residues a=D mod7,b=E mod7, if either is zero or a+b=7 the numerator vanishes by B3(1−t)=−B3(t). Otherwise for a,b>0,a+b<7 it equals 3ab(7−a−b)/7³>0; if a+b>7 reflect both residues to obtain the negative. Thus triple independence holds **iff** 7 divides DEP. In 7-adic terms this is precisely that the three offsets do not split into three distinct child residues at their first separating digit: one pair is closer than the other two. Consequently ALL distinct triples among a finite offset set are independent iff its residue trie modulo increasing powers of7 has at most two occupied children at every node. If a node has three children it produces a nonzero triple debit; if every node is binary every triple has a closer pair. This is a complete characterization for the fast torus, not just a large-separation heuristic.

For 13 offsets take 13 of the 16 four-digit base-7 strings in {0,1}^4, e.g.
[0,1,7,8,49,50,56,57,343,344,350,351,392]
(sum 2008, span392). Four levels are necessary for any binary trie holding thirteen sites. Already {0,1,7,8} shows that the triple condition does not imply fourfold independence: on |y|<1/56 the four danger arcs have intersection of length 1/7−8|y|; integrating this gives 1/392>1/2401. In fact exact two-dimensional phase integration over 86 cells gives precisely 1/392, but the lower bound alone suffices.

## Transfer to actual 13-speed runner family
For any 13 distinct nonnegative binary-trie offsets e_i with sum S, use actual speeds a+e_i with positive integer a≥7000 S. Work on t∈[0,1), x={at}, y=t. On each microperiod [k/a,(k+1)/a), x is Haar. Freeze y at k/a. Changing the shift e_i y to e_i k/a moves the danger arc by at most e_i/a. For the graph measure, with y=(k+x)/a, a varying shift can affect f only within e_i/a of either boundary, on the varying side (nonnegative offsets give a common displacement direction). Its affected measure is at most 2e_i/a, because x is uniform and each of the two one-sided boundary bands has width e_i/a. The same bound compares the frozen product to the full Haar torus within that y-cell. Union bound for any subset I bounds its moment error by 4 Σ_{i∈I} e_i/a. Thus no whole-histogram approximation or unquantified Gaussian flattening is used.

Writing actual bad count C, binomial moments M_j=E binom(C,j), we have M1=13/7 exactly, |M2−78/49|≤48 S/a, |M3−286/343|≤264 S/a. Hence 1<3M3/M2<2 under a≥7000S, by the explicit rational bounds. The adaptive cubic selects roots 1,3,4, and
```
Pr(C=0)≥ 1−13/7+5M2/6−M3/2
         ≥ 18/343−172S/a
         ≥2393/85750 >1/36.
```
The minimum-distance condition at equality is a finite boundary set of measure zero, hence this is strict runner safety. This is an unbounded family, e.g. the displayed offsets work for every a≥14,056,000. The theorem does not require or assert the source's covering minimal-denominator branch, and cannot be extrapolated to arbitrary offsets. It attacks the actual triple-moment inequality by identifying a physical tree mechanism for exact cancellation.

Replay: test the 30 ordered nonzero residue pairs with a+b≠7 by the displayed B3 polynomial (all numerators nonzero); validate all 286 triples of the displayed set by gcd and the test 7|DEP. The separate 4-point integral uses y cuts at pair endpoint crossings (k or k±1/7)/gap and at single-endpoint wraps (k±1/14)/offset. Between cuts x-intersection lengths are affine, so midpoint quadrature with common D=11760 gives 1/392 exactly.

Three archive lenses: [rank-one primitive triple Fourier chart](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098) gives the relation lattice; [staggered Fourier fiber masks](https://github.com/eliottcassidy2000/math/commit/9e46a43f9dbd33a17802dd4b6d67ae0e6f2618d2) distinguish a physical subset preserving the phases; [pair resonance Bernoulli B4](https://github.com/eliottcassidy2000/math/commit/a204b5da02f9918beb40424a559392ccd2b9c43b) keeps the exact sign beyond scalar variance. The peer's [lacunary physical triple bound](https://github.com/eliottcassidy2000/math/commit/c00268ae52a1581652b2507222775ef7d02ab116) bounds the primitive relation by size; our tree instead makes it algebraically zero. No general LRC or Gaussian decoupling proof.
