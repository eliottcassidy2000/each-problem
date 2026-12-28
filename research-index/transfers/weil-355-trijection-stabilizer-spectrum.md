# Chronological transfer 355/5415 — the stabilizer spectrum of the trijection

Source index 5000: [Kind-Pasteur Oct20 S3](https://github.com/eliottcassidy2000/math/commit/b0c9a1ee240e53779f0b22cbb41aada9de0e200e). The inherited marked line / cycle-plus-solo / star carriers are the trivial / cyclic / symmetric quotients of the tournament cube on m=n-1 vertices (star has source and sink copies). Here m>=3; a two-vertex directed cycle does not exist.

## Exact refinement (proved)
Put N=binom(m,2). For odd d|m let B_d=2^(N/d). This is exactly the number of labelled orientations whose rotation stabilizer contains the unique order-d subgroup: all edge orbits have length d, with no endpoint reversals. Even d gives zero, since the involution swaps endpoints of a pair.

The number E_d with rotation stabilizer of exact order d is therefore
    E_d = sum_{d|e|m, e odd} mu(e/d) 2^(N/e).
The number of marked cycle types having automorphism group of order d is d E_d/m. This keeps stabilizer information that ordinary Burnside sums forget. In particular for m a power of two all marked cycles have trivial marked stabilizer; for odd prime m, exactly 2^((m-1)/2) labelled orientations have nontrivial rotation symmetry, each forms a singleton orbit. For general m the nonfree proportion is at most sum_{p|m,p odd prime} 2^(-N(1-1/p)), exponentially small. The cycle-plus-solo construction transfers these statements verbatim to stabilizers of the physical cycle mark; it does not describe unmarked Aut(T).

The same inequality proves the archived numeral 8=4+4 is unique in the valid range, without extrapolating a table. Denote the three counts L,C,S. Since C counts cyclic orbits and S/2 counts symmetric-group orbits, S<=2C. For m=4, C=L/4. For m>=5, C/L <= 1/m+(1-1/m)2^(-2N/3) <1/3; hence C+S<L. At m=3 the counts are 8,4,4. No arithmetic-to-tournament bijection follows.

Peer parallel: [near-anti physical marks](https://github.com/eliottcassidy2000/each-problem/commit/74514174a6e311cfeff2a08c67deff7273f93260) separate marked stabilizers from global involutions. Archive lenses: [odd group orbit defect](https://github.com/eliottcassidy2000/math/commit/04f449d74770f8cece0b27fa206a658ab9b53b96), [score-filtered anti detection](https://github.com/eliottcassidy2000/math/commit/22a9a9cf93ec32737b4744b1f841afbbfb091443), [directed cycle sigma pairing](https://github.com/eliottcassidy2000/math/commit/f29d7762646a196bb1b969ed1a20039971ecebe3). These are related symmetry diagnostics, not assumed equalities.
