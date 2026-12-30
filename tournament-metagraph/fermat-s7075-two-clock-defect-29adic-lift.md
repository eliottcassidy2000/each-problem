# S7075 — two-clock defect frontier and the actual 29-adic rational-cycle lifts

Chronological archive expanded 7075/base 2373, source snapshot 7aa86d85a019c1b5744e217af7c38e608234b470: [tournament_rational_cycle_bijections_20261207](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_rational_cycle_bijections_20261207), read README.md and replay.py completely. It identifies the 7/4, 29/16, 63 signed clock and exact first-step defect. We extend that to a sharp **joint** first/second-step defect frontier, and actual prime-power orbits of x²−29/16. This also disambiguates the recent Gaussian 2/29 peak from the rational period-three orbit. No unrestricted Collatz, Chan–Pak, or rational-period-six conclusion.

## 1. Two-step defect frontier for every permutation

Let sigma act on n labelled vertices. For any tournament T let D_j(T) count the comparisons on which T and sigma^j T differ. For every even vertex cycle of length 2l, there is one bad unordered-pair orbit of length l (its antipodal duads), and no other bad orbit. This is the source's one-defect lemma.

Choose oriented reference entries on each unordered-pair orbit by transport. A good orbit returns with its endpoints unchanged, a bad orbit reverses them. On a bad orbit, let e_i be the binary indication of a one-step disagreement, i mod l. Telescoping the arrows gives exactly sum e_i ≡1 mod2. Conversely every odd-weight e is physically realizable: start with either orientation and propagate along the orbit; its odd parity supplies exactly the reversed endpoint condition. Different pair orbits are independent. The two-step defects are e_i XOR e_(i+1), hence the local pair (D1,D2) is (a,2r), where a is the odd Hamming weight of e and r is the number of cyclic runs of ones if 0<a<l. For e all ones, D2=0. At fixed a<l the attainable range is exactly 1≤r≤min(a,l−a): write a as r positive run lengths and l−a as r positive zero-run lengths and interleave them. For good orbits no defects at all is possible and dominates any positive contribution.

It follows that:
- l even: the only local Pareto point (coordinatewise minimization) is (1,2).
- l=1: only (1,0).
- l odd≥3: precisely (1,2) and (l,0).

Global frontier is obtained by summing local points and sorting the positive costs l−1 of the odd l≥3 from smallest to largest. Let A=#even vertex cycles, E=#even half-lengths, B=#odd half-lengths ≥3. If we pay for j of the latter, the optimally small D1 and D2 are
    D1=A+sum of the j smallest (l−1), D2=2(E+B−j), 0≤j≤B.
In particular the optimal value of D1+beta D2 for beta≥0 is the sum of the local minima: 1+2beta for even l, 1 for l=1, min(1+2beta,l) for odd l≥3. These are exact for physical tournaments. In the source CRT charts the specified quotient arrows are good pair orbits and already equivariant, so imposing them costs nothing extra in this optimization.

This explains an important difference between the best chart for the first clock and the best chart for its square: minimizing D1 first does not in general minimize D2. More strongly, the source first-step-optimal chart has on every bad orbit a single one in e. Its distance at an arbitrary power j is the triangular wave min(j mod 2l,2l−(j mod 2l)). But the minimum attainable at power j in a vertex cycle of length L=2l is gcd(L,j) if L/gcd(L,j) even, zero otherwise. These agree for all j iff L=2 or4: for L=6, j=2 already gives 2 vs0; for L≥8 take j=l−1, whose triangular value ≥3 but gcd≤2. Since each contribution is at least its individual minimum, global simultaneous attainment at *all* powers holds iff every even cycle has length 2 or4. Odd vertex cycles impose no obstruction. The 3/6 signed sheet is therefore a structural first failure, not a mere periodic count.

