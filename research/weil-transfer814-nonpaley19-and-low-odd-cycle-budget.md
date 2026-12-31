# The non-Paley doubly regular 19-tournament beats Paley; exact low-odd-cycle spectrum

Transfer 814/5415, frozen index46, kind-pasteur S21. Read the [actual source](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96), THM-029 and INV-067/068. Two source conclusions require correction: alpha1=3 is attainable when cycles occupy separate components, and prime circulant difference sets must satisfy the skew condition to define a tournament. Crucially the proposed Paley dominance *among doubly regular tournaments* is false at order 19.

## 1. A genuine counterexample to T133/INV-068
Use Brendan McKay's actual [doubly regular tournament catalogue](https://users.cecs.anu.edu.au/~bdm/data/digraphs.html): 11 (one class), 15 (two), 19 (two), 23 (37), 27 (722). Read the [11-board](https://users.cecs.anu.edu.au/~bdm/data/drtourn11.txt), [two 15-boards](https://users.cecs.anu.edu.au/~bdm/data/drtourn15.txt) and [two 19-boards](https://users.cecs.anu.edu.au/~bdm/data/drtourn19.txt) exactly; format is upper triangle row order. For each verify every degree and every common-outneighbor count (d=(n-1)/2, lambda=(n-3)/4), then count Hamilton paths by subset DP. Results:
| n | catalogue line | H | single-deletion H multiset (value:multiplicity) |
|---|---:|---:|---|
|11|1|95095|15745:11|
|15|1|198335025|24785661:7,24787179:7,24793755:1|
|15|2|198335025|24785661:7,24787179:7,24793755:1|
|19|1 (Paley)|1172695746915|117266659317:19|
|19|2 (non-Paley)|1172732961771|117263746185:1,117269527165:6,117270168697:6,117271588365:6|

The difference is +37,214,856 for the genuine non-Paley DRT at order19, so Paley does not even maximize in its own DRT shell. Construct the quadratic-residue Paley19 independently with steps {1,4,5,6,7,9,11,16,17}; direct subset DP gives 1172695746915, identifying catalogue line1 unambiguously (the two catalogue classes have different H). Replayed both catalogue boards with a separate meet-in-the-middle DP and exact BigInt accumulation. Witness masks:
- Paley-class: [1022,31804,465328,254740,317280,420552,429326,372826,110242,218310,377005,169625,206185,331349,47557,406055,182387,288147,88843]
- Non-Paley: [1022,31804,477528,381616,407392,191364,429226,369942,113226,218310,233773,206489,338149,312909,40401,399895,188531,291211,85795].

This is an independent exact computation on published catalogue data and a counterexample to the specific archive conjecture, not a claim of discovering the classification of these tournaments. The two have identical adjacency spectra by double regularity. Their directed simple-cycle counts agree at all lengths 3 through 9; the first difference is at length 10 (57,717,972 vs 57,717,666). At length 11 the non-Paley board also loses 1,908 (249,208,902 vs 249,206,994), yet wins H. Thus neither early cycle comparisons nor an asserted uniform odd-cycle superiority characterize H. At length19 the counts are 34,358,763,933 vs 34,360,693,083. The comparison also explicitly verifies the ninth-cycle equality on these two boards, not on arbitrary DRT orders.

At n15 both catalogue classes agree on EVERY simple cycle count (length 3 to 15), H, and the whole single-deletion H histogram. But the marked terminal-path count histogram splits:
- line1: 13220778:7,13221138:1,13224063:7;
- line2: 13221621:7,13222125:7,13228803:1.
The two identical scalar cycle/deletion registers therefore do not determine the endpoint read even within DRTs. The corresponding outneighbor masks are [254,3868,26056,15056,23716,29198,26930,5986,13369,20821,19049,9125,11335,18067,6539] and [254,3868,26056,15536,23236,28950,27178,5986,12889,21549,18801,9125,11335,18067,6539].

