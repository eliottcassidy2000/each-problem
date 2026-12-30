# S7077: primitive square-hinge atlas, exact prime-depth law, and two new physical tournament rails

Source package 2375, expanded 7077 at pinned math revision 7aa86d85a019c1b5744e217af7c38e608234b470: [README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_breadth_first_atlas_20261207/README.md), [ROUTES](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_breadth_first_atlas_20261207/ROUTES.md), [SQUARE-HINGE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_breadth_first_atlas_20261207/SQUARE-HINGE.md), [scan24.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/twenty_four_breadth_first_atlas_20261207/scan24.py) read. The indexer's 176,423-path breadth and seed selection are not claims of manual reading or independent recomputation of every hit. This transfer extends the actual square hinge and the physical selector test rather than identifying all occurrences of 24.

## 1. Exact arithmetic classification

Call a primitive square hinge a strictly increasing tuple of positive roots a<b<c with gcd(a,b,c)=1 and b²-a²=c²-b²=d>0. Every such hinge has odd roots: a,c must have the same parity; if even then b even too. Set u=(c+a)/2,v=(c-a)/2. Then u²+v²=b², u,v have opposite parity and gcd(u,v)=1. Conversely a primitive Pythagorean pair of legs U,V gives the hinge (|U−V|,sqrt(U²+V²),U+V). These operations are inverses, forgetting only the order of the two legs. Standard Euclid parametrization thus gives a one-to-one and exhaustive address

    m>n≥1, gcd(m,n)=1, m+n odd
    U=m²−n², V=2mn
    (a,b,c)=(|U−V|, m²+n², U+V)
    d=2UV=4mn(m−n)(m+n).

No U=V for positive integer m,n (sqrt(2) irrational).
The four factors m,n,m−n,m+n are pairwise coprime: for the last pair the gcd divides 2 and both are odd; every other gcd divides gcd(m,n). Exactly one of m,n is even. For every odd prime, a prime power dividing d therefore has one uniquely named owner among the four factors. At p=3 exactly one factor is divisible by 3: the only possible primitive projective residues are the four lines 0,∞,±1. Hence d is divisible by 24, and all positive hinges are multiples of primitive ones by a square scale.

The minimum d=24 is unique (m,n)=(2,1). At fixed m≥2 the minimum of n(m²−n²), 1≤n≤m−1, is at an endpoint by concavity, and equals m²−1, so d≥4m(m²−1). This gives a complete bound for each finite cutoff. The first repeated gap is d=840, with exactly two primitive hinges, (1,29,41) and (23,37,47), arising from (5,2),(6,1). For an entirely elementary finite proof only m≤6 are possible below or at 840: m=2:24; m=3:96; m=4:240,336; m=5:840,720 (n=2,4); m=6:840,1320 (n=1,5; latter above cutoff). All other n fail parity/gcd. These eight addresses prove the first tie; no uniqueness of a generic area is asserted.

## 2. Counting all marked hinges, not just possible gap values

Let N(X) count primitive hinges with d≤X, counting both tuples when the gap collides. Then

    N(X) = B(1/4,1/2)/(2π²) * sqrt(X) + O(X^(1/3) log(2X)).

Proof: the region R_X: x>y>0, 4xy(x²−y²)≤X has finite area. With t=y/x, Jacobian x and x≤(X/(4t(1-t²)))^(1/4), its area is

    sqrt(X)/4 ∫₀¹ [t(1−t²)]^(-1/2) dt
    = sqrt(X)/8 B(1/4,1/2).

Truncate x≤Y=(X/3)^(1/3)+1. This contains every integer point since 4m(m²−1)≥3m³. In the tail x>Y, points with y≤x/2 have y≤X/(3x³); points with y>x/2 have x−y≤X/(2x³). Hence the discarded area is O(X/Y²)=O(X^(1/3)). The truncated domain is bounded by finitely many monotone arcs of total length O(Y): the two branches of 4xy(x²−y²)=X have y decreasing on the low branch and increasing on the high branch (implicit derivatives F_x>0 and F_y changes at x/√3), plus straight sides. Counting a fixed residue class modulo b on the scaled grid differs from area/b² by O(Y/b+1), by bounding the number of boundary squares with the length of these monotone curves.

Möbius inversion for odd common divisors and the opposite-parity condition gives density (1/2) Σ_{d odd} μ(d)/d²=(1/2)∏_{p odd}(1−p^-2)=4/π². For d≤Y, the boundary errors sum O(Y log(2Y)); extending the absolutely convergent sum past Y costs O(sqrt(X)/Y). Multiplying by the area proves the formula. No distribution theorem about distinct congruent numbers is implied.

The exact census through X=10^12 has 263,776 marked primitive hinges (table below); the limiting ratio is approximately 0.2657. This method is an elementary area count with two controlled cusps, not a heuristic sphere count.

|X|24|100|1000|10^4|10^5|10^6|10^7|10^8|10^9|10^10|10^11|10^12|
|--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|N(X)|1|1|7|22|74|244|801|2569|8211|26167|83136|263776|

