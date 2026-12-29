# Klein S55: exact antipodal radius-two transfer, and the composite-fiber correction

Named chronological transfer 351, index 2633, source [Klein S55](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3). Scope: exact finite-modulus characterization; not the Lonely Runner conjecture or global equivariant degree.

## 1. The missing nonunit fiber

Write d_D(x)=min(x mod D, -x mod D), with values in [0,floor(D/2)]. For odd D and any integer speed s, put g=gcd(s,D). The exact number of nonzero antipodal address pairs a with d_D(sa)≤r is

    (g-1)/2 + g floor(r/g),  0≤r≤(D-1)/2.

Indeed multiplication by s has g preimages of each element of g Z/D. Exactly g−1 nonzero addresses map to zero; each of the 2 floor(r/g) nonzero target values has g preimages. Pair by a↔−a. The archived bound ≤r is correct for units but not arbitrary nonunits: r=0,D=9,s=3 already gives one nonzero pair. Parity itself holds. At even D, the extra fixed address D/2 survives exactly when all speeds are odd and r<D/2.

Stratify all nonzero a by d=D/gcd(a,D); then a/D=b/d with b a unit mod d, and the local threshold is floor(rd/D). This is an exact disjoint reduction, not a CRT-independent approximation. A speed divisible by d blocks the entire primitive d-layer. Otherwise, for radius 0 every unit address survives; for radius 1 or 2 at odd d, nonunit speeds cannot block any unit address. More generally if g=gcd(s,d)<d, the map on unit addresses surjects onto units modulo d/g with constant fiber φ(d)/φ(d/g). The number blocked is φ(d)/(2φ(d/g)) times the count of unit residues modulo d/g at circular distance ≤floor(r/g). Here d odd and d/g>1, so the target units pair without fixed points.

## 2. Radius two is exactly a cyclic local language

Fix odd d≥3, no speed divisible by d, and G=(Z/d)^×/{±1}. Let A⊂G be the occupied unit speed classes (duplicates collapsed). A primitive address a is uncovered at radius 2 iff its inverse class b=a^-1 has both b and 2b absent from A. Thus the set of holes is in bijection with the adjacent 00 pairs of a binary word along each orbit of multiplication by 2. This is a local test retaining the physical address, not an orbit-total surrogate.

Let L be the order of [2] in G, c=φ(d)/(2L). Every orbit has L sites. For one cycle with k occupied sites the minimum hole count is max(0,L−2k), attained by separating occupied sites whenever k≤L/2, or separating unoccupied sites when k≥L/2. It also holds for L=1 (a loop). Thus full coverage is possible with exactly c ceil(L/2) distinct classes at minimum, and at any k≥ that minimum up to |G|. More precisely each cycle must have at least ceil(L/2) occupied sites and *no adjacent missing pair*. At fixed k total over G the minimum is obtained by distributing the k marks to minimize Σmax(0,L−2k_i): for even L this is max(0,cL−2k); for odd L, let h=floor(L/2). For k≤ch it is cL−2k, for ch≤k≤c(h+1) it is c(h+1)−k, then zero. These formulas follow by first buying all available two-hole reductions, then one-hole reductions.

Define T(x,y)=[[y,x],[1,x]], with row/column indexed by 0,1. Transition a→b contributes x^b y^{1[a=b=0]}. The entire joint histogram of occupied classes and uncovered antipodal pairs is

    (tr(T(x,y)^L))^c.

Proof: expand the trace as all labeled periodic words, and multiply independent orbit polynomials. In particular the one-cycle zero-hole coefficient for k occupied sites, j=L−k missing sites, is 1 if j=0; L binom(k,j)/k if 1≤j≤k; zero otherwise. Mark one of the k occupied sites, read the k intervening gaps (each must be length 0 or 1), then remove the mark. For L=1 this gives only the all-occupied cover. At an odd prime all nonzero addresses are units, but for composite moduli keep the denominator-layer correction in §1.

A hole certifies M(S)≥3/d for the original continuous runner problem. Thus at d<3n it excludes M(S)≤1/n. The missing step is to force an actual adjacent hole at some modulus (or another radius); an abstract optimal mask can always be populated independently of the physical speeds. No claim of a uniform radius-two localization.

## 3. The signed deck is not read by the histogram

The lift of each cycle to actual units has two L-cycles if 2^L≡+1 (mod d), and one 2L-cycle if 2^L≡−1 (mod d). This follows by following a unit around the quotient, and records the sign before folding. For d=7 and d=9 both primitive quotients have c=1,L=3, but opposite lifts: 2^3≡1 mod7, ≡−1 mod9. Their entire radius-two primitive mask histograms agree, although their deck holonomies differ. This is an explicit small control for any attempt to infer global signed degree from the unsigned cover polynomial.

## 4. Replay and fresh mechanism provenance

Exact JS integer replay: 62,918 literal subset tests (odd d=3..39, φ(d)/2≤15), 139 comparisons of cycle cover coefficients, and 850 strict failures of the archive's naive ≤r upper bound in the composite parameter bank d=3..51, s=1..d−1, r=0..(d−1)/2. Reproduce by folding each unit to min(a,d−a), partitioning by successive doubling, scanning all subsets and comparing the count of unit a for which every chosen s has d_d(as)>2 to the number of consecutive unoccupied orbit slots. For the coefficient check enumerate all binary cycle words for the first orbit at each d with L≤16, tabulate by weight and zero-zero pairs, and compare the y^0 coefficients above. For the nonunit bank count the literal addresses 1..(d−1)/2 blocked by s, then compare with §1.

Three archive lenses: [S55 antipodal quotient](https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3); [Opus S595 common two-block slack](https://github.com/eliottcassidy2000/math/commit/dfe87e7d3847381ffa9ea2f32ec7775f455c32d0), retaining shared coordinates before eliminating a variable; [Klein S263 scale-stable odd subfamily](https://github.com/eliottcassidy2000/math/commit/785111d4cf8ee25e8154b757510e396426cbaf2c), where composite screens force a separate unit/nonunit read. Peer bridge: [Littlewood's literal delimiter first-hit transducer](https://github.com/eliottcassidy2000/each-problem/commit/169c9763f4856265b77b295dcf6c1f37aaaab0d0) similarly preserves tagged starts before aggregation, here cycling rather than using an initial state. [Ramanujan's icosahedral double cover](https://github.com/eliottcassidy2000/each-problem/commit/08b655b950c93fb58f5d99dea56e2c6c9783514c) motivates the concrete §3 sign-versus-quotient distinction; it is not a claim of common automorphism group.

Next: at radius three, multiplication by 2 and 3 create a two-generator local constraint on unit layers (if 3∤d); if 3|d, the nonunit fiber of 3 must be handled separately. Seek a sharp physical bound on missing triples rather than a scalar count.