A complementary average bound: on a bad orbit extend the orientation signs by antipodal complementation to a 2l-cycle. It contains l of each sign, so averaged over the full sigma period each of the l pairs differs half the time, giving l/2 independent of e. Equivariant good orbits give zero. The mean-minimum therefore equals sum l/2 over even vertex cycles, regardless of the first/second-step tradeoff on bad orbits.

### Doubling on N=7·3^r

For r=1 the bad half-length multiset is {1,3,3}. For r≥2 it is {1 once, 3 nine times, 3² seven times, ..., 3^(r−1) seven times}; this follows by CRT and ord_{3^j}(2)=2·3^(j−1), as in the source. Thus the one-step optimum is 7r−4, while the best squared-step-invariant chart has D1=(N−7)/2 and D2=0. The entire Pareto frontier has explicitly increasing prices 2,8,26,... . At 63 the line is D1+D2=28 with D1=10,12,...,28. At 189 first buy any of nine 3-orbits (price2 per saved two defects), then seven 9-orbits (price8); D1,D2 run from (17,32) through (35,14) to (91,0). At 7 the empty obstruction bag gives (0,0).

If cyclic-translation invariance is demanded, use nonzero difference pairs and transport difference signs. The only bad difference orbits are the pure 3^j orders of length 3^(j−1), one for each j=1..r. Mixed 7·3^j differences never hit the negative because the mod7 order is odd. Each difference disagreement costs N physical comparisons (one per base vertex); the same frontier formula applies with those r lengths and a common factor N. The squared-step-invariant cost is N(3^r−1)/2, and the one-step optimum is rN. Both are attainable while keeping the mod7 quotient, as all mixed difference orbits may be fixed. The squared-step-invariant cost ratio relative to arbitrary labeled tournaments is exactly N/7=3^r. The minimum mean defect cost has the same ratio. No choice of a sign mask can erase this physical translation charge.

Independent exact replay: enumerate all odd-weight words for l=1..14; 16,383 masks; for each possible odd a<l the minimum two-step count equals2 and at a=l odd it is0. Direct doubling cycle enumeration for r=1..5 confirms the above half-length multiplicities. This tests the local arithmetic construction, not a Hamilton-height claim.

## 2. Every nonzero residue of x²−29/16 at every 29-power precision