Literature correction: [Savchenko arXiv:2403.07629](https://arxiv.org/abs/2403.07629) confirms the all-DRT eighth-cycle invariance and the 39 crossover against RLT for length eight, not an assertion of odd-cycle domination at every length or H-maximality. His Conjecture A in that paper includes length9; his result applies across DRT isomorphism classes, unlike the archive's reinterpretation. This does not make a claim about the current status of that ninth-cycle conjecture beyond the cited result and this finite replay.

Replay algorithm: D[S,v]=sum_{u->v in S-v} D[S-v,u], singleton1. Test safe integer at every stored path count. Sum full endpoints for H; sum restricted full-minus-vertex endpoints for cards. Independent check: for each subset S of floor(n/2) vertices, compute D[S,v] and reverse-direction start counts E[V-S,w] by DP only through ceil(n/2); multiply and sum over arcs v->w crossing from S to V-S. Accumulate the exact safe-integer per-subset totals as BigInt, obtaining the same five H counts. For simple cycles, fix their least vertex r, initialize paths from r to a single greater neighbor, use subset endpoint DP among vertices greater than r, and close at r, accumulating by subset size. Every directed cycle is counted once. All arithmetic in the cycle and path counts remained exact below 2^53.

## 2. Prime circulant DRT uniqueness, independently of any finite census
The archive's second set {1,2,3,5,8} mod11 is not skew (3 and 8 are negatives, leaving {4,7} unrepresented); it does NOT define a tournament by the circulant difference-set prescription. In fact for p an odd prime, any circulant DRT is Paley or its converse. This is the prime cyclic case of the classical skew Hadamard difference-set uniqueness theorem (cyclic case proved in 1954; see [Ding–Yuan context](https://www.sciencedirect.com/science/article/pii/S0097316505001986)). Short proof: p must be 3 mod4. For a skew connection set S and a primitive pth root zeta, the DRT adjacency equation on the zero-sum eigenspace says s=sum_{a in S} zeta^a solves s^2+s+(p+1)/4=0. Paley's QR set and its negation give the two distinct conjugate roots. Thus for one of those sets R, sum_S zeta^a=sum_R zeta^a. The integer polynomial difference has degree <=p-1, constant coefficient zero, and is divisible by the irreducible cyclotomic polynomial 1+x+...+x^(p-1). It is therefore identically zero, and S=R. Non-Paley DRTs at prime order must be noncirculant. The actual McKay classification gives unique DRT11 even without circulant assumption; the erroneous second founder cannot supply a new maximum.

## 3. Alpha_1=3 is possible, but it has exactly two nontrivial SCC signatures
Let a(T) be total directed odd cycles, counted with multiplicity across supports. The source's structural assertion is false for nonstrong tournaments: three ordinal cyclic triples give a=3 and H=27, or the ordinal sum of C3 and the unique strong four-board gives a=3 and H=15. All cycles lie in an SCC; a adds and H multiplies. For every strong tournament on s>=3, Moon's standard minimum-cycle bound c_l>=s-l+1 for 3<=l<=s gives
  a(T)>=floor((s-1)^2/4).
For context this follows from Moon's vertex-pancyclicity ([On subtournaments of a tournament](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/5D7CCBE66AB07BB3F90F771D1CD3CD08/S0008439500052875a.pdf/on-subtournaments-of-a-tournament.pdf), 1966): induct using a strong induced (s-1)-card supplied by an (s-1)-cycle, and through its omitted vertex an l-cycle. Starting at s=l yields the lower bound; the tournament obtained by reversing the consecutive spine edges of a transitive tournament attains it at every length. (The even s summation gives m(m-1), the odd s gives m^2.)

If a=3, every nontrivial component has size3 or4 (one or two odd cycles respectively; size>=5 forces a>=4). Consequently exactly the two component signatures above, plus arbitrary singleton padding and component order, occur. No vertex-count bound was assumed. Therefore H=7 is impossible: OCF would need either three cycles and no disjoint pair, or one cycle and one disjoint pair; the latter impossible, the former two signatures have disjoint cycles and H15 or27. This is a corrected all-order cycle explanation of the known H7 gap, not a new discovery of its impossibility. Also H=21 is already known impossible: [Busch 2006 exact minimum on strong tournaments](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf/) exceeds 21 at s>=7, and the complete <=6 census excludes21; factorization into smaller SCC heights would require 7. The old source's "H=21 unachievable through n7 only" therefore understates the literature.

## 4. Exact all-order low odd-cycle budget catalogue
By the same Moon bound, a nontrivial component with a<=10 has size<=7. Exhaustive Hamilton-spine orbit scan n=3..7 (2,4,12,56,456 classes), actual SCC/path/odd-cycle counts gives these complete *strong class* multiplicities at low a (n:H repeated for distinct classes):
| a | strong component possibilities (size:H multiplicity) |
|---:|---|
|1|3:3 (1)|
|2|4:5 (1)|
|3|none|
|4|5:9 (2)|
|5|5:11 (1)|
|6|5:13 (1),6:17 (1)|
|7|5:15 (2),6:15 (2)|
|8|6:17 (1)|
|9|6:19 (2),6:23 (2),7:31 (1)|
|10|6:29 (1),7:29 (2)|

This finite library gives every (a,H) at arbitrary n for a<=10: R_0={1}, R_k=union_{(a,h) from above, a<=k} h*R_{k-a}; add singleton padding freely. Exact sets for a<=6 are {1}, {3}, {5,9}, {15,27}, {9,25,45,81}, {11,27,75,135,243}, {13,17,33,45,81,125,225,405,729}. At a=7,8,9,10 respectively the cardinalities are 11,17,23,31 and minima 15,17,19,29; maxima 3^a. Thus alpha1=10 has a sharp *strict* gap above the naive 1+2a=21 even at fixed cycle budget. All low-budget results use the physical SCC cut, not the false common-apex assertion. Reproduction: enumerate each Hamilton spine chart with fixed i->i+1; mark all masks obtained by every spanning directed path of the board. Distinct chart orbits correspond exactly to tournament classes, use two reachability closures for strong tests, DP as above and minimum-root simple odd-cycle DFS. The finite order cap is essential for the all-order catalogue.

Three archive lenses: [literal cycle supports](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [Fano chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md). Fermat's [literal Paley-seven selector obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7e76209af6db1d2f02f2c17f1eac1378429cd208) separates retaining named words from realizing a desired total; the new DRT19 result shows even identical complete adjacency spectra and short-cycle readings do not determine H. No claim that all odd values except 7,21 are attainable, nor that the 19-board is globally Hamilton maximal.
