# The unmarked self-converse Pfaffian moment has the same leading asymptotic

Use the fixed reversing involution P on 2m sites and the uniform marked ensemble of the [S690 determinant and moment theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/773c0271e5fff93e8c40c6df149ac4eeb75ee753). Write C=|Aut(T) intersect Cent(P)|. Then
```
E_marked C = 1 + 8 binom(m,3) 2^(-4m+6) + O(m^5 2^(-5m)).
```
Consequently the uniform unlabelled self-converse Pfaffian second moment is asymptotic to 2^m m!/e, the same as the marked one. The relative difference is O(m^3 (e/8)^m).

## Why the correct weight is C

A tournament automorphism has odd group order: a nontrivial involution swaps and reverses an arc, so Cauchy's theorem applies. Any two reversing involutions P,Q are conjugate by an automorphism. Indeed g=QP has odd order d and g^j P g^(-j)=g^(2j)P, which equals Q for 2j=1 mod d. At even order P has no fixed vertex. Thus the orbits of Cent(P) on P-compatible labelled boards are exactly the ordinary unlabelled self-converse types. Each orbit contains |Cent(P)|/C such boards. Reweighting by C, then normalizing, converts the marked ensemble to the uniform unlabelled ensemble.

## Stabilizer estimate

A commuting automorphism has induced pair permutation with only odd cycles. Its action on fixed pairs is pointwise trivial by odd order. An element inducing the identity is trivial because the kernel consists of pair switches and has exponent two. For support k of the pair permutation there are at most m^k 2^k candidate lifts.

The independent coordinates of the fixed-P ensemble are one bit internal to each pair and two bits for arcs between each unordered pair of pairs. On the latter action, every unordered pair of pairs meeting the support moves: an unordered pair could otherwise be exchanged by a transposition, which is excluded. There are k(m-k)+binom(k,2) moved coordinates, each with four choices, and their orbits all have lengths at least 3. At most the first four-valued label in an orbit is free, since the candidate lift transports the next one bijectively. The probability the lift automorphs the board is at most
```
2^(-(4/3)*(k(m-k)+binom(k,2))).
```
For 5<=k<=m/2 the exponent cost is at least k(m-2/3); summing with (2m)^k yields O(m^5 2^(-5m)). For k>m/2 the cost is of order m^2 and the number of candidates is at most (2m)^m. Support 4 is impossible.

At support 3 there are two oriented 3-cycles and four switch lifts of odd order per support triple. Conjugating by switches gauges any lift to an ordinary 3-cycle without changing the measure. Its three internal-pair bits cost two constraints, the three pair-pair coordinates inside the triple cost four, and the three pairs of inter-pair coordinates to each fixed outside pair cost four per outside pair. The exact probability is 2^(-[2+4+4(m-3)]). Sum over candidate automorphisms, as appropriate for an expectation even when stabilizer events overlap.

## Unmarked moment

The fixed-P chart identifies the squared Pfaffian with det(A-B)^2 where diagonal entries have modulus 1 and each off-diagonal entry has modulus at most 2. Hadamard's determinant inequality bounds it by (4m-3)^m. For any 0<=X<=M, converting to the C-weighted ensemble changes its expectation by at most M E(C-1), since the reweighting gap equals E[(C-1)(X-E X)]/E C. Divide the resulting bound for the squared Pfaffian by the marked mean, using Stirling. This is a transfer of ensemble, not a claim that the full automorphism group is trivial whenever C=1, nor a statement about extremal Pfaffians or Hamilton paths.
