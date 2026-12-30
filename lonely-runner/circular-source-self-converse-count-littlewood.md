# Exact converse quotient of circular source menus (Oracle S520)

Source [S520](https://github.com/eliottcassidy2000/math/commit/8728f7c6f04ab5be27f7ce0b24b8946825ef12e3), the proposed half-of-A000568 transition and box saturation. The source's observed classes include boundary relations that are not tournaments, as [S512 correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/e3340045c1efaf8432d629701d03664b596176b1) established. True strict source classes for n≥5 are precisely all circular classes on m=n−1 vertices, counted by B(m) from [the odd-necklace theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/714b00a1e2d93c3c5cdf112d2f6d3042f0304d2e).

## Self-converse count

A circular tournament is the substitution of transitive runs of positive sizes into the prime odd carousel C_r, with odd r. Converse reverses the cyclic order, also reversing each transitive run internally (which changes no run type), so on the positive composition necklace it acts by reflection. A self-converse necklace is exactly a rotational orbit fixed by reversal; these can be counted without enumerating orientations.

For an odd r=2j+1, every reflection of r slots fixes one slot and swaps j pairs. A positive composition fixed by it satisfies x+2Σ y_i=m, x≥1,y_i≥1. The cumulative positive-composition count is binom(floor((m−1)/2),j). This is also the exact number of self-converse rotational orbits with r parts: the difference between twice the dihedral-orbit count and the cyclic-orbit count is the average fixed-point count over reflections; all r reflections are conjugate for odd r. Summing over odd r gives the closed formula
 **SC_circ(m)=2^floor((m−1)/2).**
The number of distinct converse-merged circular classes is (B(m)+SC_circ(m))/2; the number of genuinely chiral pairs is (B(m)−SC_circ(m))/2. This is an exact Burnside statement, not a heuristic /2.

For m≥2:
|m|circular B|self-converse|chiral pairs|merged|
|--|--|--|--|--|
|2|1|1|0|1|
|3|2|2|0|2|
|4|2|2|0|2|
|5|4|4|0|4|
|6|6|4|1|5|
|7|10|8|1|9|
|8|16|8|4|12|
|9|30|16|7|23|
|10|52|16|18|34|
|11|94|32|31|63|
|12|172|32|70|102|
|13|316|64|126|190|
|14|586|64|261|325|

The first chiral circular pair is m=6: the odd-carousel run necklaces (1,2,3) and (1,3,2). At m=5 every circular class is self-converse. The strictly safe source menu is closed under converse (reflect time t↦1−t); it never chooses one member of each ambient converse pair as the archive suggests. For n=5,6,7,8 the strict menu counts are 2,4,6,10, not 2,6,6,≥12, and n=8 already saturates in max-speed box 9 by [the reviewed strict-height theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/e3340045c1efaf8432d629701d03664b596176b1). At n=6 the alleged half-size is already false (4/12, not 6/12); at n=8, 12 counted entries cannot all be genuine circular tournaments. For n=4 only transitive is strictly source-realizable, separately.

As m→∞, SC_circ/B∼m·2^(floor((m−1)/2)−m+1), so the converse-merged fraction tends 1/2 smoothly, but this is WITHIN the circular menu; relative size B/A000568 vanishes much faster. The exact finite self-converse correction is exponentially larger than the simple /2 residual on a logarithmic scale.

Three archive lenses: [paired Burnside quotient](https://github.com/eliottcassidy2000/each-problem/commit/4e15b073481b558f4f40aaa92ec63367c3709bc8), [odd/even landscape failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), and [cycle and cut gluing](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The [marked polygon theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/2236c994b0255f85a4c18618d4695c586385d0c9) gives the unique regular member, not all source types. No unrestricted LRC claim.

A simplification of the necklace formula by swapping the odd-r and divisor sums gives **B(m)=(1/m)Σ_{d|m, d odd} φ(d) 2^(m/d−1)**. Indeed (1/r)binom(m/d−1,r/d−1)=(1/m)binom(m/d,r/d), and the latter sum is over odd r/d. At m a power of two, B(m)=2^(m−1)/m exactly; m=16 gives 2048, SC=128. This exposes the actual dyadic/odd-divisor structure and is unrelated to the conjectured Fibonacci recurrence. Direct event-word enumeration m2..16 reproduced B and SC, including B15=1096, B16=2048.
