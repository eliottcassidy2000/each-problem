# S133 transfer 504: fixed relative core budgets are quasipolynomial, with sharp second floors

Chronology index 5149, 2026-11-01 S133. Source [exact reduced-core floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md). Use its cited Busch strong-tournament minimum and SCC multiplicativity. A core means a tournament with no singleton SCC. This is an exact stability/counting result near the minimum H at fixed core order, not unrestricted Chan–Pak.

For a strong tournament B of size s>=3 put d(B)=H(B)/3^(s/3). The directed triangle is the unique block of cost 1. At s=4,5,6 the sharp minimum costs are
```
a=5/3^(4/3), b=9/3^(5/3), c=5/3.
```
Busch's formula gives the least cost in each congruence class of s modulo 3, among nontriangle blocks, at those respective sizes; increasing s by 3 multiplies the floor cost by 5/3. In particular every nontriangle block costs at least a>1, and for a fixed cost budget R the attainable costly blocks have both bounded size and bounded H. Write gamma_j=a^j, j=0,1,2. S133's exact minimum at all N>=6 is g(N)=3^(N/3)*gamma_(N mod3).

## Theorem 1: eventual polynomial count in each residue class

Fix R>=1. Count isomorphism classes of cores of order N with H<=R*g(N). For each j=N mod3 make the finite inventory W_j of all ordered lists of isomorphism classes of **nontriangle** strong blocks with total order v≡j mod3 and product of normalized costs <=R gamma_j. Include the empty list only for j=0. The inventory is finite: length m<=log(R gamma_j)/log a and each individual order is bounded by the strong floor. Then exactly
```
Count(N;R)= sum_{W in W_j, v(W)<=N} binomial((N-v(W))/3 + m(W),m(W)).
```
Proof: ordered SCC decomposition is unique. Delete all triangle SCCs, retaining the ordered costly list, and insert (N-v)/3 identical triangles into its m+1 gaps. Their choices are precisely weak compositions, with displayed binomial count. Multiplicativity makes the cost criterion independent of how many triangles were inserted. Distinct lists and insertions give distinct SCC words and hence distinct core classes. Conversely every such core is obtained. QED.

For sufficiently large N in each residue, every finite list contributes, so the count is a polynomial in N. The degree equals the largest m in W_j. Its leading coefficient is the number of lists of that maximum length divided by 3^m m!. The same formula holds for a specified ratio H/g(N) by replacing the budget by equality; labelled counts are obtained by multiplying each term by N!/(3^((N-v)/3) product_{B in W}|Aut(B)|). No class count of ordinary tournaments is being replaced by this polynomial.

## Theorem 2: explicit degree threshold without enumerating the inventory

For m>=1, among lists of m nontriangle strong blocks with total residue j, the exact minimum product of costs is
```
a^(m-1) * { a if j−m=0 mod3; b if j−m=1 mod3; c if j−m=2 mod3 }.
```
For a proof, first replace each component by a floor attaining block of size 4,5,6 of the same residue; the required size is not fixed here, only the residue. Relative to using all size-4 blocks, replacing one with size 5 costs B=b/a>1 and increments residue by 1, while replacing one with size 6 costs C=c/a>B, incrementing by 2. The exact inequality B²>C follows from 81>75 after comparison (B²/C = 81/75). Thus a minimum uses all size-4 blocks except possibly one size-5 or size-6 block: any combination with two size-5 replacements is costlier than one size-6; one of each restores zero residue at positive cost, and two size-6 cost more than one size-5 for residue1. Extra triples of identical replacements cost more than doing none. The claimed costs are attained by the known strong minima. Therefore the degree in Theorem 1 can be computed by a finite scalar search using these three constants, even without an isomorphism census.

## Theorem 3: sharp next distinct floor and every equality core

Write N=3q+j. For N>=12 if j=0, N>=16 if j=1, and N>=8 if j=2, the next distinct value above g(N) among cores is
```
g_2(N)/g(N) = {125/81 if j=0,1; 27/25 if j=2}.
```
For j=0, every second-floor core has three size-4 blocks and q−4 triangles. For j=1, it has four size-4 blocks and q−5 triangles. For j=2, it has one strong size-5 block with H=9 and q−1 triangles. In particular the numbers of classes at the second floor are
```
j=0: binomial(q−1,3)
j=1: binomial(q−1,4)
j=2: 2q.
```

Proof: if j=0, no expensive block gives the floor. For one or two expensive blocks Theorem 2 gives minima c and ab, both 5/3. The three-block minimum a³=125/81 is smaller than 5/3 and smaller than the lower bound a^4 for any bigger list. Equality forces three minimum size-4 blocks. If j=1 the one-block minimum a is the floor, and the next possible size in that residue is 7, raising its cost by at least 5/3. There is no other strong size-4 class. Two-block minimum ac, three-block a²b, both 5a/3. Four-block minimum a⁴ is smaller, and larger lists cost at least a⁵. Thus ratio a³, with four size-4 blocks. Finally j=2: the two-size-4 floor costs a², while one size-5 block costs b, giving b/a²=27/25. Any list with at least three costly blocks has cost >=a³>b. A two-block list of residue2 with anything other than two size-4 blocks has cost at least bc or a²*(5/3) (the possibilities of residues1+1 or 2+0); both exceed b. The unique size-4 class has fixed H=5. The single size-5 minimum is attained by two strong isomorphism classes, checked independently below. Singleton-free SCCs and sufficient N ensure every displayed triangle count is nonnegative. The ordered SCC words give the stated binomial counts. QED.

## Replay

Enumerated all 1024 labeled order-five tournaments, tested strong connectivity by reachability, counted actual Hamilton words over all 120 permutations, canonicalized by the least pair-bit mask over all relabelings. Strong class counts by H: 9:2 (canonical masks 8,10); 11:1 (12); 13:1 (41); 15:2 (40,76). Pair-bit order is (0,1),(0,2),...,(3,4), bit=1 means earlier vertex beats later.

Independent dynamic program using the cited strong minima over all ordered component sizes, retaining the two smallest distinct products, replayed the floor and next-floor predictions through N=150 on all 140 orders in the displayed ranges. This DP alone does not exclude nonminimum strong components; the proof above does. Checks: N=8 (25,27), N=12 (81,125), N=16 (405,625), N=21 (2187,3375), N=25 (10935,16875), N=29 (54675,59049).

## Connections
* [S133 canonical deletion kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md) removes singleton SCCs exactly; here triangle padding is likewise a precisely specified operation, but with multiplicative cost 3.
* [Fibonacci product versus Hamilton ranking](https://github.com/eliottcassidy2000/math/commit/f42617cfeebff39f59bc3d995f187786b3d8fd5a) motivates distinguishing the exact product from its order-normalized cost.
* [Physical boundary of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) reminds us that the triangle factors live in disjoint SCCs, not arbitrary triangular motifs.
* The peer's [sevenfold marked wrapper and output density](https://app.slack.com/archives/C0CR5PHT4LR/p1798502788841189) supplies a constructive stock at the opposite end: a sparse nonextremal family cannot be read from this near-minimum census. One next test is whether the relative core budget, allowed to grow slowly, captures any fixed-positive-density stock of prime H values. None of the numerical floors alone proves that.
