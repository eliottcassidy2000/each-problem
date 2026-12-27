# The first q-fugacity hole and the exact first polynomial collision
Archive pass 953; source: [Kind-Pasteur 2026-03-21 S18d](https://github.com/eliottcassidy2000/math/commit/445ed1ecc26be02acd64a7c3e5e53a1d009704e7). All orders unless explicitly bounded.

Use the **actual directed odd cycles**, up to cyclic rotation, not merely their vertex supports. Write P_T(x)=sum_k a_k x^k for disjoint cycle packings, a_0=1. Then H=P_T(2). This convention matters in the archived code: it stops after the first cycle on each support, so its printed H=13 and H=15 rows need not agree with its P(2). For true cycles, the polynomial profiles at order 5 are exactly 1+c x for c=0,1,2,4,5,6,7. In particular q=4 yields 1,5,9,17,21,25,29 there. Independently of that bug, for integer q the congruence P(q)=1 mod q follows solely from a_0=1. Universal oddness (over all tournaments, or any fixed order >=3) is equivalent to q even: a directed triangle with transitive singleton padding disproves it for odd q. It holds for both support and actual-cycle conventions.

## 1. Global first hole for every positive integer alphabet q>=2
All evaluations lie on the lattice 1+q Z_{≥0}. The first missing point on that lattice, over tournaments of *arbitrary* order, is 1+3q.

Proof: 1,1+q,1+2q occur via a transitive board, a directed triangle, and a strong 4-board. A nonlinear polynomial contributes at least a_1>=2 and a_2>=1, hence (P(q)-1)/q>=2+q>=4. A linear polynomial with a_1=3 cannot exist: the SCC decomposition makes P a product; a nontrivial SCC of size at least 5 contains at least three directed triangles and one directed 5-cycle. The only remaining strong nontrivial components have sizes 3 or 4, with exactly 1 or 2 cycles respectively. If there is more than one, the polynomial is nonlinear. Thus 1+3q is impossible. For q=1 the same value 4 is realized by two ordinal directed triangles; it is not a global hole.

The elementary strong-tournament counting facts used here: start with a directed triangle. To extend a directed k-cycle, insert a mixed outside vertex if one exists. Otherwise every outside vertex either dominates or is dominated by the cycle; strong connectivity supplies an arc from the dominated set to the dominating set (if either set is absent, strong connectivity fails). Replace two consecutive cycle arcs by the three-arc route through those two vertices, obtaining length k+1. This proves pancyclicity. Starting from any specified vertex is possible because its in- and out-neighbors must meet a triangle in a strong tournament; when replacing two arcs choose their middle vertex not the specified one. Thus c_l>=ceil(n/l) for each l>=3. Also c_3>=n-2: delete a vertex leaving a strong (n-1)-subtournament, available by pancyclicity; the deleted vertex has both signs to the strong core, hence lies on a triangle involving two core vertices. Induct. These arguments give a_1>=n-2+sum_{odd l=5..n}ceil(n/l); at n>=9 this is at least 12. A degree-one polynomial is hereditary on induced subsets, and any larger strong board contains a strong induced 8-board.

## 2. First collision of *distinct polynomials*, not distinct tournaments
Define C(q) as the least common value P(q)=Q(q) of distinct realizable packing polynomials (unbounded order, q>=1). Different tournaments with the identical polynomial are not counted.

**Lower bound and equality criterion.** C(q)>=(1+q)^2, with equality iff the degree-one polynomial 1+(q+2)x occurs. Below that value there are no nonlinear polynomials, and distinct linear polynomials have distinct values. At equality a nonlinear polynomial must have a_1=2, a_2=1 and all higher coefficients zero; it is (1+x)^2, realized by two ordinal triangle components. The only other candidate is the stated linear polynomial. This criterion is exact even for q=1.

**Infinite sharp family.** Reverse the extreme arc of a transitive tournament on n>=3 vertices. Every cycle uses that same reversed arc and its two endpoints; its other vertices are a nonempty ascending subset of interior vertices. It is odd iff the interior subset has odd size. Hence P=1+2^{n-3}x. Consequently C(2^j-2)=(2^j-1)^2 for every j>=2. These collisions are not merely modular. The two boards can be padded by transitive singleton SCCs to the same order. For q=2,3,4,5,6,7,9 the equality criterion also holds (named witnesses below).

**Exceptional alphabets.** C(1)=6: below 6, the only nonlinear value is 4 from (1+x)^2; the value 5 comes only from 1+4x. Indeed if a_1<=3, the SCC alternatives above leave (1+x)^2, (1+x)(1+2x), or (1+x)^3 as the only nonlinear possibilities. At 6 compare (1+x)(1+2x) with 1+5x.

**C(8)=153, and the first collision is already triple.** Below 153 write P(8)=1+8k, k<19. If degree >=3 then it has at least 3 individual cycles and at least 3 pairs, so k>=3+8*3+64>19. Degree two with a_2>=2 cannot have k<19, since a_1>=3 when a_2>=2. If a_2=1 then a_1<=10. The only disconnected nonlinear possibility with a_2=1 is a pair of singleton-cycle SCCs. By the elementary bound above and the finite strong census below, a_1 is exactly one of 2,6,9. Thus the nonlinear k below 19 are 10,14,17. None occurs as a linear coefficient: the global linear coefficients <=18 are precisely
0,1,2,4,5,6,7,8,9,11,12,13,15,16,18.
The census suffices globally because no strong 8-board has a linear coefficient <=21, and every larger strong board has a strong 8-subboard; disconnected degree-one boards have only one nontrivial SCC. At k=19 there are three distinct polynomials:
1+19x; 1+11x+x^2; (1+x)(1+2x)=1+3x+2x^2.
Each gives 153 at q=8. This is an integer carry phenomenon involving actual pair packing, unlike equality of residues alone.

The exact C(q) for q=1..9 is 6,9,16,25,36,49,64,153,100. The usual lower-bound square is attained except at 1 and 8. No general classification of all linear coefficients is claimed.

## 3. Finite certificate; row bit masks
Bit j of row i denotes i->j. Linear witnesses for coefficients 1,2,4,5,6,7,8,9,11,12,13,15,16,18,19 respectively:
{"1":[4,1,2],"2":[8,1,3,6],"4":[16,1,3,7,14],"5":[24,1,3,6,14],"6":[18,8,3,5,14],"7":[16,9,3,5,14],"8":[32,1,3,7,15,30],"9":[40,1,3,6,15,30],"11":[48,1,3,7,14,30],"12":[50,8,3,5,14,30],"13":[68,1,2,7,15,31,62],"15":[84,1,2,7,14,31,62],"16":[48,9,3,5,14,30],"18":[88,1,3,6,14,31,62],"19":[80,1,3,7,14,31,62]}
The polynomial 1+11x+x^2 has rows [32,9,3,5,15,30]; the two other degree-two witnesses with a_1<=10 are [38,8,2,5,15,30] (6,1) and [34,8,3,5,15,30] (9,1).

Exhaustive strong isomorphism classes n=3..7: 1,1,6,35,353 (all classes 2,4,12,56,456). Linear coefficients <=18 by strong order:
3: 1; 4: 2; 5: 4,5,6,7; 6: 7,8,9,11,12,16; 7: 12,13,15,16,18.
At n=3,4,5,7 there are no strong (a_1<=10,a_2=1) profiles; n=6 has exactly (6,1),(9,1).
An independent extension check of all 456 order-7 reps by every one of 128 apex words gives 58,368 boards, 50,668 strong. Among strong extensions with a_1<=21, the complete (a_1,a_2):multiplicity list is
[["12,8",12],["14,6",20],["15,5",32],["16,4",8],["18,10",24],["18,2",20],["18,4",20],["18,7",20],["20,1",12],["20,8",20],["21,4",36]].
None is linear or has a_1<=10. At n=8, a_3=0. A separate check of 6,880 order-8 reps gives min linear coefficient 22, realized by [128,1,3,7,143,159,63,78].

Reproduction algorithm (integer only):
* For n<=7, sweep all bit masks on unordered pairs, skipping masks already marked by the orbit of an earlier representative. Mark all n! permutations of each newly found representative; compute forward reachability and reverse reachability to detect strong boards.
* For each representative, enumerate closed directed simple paths by choosing the smallest vertex s, DFS via unused vertices >s, and count whenever odd path length >=3 and the terminal vertex points to s. Increment C[vertex-mask] once per such path; this counts different directed cycles on one support separately.
* a_1=sum C[S]; a_2=sum_{S<U, S & U=0} C[S]C[U]. For n<=8, higher coefficients vanish. Append each binary apex word to each order-7 rep, computing the same quantities; classify only strong boards meeting the indicated cutoff. This covers every 8-board by deleting the apex and relabeling the child.
* For each named witness, the identical recurrence verifies its two coefficients. The original archive's support-collapse computation would not give this certificate.

## 4. Guardrails and wider connections
The source's claim that P(tau) captures a universal 92% (tau the tribonacci root) also fails even with the corrected cycle convention. The ordinal join of r directed triangles has P(x)=(1+x)^r, hence P(tau)/H=((1+tau)/3)^r tends to zero. This is a concrete failure of a scalar evaluation to retain higher packing degrees. The identity tau+tau^{-3}=2 is true algebraically, not by itself a proof of OCF or of a unique universal alphabet for all comparison structures. The score code has an independent parity meaning, as shown by [pass 952](https://github.com/eliottcassidy2000/each-problem/commit/a9ad6f50b1985f711d3e0a414da1277b5750562b).

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The first asks for actual holes rather than CRT surjectivity; the second separates an evaluation from its underlying coefficients; the third distinguishes the binary geometric family 2^j-2 from the exceptional integer carry at 8. Hadamard's adjacent odd-count central-pair work addresses scalar steering, whereas this result shows precisely when two different higher packing profiles first alias at a chosen integer evaluation. It does not solve scalar coverage or Chan–Pak.

Searched canonical each-problem, abstract-structures, numerology and translations for first-collision/fugacity/tribonacci/partition function; no matching indexed result identified. Math is source only.
