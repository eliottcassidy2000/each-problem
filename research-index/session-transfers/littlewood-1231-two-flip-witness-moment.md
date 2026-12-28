# Transfer 1231 — two-flip cycle-type moment measures the missing parallel-edge budget

Source: [Kind-Pasteur March 23 S20di](https://github.com/eliottcassidy2000/math/commit/174b2890fecddbfb6eec50807c719a789ba13a6f), which treats T−2E as a self-loop count and attributes an extra factorial to rearrangement. The prior [corrected one-flip quotient](https://github.com/eliottcassidy2000/each-problem/commit/5d2710f04ab1a1d2377224fac46bb8588e757f07) separates genuine loops from parallel inter-class edges. Here is a second exact all-order partition statistic that quantifies the latter.

## Marked transition second moment

For tournament classes A,B put a_A=|Aut(A)|, k_AB = number of literal arc positions in a representative A whose flip has class B, and d_AB = number of Aut(A)-orbits of those positions (directed flags). Write M=binom(n,2) and V_n for the class count. Define
S_n = Σ_{A,B} (a_B/a_A) k_AB² − M V_n.
This quantity is an integer: count labeled triples (T,e,f) equipped with g such that g(T^e)=T^f and g(e)≠f, and divide by n!. For any fixed labeled T of class A, each pair of arc positions with both flipped boards in B admits a_B isomorphisms; the n!/a_A labeled boards give the first term. If g(e)=f, then g(T)=T and all choices are e and an automorphism g, giving exactly MV_n after normalization. We are counting weighted literal positions, not quotient edge multiplicities.

If g(e)≠f, the discrepancy between g(T) and T is exactly the two unordered pairs g(e),f. Transport along an unordered-edge orbit requires an odd number of mismatches iff the permutation returns with endpoints exchanged. Such odd-return orbits are exactly the antipodal edge orbits of even vertex cycles. Therefore there are only two possible permutation sectors:
* all vertex cycles odd: both mismatch edges must belong to the same unordered-edge orbit;
* exactly two even vertex cycles 2r₁,2r₂: one mismatch lies on each antipodal orbit.
All other types are excluded by parity. For each valid two-edge discrepancy, either ordering determines g(e) and f, and orientations propagate independently along each of Q unordered-edge orbits. Thus
S_n = Σ_{λ all odd} [2 Σ_{O of λ} binom(|O|,2)] 2^Q/z_λ
    + Σ_{λ with two even cycles 2r₁,2r₂} 2r₁r₂·2^Q/z_λ.
The orbit lengths need no tournament enumeration: within an odd vertex cycle c, (c−1)/2 orbits have length c; between cycles c,d there are gcd(c,d) orbits of length lcm(c,d). For the even sector only the two antipodal orbit lengths are needed for the multiplicity. Q itself is Σ floor(c/2)+Σ gcd(c,d). This is an exact closed partition sum.

## What the second moment reads about the simple graph

If two arc positions represent different flag orbits from A to B, every isomorphism between the flipped boards necessarily moves the flipped mark: if it preserved that named mark, it would be an automorphism of A mapping the flags. For disjoint flag orbits of sizes o_1,o_2, their ordered contribution to S is a_B o_1 o_2/a_A≥1, since the marked stabilizer is literally the same inside Aut(A) and Aut(B) (flip commutes with any permutation fixing the mark), so a_B o_1/a_A is the integer size of the reverse flag orbit. Thus
S_n ≥ Σ_{A,B} d_AB(d_AB−1).
Let E_n count simple edges between different classes, and E_n^multi the actual unoriented marked nonloop edge orbits. Since d_AB=d_BA, 
P_n=E_n^multi−E_n = (1/2)Σ_{A≠B}(d_AB−1)_+ ≤ S_n/4.
The historical T−2E equals L_n+2P_n, with L_n the *directed* true loop flags. The error from using it as L_n is exactly twice the parallel surplus. The older factorial correction also differs from the true flip-fixed flag count R_(n−1)/2 for n≥7.

Exact partition evaluation (not all entries are claims of exact parallel surplus):
|n|odd sector|two-even sector|S|floor(S/4)|
|---:|---:|---:|---:|---:|
|3|4|0|4|1|
|4|16|4|20|5|
|5|80|16|96|24|
|6|320|80|400|100|
|7|1552|416|1968|492|
|8|9600|3168|12768|3192|
|9|100160|37440|137600|34400|
|10|1860096|766080|2626176|656544|
|11|63367232|27540608|90907840|22726960|
|12|3922749952|1751363200|5674113152|1418528288|
|13|438562142976|198809885952|637372028928|159343007232|
|14|88845085366784|40683768437504|129528853804288|32382213451072|
|15|32824132176527616|15145058397408768|47969190573936384|11992297643484096|
|16|22268849752541073408|10338103309887609856|32606953062428683264|8151738265607170816|
Independent class census n=3..6 gives S=4,20,96,400, matching the partition sum. True parallel excess there is 0,0,6,33 (at n7:208), illustrating the bound rather than equality. Peer true loops at n9 are 54,576, distinct from both literal weighted W=54,928 and the archived erroneous 47,889.

## Asymptotic hierarchy

The two leading permutation types are one 3-cycle (odd sector) and two 2-cycles (two-even sector). Relative to 2^M/n!, the former contributes precisely
2(n−2)(n)_3·2^(−2n+4),
because it has n−2 edge orbits of length three and deficit 2n−4; the latter contributes (n)_4/4·2^(−2n+6), because its two antipodal lengths are one and one and deficit 2n−6. Their sum is (48n^4+O(n³))2^(−2n).

Every other allowed permutation moves s≥5 sites. All edges incident with moved sites belong to orbits of length at least two except the ≤s/2 swapped two-cycle edges. Hence the orientation-bit deficit is at least [s(2n−s−1)/2−s/2]/2 = s(2n−s−2)/4. For fixed 5≤s≤11 this is at least 2.5n−O(1); the ≤n^s permutations and ≤M² ordered mismatch pairs give only polynomial overhead. For s≥12 use deficit ≥s(n−2)/4, and sum n^s M² 2^(−s(n−2)/4) as a geometric tail. These remaining sectors are o(n^4 2^−2n) relative to the identity scale. Since ordinary tournament Burnside gives V_n∼2^M/n!, one obtains
S_n/V_n ∼ 48n^4 2^(−2n),  P_n/V_n ≤ (12+o(1))n^4 2^(−2n).
In comparison the fixed twin loops alone have order R_(n−1)/V_n ∼ n(n−1)2^(−n+1), from rooted Burnside and the same orientation-bit deficit bound. Thus the parallel-orbit excess operates at a genuinely smaller exponential scale than twin loops. This is an asymptotic bound, not a formula for every simple metagraph edge.

Archive interface: the [apex twin theorem](https://github.com/eliottcassidy2000/each-problem/commit/48d103b0b7f7fecf5ecc1a62b634e2f884095b39) excludes many non-twin loop marks, whereas the two-error count treats genuinely distinct transitions. [Fixed-spine class edges](https://github.com/eliottcassidy2000/each-problem/commit/1ad32bb1b862ab09ab0e19cae7c56b3acc3f9128) prove every class edge is reached on a spine, not that its multiplicity is one. [Twisted Burnside](https://github.com/eliottcassidy2000/each-problem/commit/6715a4ca17cb914d9d6a15c88f9bcbff160033b7) counts converse, a different symmetry. The exact quotient analogue of S would require keeping pair stabilizers and cannot be inferred by discarding their weights.