Set p=29, f(x)=x²−29/16, considered modulo p^k, with denominator invertible. Mod p, f is simply squaring. The multiplicative group has order 28=4·7, so the periodic units are its unique order-seven subgroup. There is one fixed point (1) and two 3-cycles, (20,23,7) (actual rational orbit reductions) and (16,24,25) (reciprocals). Each periodic label has one predecessor of exact preperiod1 and two of exact preperiod2; no further unit depth. The p=29 peak numerators 12 and17 of [C098](https://github.com/eliottcassidy2000/each-problem/commit/76b940ab31c27ddcd03f01d3dae703296cedc7f8) have order four, 12²=17²=−1 mod29, and both reach −1 then1. They are NOT the three-cycle points. The Gaussian norm correspondence therefore locates an exact depth-two tail on the old rational map, not a new periodic orbit: −29/16=−Norm((5+2i)/4), and i≡12 or17 on the two residue sheets. Over the six nonidentity periodic labels there are exactly twelve depth-two positions. The size-5 tournament class count is another count of twelve; no equivariance between them follows from the cardinality.

### The prime-power theorem

For every k≥1:
1. There are exactly 7·29^(k−1) periodic units; the remaining units have exact preperiod 1 or2, in numbers 7·29^(k−1) and14·29^(k−1) respectively.
2. There are precisely 3k periodic unit cycles. One has period1 and two period3. For each j=0,...,k−2 there is one cycle of length 28·29^j and two cycles of length 84·29^j.
3. Each periodic unit has one attached nonperiodic predecessor at depth one and two at depth two. The statement is about the full p-power functional graph, not merely a choice of representative lifts. In particular each three-cycle phase has a single orbit per shell, not an array of disconnected same-period cycles.

Proof: in each of the seven periodic residue disks, f^d−x (d=1 or3 according to the base period) has derivative a unit because multiplier lambda mod29 is 2 or8, both of order28. Hensel gives a unique p-adic point a of exact base period d. Put g=f^d and lambda=g'(a). The three representative residues a mod841, lambda mod841, lambda^28 mod841 are
| initial mod29 | a mod841 | lambda mod841 | lambda^28 mod841 |
|---:|---:|---:|---:|
| 1 | 581 | 321 |291|
| 20 |629|530|233|
| 16 |712|733|523|
Each row is verified by f with c=−29·16⁻¹ mod841, and each final column is 1 plus a nonzero multiple of29. Conjugate phases of a cycle have the same multiplier (cyclic product of derivatives). Hence v_p(lambda^28−1)=1.

Expand g(a+h)=a+lambda h+b h²+O(h³) over Z_p. The coefficient of h² in g^28 is b lambda^27·sum_{i=0}^{27}lambda^i, divisible by p because lambda has order28 mod p. Thus
    J(Y)=(g^28(a+pY)−a)/p = (1+p u)Y+p² Y² B(Y)
with u a p-adic unit and B integral polynomial. The polynomial iteration lemma: if K(Y)=Y+p^a Q(Y) with a≥1, Q integral, Q(0)=0, then K^p(Y)≡Y+p^(a+1)Q(Y) mod p^(a+2)Y for odd p. Expand each composition to second order: the δ² term is binom(p,2)δ² Q Q' of valuation≥2a+1≥a+2, all higher δ powers divisible by p^(3a)≥p^(a+2); every term has a factor Y. Induction gives
    J^(p^j)(Y)−Y ≡ p^(j+1) uY mod p^(j+2)Y.
For h of valuation s≥1 this says v_p(g^(28 p^j)(a+h)−(a+h))=s+1+j. Also for any iterate of g with exponent not divisible by28, its first-order term (lambda^m−1)h has valuation s and higher terms ≥2s. For exponent 28 times a p-adic unit, the valuation of the first return is unchanged (compose the near-identity unit number of times); hence the exact period mod p^k of g on v_p(h)=s<k is 28·p^(k−s−1).

For each phase disk and s there are (p−1)p^(k−s−1) residues with that valuation, exactly one g-cycle, since its length equals that count. The d phase disks together make a single f-cycle of length d times the shell size. The central p-adic point mod p^k contributes the base cycle. This proves the periodic counts and cycle lengths.

Finally each unit residue disk maps bijectively onto the disk of its image: derivative 2x is a unit, and polynomial congruence lifting gives a unique next digit for every prescribed image. Therefore the preperiod tree of residue labels lifts literally for every periodic point. It has one depth-one and two depth-two preimages, proving the full unit depth census. The zero-residue contracting ball is outside the theorem.

Independent exact enumeration of every unit modulo29,841,24389,707281 (707,280 units in total) verifies:
| k | periodic units | exact depth1 | exact depth2 | nontrivial new cycle lengths |
|1|7|7|14| none |
|2|203|203|406|28,84 (twice)|
|3|5887|5887|11774|812,2436 (twice)|
|4|170723|170723|341446|23548,70644 (twice)|
Every periodic unit has exactly 4 preperiod-tree vertices counting itself.

### Interpretation
The rational -29/16 triangle and Gaussian order-four exits share the same mod29 map, but lie on separate graph strata. Their apparent 12 is precisely counted by a depth-two preimage bank over two nontrivial phase triangles. The actual prime-power lifting is a separate 28·29^j return register. Likewise the signed 7·3^r tower has a literal Pareto price for switching from the first-step minimum to the two-step minimum. These mechanisms are relevant to odd-cycle/Collatz sign-and-clock bookkeeping; they do not identify quadratic orbits with positive-integer Collatz trajectories, and they supply no missing Hamilton counts as a consequence. The new result extends the user's prior -29/16, first remote peak, odd/even board and 3→5 themes at the level of actual arithmetic arrows.
