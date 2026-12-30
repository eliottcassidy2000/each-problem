# Apex-reduced tournaments: exact universality and missing phase

Transfer 1773, source [Opus S535](https://github.com/eliottcassidy2000/math/commit/335728c8426a94a61441a66d1134f8392b413087). Its experiment gives only two unpointed apex-reduced classes for n=5,6. This is a geometric restriction, not an ergodicity certificate.

## Theorem (all n>=5)
Put m=n−2. Every nondegenerate half-turn tournament on m labelled sites is realized, with strictly safe apex, both at a strictly lonely phase and at a strictly nonlonely phase. For each such tournament BOTH phases can occur in a single primitive integer velocity instance with slowest velocity 1. In fact a single (potentially large) instance can realize all such tournaments and both statuses.

Proof: write each circle coordinate as r_i+b_i/2, 0<=r_i<1/2, b_i∈{0,1}. Distinctness and absence of antipodal equality mean the r_i are distinct. On sorting them, if i<j then the sign of the half-turn orientation is determined exactly by b_i XOR b_j (with a single global orientation convention). Hence the complete labelled tournament is unchanged if we replace the r_i by arbitrarily close, strictly ordered coordinates near 0, and then rotate all sites jointly. Place the two resulting tiny antipodal clusters near 1/4 and 3/4: all sites have distance >1/n for n>=5. Rotate the first occupied cluster near zero: at least one strictly blocks, while every pair orientation persists. These are open configuration boxes. Pick q a sufficiently large prime, a≈q/3 integer, t=a/q. The slowest site v=1 is strictly safe. Each desired interior coordinate can be approximated by a residue modulo q; since a is invertible mod q, prescribe v_i mod q. For a finite list of boxes, choose distinct sufficiently large primes and combine residues simultaneously by CRT. Add multiples of their product to ensure the remaining velocities are strictly increasing and >1. The instance is primitive since v=1 is present. Each prescribed t hits its box. This is an exact finite constructive proof; no dynamical equidistribution assumption.

Every in- and out-neighborhood of a half-turn tournament is transitive (all within a semicircle). Thus on four vertices the two non-locally-transitive types, a source or sink adjoining a directed triangle, cannot occur; the transitive and unique strongly connected types occur (e.g. all b=0, and b=0101). The archive's two-state conclusion at n=6 therefore exhausts the geometric possibilities but not the target statuses. For n=5 the same observation gives the two three-vertex types. At n=4 the reduced two-site class is trivial; the stronger strict cluster argument only requires n>=5.

## Literal five-speed example (n=6)
Take velocities 1,2,3,4,7. The reduced score multiset and full phase residues are:
| t | residues (denominator q) | reduced scores | lonely? |
|---|---|---|---|
| 2/7 | 2,4,6,1,0 | 1,1,2,2 | no |
| 2/9 | 2,4,6,8,5 | 0,1,2,3 | no |
| 2/11 | 2,4,6,8,3 | 0,1,2,3 | yes |
| 9/23 | 9,18,4,13,17 | 1,1,2,2 | yes |

All apex margins strict; every reduced pair strict. These four rows are checked by integer comparisons 6 min(r,q-r)>q and 0<2((r_i-r_j) mod q)<q. The nonlonely rows have a strictly blocking site (indeed residues 0 and 8/9). Thus neither abstract state is a certificate even on ONE fixed speed set.

## Exact missing scalar, with named gap endpoints
For fixed internal phases with successive circular gaps g_j, a common rotation changes none of the tournament edges. The set of rotations making every internal phase safe is the complement of the union of radius 1/n blocking arcs centered at the negatives of the phases. Its Haar mass is exactly sum_j max(0,g_j−2/n), since the uncovered interval in each successive gap has that length. A weak safe rotation exists iff max_j g_j>=2/n (endpoints included); strict exists iff >. This is a geometric translation-fiber identity, not the actual one-dimensional time orbit with its apex and phase covariation. It identifies exactly the missing information in the two-state compression. The previous archive's [named half-turn gauge](https://github.com/eliottcassidy2000/abstract-structures/commit/40d00e87e41087b39e1a09fad8e840a9b7028c14), [literal interval cascade](https://github.com/eliottcassidy2000/abstract-structures/commit/b2e0a495ccdeb6275ae617aed53574cbda479c7b), and [three-tile synchrony](https://github.com/eliottcassidy2000/abstract-structures/commit/69f0e2843abe5d050a425591d2d4494280ab61db) separate the phase gauge, measure, and synchronized wall visits. Peer [named cut/cycle read](https://github.com/eliottcassidy2000/each-problem/commit/714ff805f50ecb33171a1f4f64fd2eabae27df91) similarly loses a marked endpoint interaction under quotient. No unrestricted LRC conclusion.