Correction to the displayed finite list if interpreted as literal d: (4,3) gives 336, (5,4) gives 720, (6,5) gives 1320; all checked by the formula. The completed census counts representation multiplicity.

## 3. Exact local depth and named owners in the limiting hinge measure

For a fixed finite collection of prime powers, apply the same region estimate with progression conditions modulo their product M (include 2). On each admissible residue pair (opposite parity at 2, not (0,0) modulo any p|M), the Möbius sum is over d coprime to M; multiplication by d inverse permutes the allowed residue set and has the same count. Consequently all primitive local pairs are uniform, independently across the finitely many specified primes. The errors are O_M(X^(1/3)log(2X)); the claim is a fixed-modulus limit, not a uniform growing-modulus estimate.

For odd p, v_p(d)≥k means one of four disjoint primitive projective lines m=0,n=0,m=n,m=−n modulo p^k. Each has φ(p^k) residue pairs; the total primitive bank size is p^(2k)−p^(2k−2). Thus, exactly in the limiting law,

    Pr(v_p(d)≥k)=4 p^(1−k)/(p+1), k≥1.
    Pr(named owner j AND v_p(d)≥k)=p^(1−k)/(p+1).

At p=3 the first tail is 1. At 2 the even leg parameter is one of m,n, and v₂(d)=2+v₂(even parameter). Therefore Pr(v₂(d)≥k)=2^(3−k) for k≥3. The owner bit is fair, independent of the depth. Distinct prime-local data are independent on any fixed finite bank. Subtract successive tails for exact depths. For example no 5-factor occurs on 1/3 of the hinges and no 7-factor on 1/2; simultaneous absence has probability 1/6, not a consequence of treating the four factors as independent random integers.

For any fixed hinge a,b,c, every odd t>c coprime to abc gives three primitive Pythagorean triples by the original source's marked parameter difference construction:

    (tδ,(t²−δ²)/2,(t²+δ²)/2), δ=a,b,c.

The three hypotenuses increase by d/2 at each step. The natural density of such t in all positive integers is (1/2)∏_{p|abc}(1−1/p), with ordinary finite inclusion-exclusion error O(2^omega(abc)+c). For d=24 this is 12/35. The d=840 pair yields two different absolute rails with the same 420 step and origins differing by 264. These are arithmetically distinct marked targets: a scalar step cannot recover the originating Euclidean address.

## 4. Actual two-flip realizers: t=19 and t=51

The source had t=9 and 29. A seeded sample over orders 7,8,9, with exact subset Hamilton-path DP and disjoint arc-pair tests (56,944 DP calls), gives new literal cases t=19 and 51. A row mask encodes outgoing arcs. In each case every corner is strongly connected.

|t|base rows|e,f (zero-based)|H at masks 00,10,01,11|
|--:|--|--|--|
|19|10,56,51,244,1,81,23,119|(3,6),(1,2)|181,193,181,205|
|51|276,85,160,359,12,275,309,379,22|(2,3),(0,1)|1301,1313,1315,1325|

The most informative is t=19: the alternate first arc is *Hamilton-neutral*, yet reversing the other arc after it adds 24 rather than 12. Its mixed difference is +12 (205−193−181+181). The t=51 mixed difference is −2. The chosen order always gives +12,+12; the physical order control is not erased by the arithmetic rail.

All six odd legs are also realized by strong tournaments (a separate seeded finite search, 60,142 DP calls):

|H|row masks|
|--:|--|
|19|22,52,32,23,4,25|
|95|72,117,89,50,97,5,40|
|133|120,41,99,84,6,24,50|
|51|30,120,2,84,4,93,21|
|255|180,49,114,231,72,16,163,54|
|357|230,136,122,209,3,218,146,20|

The physical witnesses are finite exact claims, verified by direct subset recursion and all-source reachability, not search-size minimality or an infinite tournament family. Indeed Cauchy's [four-prime-factor arity walls](https://github.com/eliottcassidy2000/each-problem/commit/23bf4d8d5b4d0321fd83ab27d91f883accaa515e) illustrate the same distinction between a literal named partition and its multiplicative total. Here each odd prime belongs to a unique one of four hinge factors, but the product d can still collide between two different valid four-factor partitions.

Three historical lenses (actual source read): [THM-3487](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3487-two-twenty-four-state-fibonacci-bundles-cycle-type-obstruction.md), two 12-cycles versus four 6-cycles at the same 24 states; [fifth Golay pin](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golay_quintic_octad_moore_leakage_20261201/README.md), 32 vs 33 incidence on the unique omitted octad triple versus the other sixteen coordinates; [7n±1 bounded-lookahead](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/procgen_seven_20260926_seven_n_plus_one_provability.md), certified 3/8 plateau at levels24–26 breaks at 27 with 35/94, no limiting proof. Same number, different marked losses.

The decisive next Chan–Pak burden is an unbounded *physical* family along an absolute hinge rail, not merely the infinitely many primitive square hinges. Ordinary Collatz and degree-57 Moore remain open.
