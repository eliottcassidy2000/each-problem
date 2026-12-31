# Order-five score/curl fixed-read optimum for two wrong coordinates

The [full named score/curl code](https://github.com/eliottcassidy2000/each-problem/commit/7e3f64098cbbd1ae8c03193af6ea733022e15574) has minimum distance 5 at order 5 and length 5+10=15. No selection of these named coordinates with fewer than 15 reads, even with arbitrary repeats, can retain distance 5.

Proof: let S and C be the total multiplicities of the five score coordinates and ten signed triangle-curl coordinates. All multiplicities are nonnegative integers.

* Single-edge reversal changes exactly its two endpoint scores and the three curls on triangles containing the edge. Each of the ten edges gives a necessary weight-at-least-5 inequality. Summing yields 4S+3C>=50, because every score is incident to four edges and every curl to three.
* Directed triangle reversal can be realized on any chosen triple by taking that triple cyclic and choosing the other orientations arbitrarily. It preserves every score. Changed curls are exactly the reversed triple and the six triples containing precisely two of its vertices. Each of the ten possible reversed triples gives another necessary weight-at-least-5 inequality. Summing yields 7C>=50 by symmetry, or C>=8.

Therefore 4(S+C)>=50+C>=58, hence S+C>=15. The full bank meets it. The bound is for fixed reads restricted to the named score/curl coordinates, not arbitrary linear measurements or adaptive protocols.

As an independent finite check, all 1,024 labelled tournaments were enumerated; the 523,776 distinct unordered pairs realize 3,618 distinct coordinate-difference masks. There are exactly eleven minimum masks, ten from a single edge and one from the score-only all-five mask. Their union is the full bank, so every deletion without repetition already loses distance.

The edge/triangle double count is the same type of incidence budget as the [vertex-pair tensor census](https://github.com/eliottcassidy2000/each-problem/commit/39aaef55be4c9befcdfeeb06bbf8f265c33c67ac), the [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), and the [K5 cycle-code puncture](https://github.com/eliottcassidy2000/each-problem/commit/215aa7280c40fd3114ffa063112e21b1391497e3). As with the G2 one-fault bank, repetitions are accounted for in the integer budget rather than ruled out by assumption.
