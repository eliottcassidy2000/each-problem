# Transfer 520 — odd multiplier stabilizers and a Fermat-constructibility criterion

Source [Opus S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0), the QR orbit pairing and mod-4 chirality observations. In fact the entire signed orientation cube has an exact stabilizer law at every odd modulus, prime or composite. It yields a combinatorial criterion for Fermat-product moduli, not a proof that there are only five Fermat primes.

For odd n>1 let U=(Z/n)^× act by multiplying the labels of skew step sets S (each nonzero additive residue has exactly one of ±x in S). Thus all multipliers are tournament isomorphisms from T(S) to T(aS), not generally anti-automorphisms of T(S) itself; H is invariant on full orbits. Inversion −1 negates the sign word. The following stabilizer statement holds:

**A subgroup K of U fixes some skew sign word iff K has odd order.** For such K the exact number of fixed words is 2^E(K), with

E(K)=Σ_{q|n,q>1} φ(q)/(2|K mod q|).

Proof. If K has even order, it contains a nonidentity involution a. At an odd prime-power CRT factor a is either +1 or −1, and at least one factor has −1. A nonzero residue of that additive order is sent to its negative, impossible for a fixed skew choice. Conversely an odd subgroup cannot send a nonzero x to −x (an odd power of the group element would then both fix x and negate x). Therefore K-orbits on additive residues come in disjoint antipodal pairs. Residues of additive order q form a copy of U(q), where K acts via its image mod q freely by multiplication. Each antipodal orbit pair supplies one entirely independent bit. Summing their counts gives E(K). The proof handles nonunit chords as well as units.

By Burnside, the number of multiplier orbits is

O(n)=1/φ(n) Σ_{a∈U, ord(a) odd} 2^[Σ_{q|n,q>1} φ(q)/(2 ord_q(a))].

For exact stabilizer K use subgroup-lattice Möbius inversion: E_count(K)=Σ_{L≥K, |L| odd} μ(K,L) 2^E(L). Then the number of global orbits of that stabilizer is |K|E_count(K)/φ(n) (U abelian). In particular at prime p with m=(p−1)/2, for odd divisor d|m there are [Σ_{e odd|m/d} μ(e)2^(m/(de))]/(2m/d) orbits of size 2m/d. At p13 the counts are 1 orbit of size4 and 5 of size12; at p17 all16 orbits have size16. These are orbit statements, not assertions that distinct orbits always have distinct H. For any odd n, the square subgroup U² contains every odd subgroup, and U/U²=C2^r with r the number of distinct prime divisors. Every full multiplier orbit therefore splits into exactly 2^r square-multiplier orbits (for primes exactly2), independently of H. The complete stabilizer formula avoids the mistaken claim that all QR orbits have the same size at p13. A fixed *Paley* quadratic-character skew word exists only in the p≡3 mod4 prime case; all circulants, regardless of p, admit negation as anti-map.

## Fermat criterion

The multiplier action on all skew words is free iff φ(n) is a power of two. If φ(n) has an odd prime divisor, an odd subgroup of that prime order fixes at least one word by the theorem. If φ(n) is a power of two no nontrivial allowed stabilizer exists. For odd n, φ(n) a power of two iff n is a squarefree product of distinct Fermat primes: from the prime-power factors, exponents must be one and every p−1 a power of two, necessarily a power of two whose exponent is itself a power of two (otherwise factor 2^k+1). Thus odd constructible polygon orders are exactly those for which **all** skew tournaments have uniform full multiplier orbit size. At prime powers p^e with e>1 that fails even if p is a Fermat prime, due to the new odd p-subgroup. This does not rule out a sixth Fermat prime; it translates the property into a precise combinatorial invariance test. At n15 all 16 orbits have size8; at n17 all16 have size16, an exact finite echo via 2^(m)/φ(n), not a new number-theoretic cutoff.

## Literal orbit replay

Enumerate sign masks for 3≤n≤29 odd, apply all unit multipliers modulo n including nonunit chord positions, mark visited orbit members. Results:

|n|φ(n)|orbit size: multiplicity|
|---|---|---|
|3|2|{"2":1}|
|5|4|{"4":1}|
|7|6|{"2":1,"6":1}|
|9|6|{"2":2,"6":2}|
|11|10|{"2":1,"10":3}|
|13|12|{"4":1,"12":5}|
|15|8|{"8":16}|
|17|16|{"16":16}|
|19|18|{"2":1,"6":1,"18":28}|
|21|12|{"4":4,"12":84}|
|23|22|{"2":1,"22":93}|
|25|20|{"4":4,"20":204}|
|27|18|{"2":4,"6":20,"18":448}|
|29|28|{"4":1,"28":585}|

Archive lenses: [telescope hierarchy and Bott cycle length](https://github.com/eliottcassidy2000/math/commit/0fc0da3b79d9436bfd55938aac3b6de011848c4f) suggests preserving subgroup order rather than merely parity; [prime-power bias audit](https://github.com/eliottcassidy2000/math/commit/508c47d3f1ccc58b9c5149eb681e3de28f18879f) keeps nonunit layers; [folded identity allocation](https://github.com/eliottcassidy2000/math/commit/afd7c17aede8ed91b62ff852cfe1393239d4b7e8) distinguishes local bit allocation and global quotient. Littlewood's [p-primary Demjanenko Smith law](https://github.com/eliottcassidy2000/each-problem/commit/98092626ac386acc9b89a1ee96f18ab86190bf82) is another conductor-sensitive signed bank; here the nonunit additive strata dictate the stabilizer freedom. The new orbit law suggests classifying which cyclic tournament archtypes occupy the maximum odd stabilizer at each composite n. It does not assert anything about non-multiplier isomorphism classes or automorphism tower stabilization.
