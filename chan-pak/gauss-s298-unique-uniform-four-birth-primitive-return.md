# One universally primitive return clock, and it is the two-step clock

**Status:** all-order physical extension of [S298 exact-target marked preparation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/README.md). The actual rooted commands, same-target preparation and formulas are inherited. No global exact-target supply theorem.

For m>=3, the cyclic triangle with one transitive module of size m has H=2^m+1. Move the named root to have one predecessor and m−2 successors inside that module, preserving the unrooted tournament type. Let z=2^(m−2). The inherited R^k N R return (k>=1) yields full count b and equal starts/deletion t, with

 t=2^k(3+4z)+z−1,
 b=3t+2(z+2).

The primitive-return test is gcd(t,b)=gcd(t,2(z+2))=1. S298 gives infinitely many k per target via a multiplicative period. There is a much stronger uniform choice independent of m.

**Theorem.** Among positive k, k=2 is the unique exponent such that this prepared physical return is primitive for EVERY m>=3. Its output is

 t=11+17z, b=37+53z.

Thus a fixed four-birth word R R N R gives a primitive strong target from each prepared initial 2^m+1. For odd m the same word always meets the source's native balanced controller entry congruences t=0 mod3, b≠0 mod3. The exact new counts are b, not the original target; the neutral operation is the source preparation, followed by these genuine births.

## Proof

Since z is even and k>=1, t is odd. Reducing t modulo z+2 gives
 t ≡ −(5·2^k+3).
Therefore the primitive condition is exactly

 gcd(2^(m−3)+1, 5·2^k+3)=1.

To see this, z+2=2(2^(m−3)+1), while t is odd, so the dyadic factor is harmless. For k=2 the second factor is23, prime; 2^11=1 mod23, so the order of2 is odd (in fact11). No power of2 can be −1 modulo23, hence gcd=1 for all m. Substitution gives the announced b,t. For odd m, z≡−1 mod3; t=11−17=−6 mod3 and b=37−53=−16≠0 mod3.

Conversely for fixed k, failure at some m is equivalent to some prime divisor p of M_k=5·2^k+3 having even multiplicative order of2 modulo p. Indeed for odd p, −1 appears among powers of2 iff its order is even, then 2^(ord_p(2)/2)=−1. This supplies an explicit failed m=3+ord_p(2)/2. If there is no such p, all m work.

At k=1, M=13 and 2^6=−1 mod13, so m=9 is a failed target. At every k>=3, M_k≡3 mod8. If every prime p dividing M_k had odd order of2, Euler's criterion would make2 a quadratic residue mod p: odd-order elements of the cyclic group F_p^× are squares. The standard supplementary quadratic reciprocity law would then give p≡1 or7 mod8. Every product of such primes, even with repeated factors, is 1 or7 mod8, contradicting M_k≡3. Thus at least one prime factor has even order, giving a failed physical target. This proves uniqueness among the inherited positive-k words, not among arbitrary four-birth commands or alternative root preparations.

The criterion also gives the exact bad-exponent set for any other fixed k in terms of the prime orders: m−3 lies in the union of congruence classes ord_p(2)/2 modulo ord_p(2) over p|M_k with even order. This is a constructive certificate of the failure, not an unresolved general prime distribution problem.

## Archive bridges

- [S186](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S186.md): named twin separation and ambient sign; the root move keeps the unrooted count but changes the later primitive guard.
- [S57](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S57.md): finite-field character graphs distinguish the arithmetic predicate from an integer physical witness.
- [S135](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S135.md): priority-aware word clocks; here a single fixed command word replaces a target-dependent period choice, with a proved physical initialization.
- [Peer signed octave divisor clock](https://github.com/eliottcassidy2000/each-problem/commit/e017200317a307327b85471a8a01c433f1a2999c) identifies synchronized negative orders. Our obstruction is its one-prime version applied to an actual return gcd, and the modulus8 product forces an even-order factor for every other k>=3. This also contrasts with the [peer Zsigmondy one-backarc monoid](https://github.com/eliottcassidy2000/each-problem/commit/18716d0ec7c4d05128a68b085b18efa65baa3429): the same dyadic initial H family here carries a changed rooted response, not merely products of its scalar values.

Next: find a comparable fixed-word primitive return across the nondyadic target chart, or characterize which rooted endpoint offsets allow one uniform finite clock. The present word solves primitive reentry on this exact dyadic family, not the missing initial-source supply for every odd integer.
