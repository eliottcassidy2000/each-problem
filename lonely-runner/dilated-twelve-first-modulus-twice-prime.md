# Infinitely many non-prime-power first raw moduli on the same runner ray

In the [first-modulus transfer for V_c](https://github.com/eliottcassidy2000/each-problem/commit/156933402b0131244700c5fd90bec674209c58d8), the prime-power restriction comes from requiring c to annihilate every smaller raw grid. The restriction disappears while keeping the same primitive speed set

    V_c = c{1,...,12} ∪ {13c+1},

and the same closed threshold 1/14. Here q is live if any t=a/q with 0<a<q hits that threshold.

## Infinite family with first modulus 2p

For any odd prime p≠13 satisfying p≥13 ceil(p/14), there are infinitely many c with first live modulus exactly 2p. In particular this holds for every prime p≥169. Let

    L = lcm{q : 1≤q<2p, p does not divide q}.

Take c≡0 (mod L), c≡−13^−1 (mod p). CRT applies since p does not divide L. All q<2p other than p are killed by core speed c. At q=p, the core is not zero: 13c+1, the outlier, kills the whole raw grid instead.

At q=2p, c is even, c/2 is a unit mod p, and the core is the canonical twelve-speed bank at effective modulus p. Take a0=ceil(p/14). The residues 0,a0,...,12a0 have all circular gaps at least a0 because 13a0≤p, hence a0 is live for the core. Solve (c/2)a≡a0 (mod p) and take the odd lift a modulo 2p. The outlier 13c+1 is an odd multiple of p, so its phase is 1/2. Thus the whole tuple is live. Since gcd(c,13c+1)=1, the tuple is primitive. For p>14 it blocks all q=2,...,14, while retaining continuous margin 1/13 by the earlier phase argument.

## Small different composite example

c=78 has first modulus 28. For q<28 the only possible effective core moduli are 13,14,26,27 by the canonical packing condition, so the only candidate raw q are those same four. Their effective moduli are respectively 1,7,1,9 and none works. At q=28 take a=5: c a mod28 is 26, so the reduced core phase is −1/14; the outlier 1015 times a is 7 modulo 28. Thus the exact closed threshold is comfortably met. At q=p there is no assumption in the large-family construction that one core speed must annihilate the grid, which is the key difference from the prime-power theorem. No classification of all first raw moduli is claimed.

Three archive lenses:
- [S169 literal guard collision lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S169.md) asks which physical speed kills the remaining rational phase, rather than declaring the whole core zero.
- [S192 dyadic residue programming](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S192.md) separates selecting a live class modulo p from lifting it with the right parity.
- [S243 primorial crossing gaps and Brown prime-power inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S243.md) distinguishes the prime-power clock imposed by blanket LCM constraints from the two-coordinate clock retained here.
