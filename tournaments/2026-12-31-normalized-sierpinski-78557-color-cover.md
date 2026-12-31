# Actual 78557 Sierpiński tail as a normalized ternary tournament count

2026-12-31. This connects the Sierpiński target to the [ternary port path-cover formula](https://github.com/eliottcassidy2000/each-problem/commit/46cf9d21495b8e396a3be6d75fc0a5d4a7dee95c) and the multiplicative SCC/refinement poset. It does not prove Sierpiński minimality.

For a tournament U, let
P_U(q)=sum_{colorings f:V(U)->[q]} product_{i=1}^q H(U[f^{-1}(i)]),
with H(empty)=1. Equivalently P_U(q)=sum_r binom(q,r) R_U(r) where R counts ordered nonempty path covers: choose r available color labels in increasing order and assign the r ordered paths to them. Hence P_U(1)=H(U) and P_U(2)=2H(U)+R_U(2). If U is the ordered join of A,B, then P_U(q)=P_A(q)P_B(q) because within each color every path visits A then B. For a transitive a-chain, P(q)=q^a.

Form C(U) by a cyclic ternary substitution with U as one port and two singleton ports. The maximal-run formula gives
H(C(U))=3H(U)+R_U(2)=H(U)+P_U(2).
For U=B joined with a transitive a-chain, therefore
H(C(U))=H(B)+2^a P_B(2).
The ratio P_B(2)/H(B) is multiplicative under ordered join, an exact prime-exponent lattice register. It is not generally an integer. For example the seven-vertex board below with H=37 has P(2)=740 and gives coefficient 20, odd part 5.

**Explicit 78557 certificate.** Each row lists adjacency bitsets O_i in order (bit j means i->j), H, P(2), and multiplicity in an ordered join B. All use actual finite tournaments.
| label | O | H | P(2) | multiplicity |
|---|---|---:|---:|---:|
|4621|52,349,32,197,364,10,421,311,45|893|18484|1|
|19|50,8,3,5,14,30|25|304|1|
|47|40,17,3,6,13,30|37|376|1|
|37|48,1,3,7,14,30|23|296|1|
|23|414,504,474,304,288,389,313,344,0|189|7728|1|
|9|36,1,2,7,15,30|15|216|2|
|5|36,121,26,49,33,4,61|37|740|4|
|17|236,5,40,18,71,218,14,94|351|5304|1|

Their respective ratios, removing the dyadic factor, are
4621/(19*47), 19/25, 47/37, 37/23, 23/9, 9/5, 5, 17/9.
Their dyadic exponents are 2,4,3,3,4,3,2,3. Multiplicities exactly cancel all odd denominators, leaving 4621*17=78557, and total exponent 33.
Thus B has 84 vertices and
H(B)=531470743829690608125 = K,
P_B(2)=358636187812944789949099876024320000 = K * 78557 * 2^33.
For every a>=0 there is an explicit strong tournament of order 86+a with exactly
K(78557*2^(a+33)+1)
Hamilton paths. Its normalized count is precisely the Sierpiński tail, not merely a near-numeric coincidence. This is a quotient of counts by the fixed integer K; it does NOT claim that the unnormalized Sierpiński terms themselves are realizable or that their compositeness follows from tournament structure. It establishes a concrete multiplicative compilation of this particular coefficient; minimality of 78557 still requires eliminating smaller candidates.

**Replay:** On each row compute for every subset S the number H(S) by the exact subset Hamilton DP D(S,j)=sum_{i in S-{j}, i->j}D(S-{j},i), singleton initialization 1; H(S)=sum_jD(S,j). Then P(2)=sum_{S subset V} H(S)H(V-S). All values and the product checked by BigInt. The displayed bitsets are sufficient to reproduce all eight calculations.

**Further Fermat bridge.** For U=C(A_a) where A_a is a transitive a-chain, H=2^a+1 and P_U(2)=2*3^a+4*2^a-2. To see this, assign the two singleton colors. If different, all induced subtournaments are transitive; 2*2^a colorings. If equal, sum H for the same-color subset of the chain: sum_S (2^|S|+1)-1 =3^a+2^a-1 for each common color. Thus at a Fermat prime p=2^a+1>=5, P_U(2)=-8 mod p by Euler's criterion (3 is a nonsquare since p=5 mod12). In particular no common factor cancels the prime p in this two-evaluation register. The structural difference between a Fermat count and a Sierpiński coefficient comes from two distinct path-cover evaluations, not just the same exponent labels.

Three archive links: [prime-exponent vectors](https://github.com/eliottcassidy2000/math/commit/cd2be2de34ac23d8435848b09ad6ff0871e46eb0), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
