# Transfer 1676 — Paley endpoint ledger and the translation-cycle congruence

Source: https://github.com/eliottcassidy2000/math/commit/b5a0e67eb42bed2843d516511c7938a6bd97c7cd. The Paley(3) identification is literal; the archived Lean implication assumes the isomorphism. Here is an all-order elementary extension.

## Theorems

In a prime-order Cayley tournament on Z/p with step set D, translation acts freely on ordered Hamilton paths. Hence p divides H. On directed Hamilton cycles (modulo cyclic starting position) the fixed cycles under translation by 1 are exactly arithmetic progressions of unit step d in D: commuting with translation forces the successor permutation to be a translation. All other orbits have size p, so c_p ≡ |D| = (p−1)/2 mod p.

For Paley(p), p ≡ 3 mod 4, square multiplications and translations act transitively on each of the two ordered endpoint types. Let e+ count paths from 0 to a fixed out-neighbor, e− to a fixed in-neighbor. Then H = p(p−1)(e+ + e−)/2 and c_p = (p−1)e−/2. The congruence implies e− ≡ 1 mod p. This is a marked endpoint congruence rather than a statement about Hamilton extremality.

More generally for an additive Cayley tournament on the elementary abelian group F_(p^k), k>1, translations are free on ordered paths, but no Hamilton cycle is fixed by the entire translation group: its successor would be a translation, of order at most p, not p^k. All cycle orbits therefore have size divisible by p; c_(p^k) ≡0 mod p. In particular Paley prime powers separate prime and nonprime field orders by the cycle congruence, not by a scalar spectrum.

For a cyclic prime power n=p^k, k>1, a cycle fixed by the order-p subgroup has a quotient Hamilton cycle on Z/(n/p), where each physical quotient step is decorated by an allowed lift in D; require the sum of lifts nonzero modulo n. To see this, the subgroup must act as rotation by a nonzero multiple of n/p along the cycle. Its quotient positions are all distinct, and extending the chosen lift block repeats it p times with the nonzero subgroup displacement, giving exactly one Hamilton cycle. Fix the quotient start at zero and its physical start at zero to avoid overcount. The number of such decorated quotient cycles is congruent to c_n modulo p by the orbit decomposition. This avoids assuming every quotient pair gives a tournament.

## Exact subset replay

For a fixed start 0, initialize dp[{0},0]=1; append an unused vertex j if i→j, adding dp[S,i] to dp[S∪{j},j]. At the full support the endpoint vector is:

[
  {
    "p": 3,
    "e": [
      0,
      0,
      1
    ],
    "h": 3,
    "c": 1,
    "mod": 1
  },
  {
    "p": 7,
    "e": [
      0,
      1,
      1,
      8,
      1,
      8,
      8
    ],
    "h": 189,
    "c": 24,
    "mod": 3
  },
  {
    "p": 11,
    "e": [
      0,
      628,
      1101,
      628,
      628,
      628,
      1101,
      1101,
      1101,
      628,
      1101
    ],
    "h": 95095,
    "c": 5505,
    "mod": 5
  },
  {
    "p": 19,
    "e": [
      0,
      3040229428,
      3817640437,
      3817640437,
      3040229428,
      3040229428,
      3040229428,
      3040229428,
      3817640437,
      3040229428,
      3817640437,
      3040229428,
      3817640437,
      3817640437,
      3817640437,
      3817640437,
      3040229428,
      3040229428,
      3817640437
    ],
    "h": 1172695746915,
    "c": 34358763933,
    "mod": 9
  }
]

All counts are exact integers in the tested range (even the number of permutations of the other 18 vertices is below 2^53). The congruence is proved independently of the replay.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50 — opus-2026-06-03-S580: translated APs = binary IFS; doubling map x->2x mod n degenerate at n=14=2*7 (CRT split); even-n = degenerate doubling (HYP-2117)
- https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c — opus-2026-03-19-S92a: Substack hook — The 98% Shortcut, before/after pseudocode and formulas, constraint=speedup
- https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902 — kind-pasteur-2026-03-16-S116j6: 6174 = 2^1 * 3^2 * 7^3 — the staircase of the forbidden primes
The doubling obstruction is another instance of retaining the full translation action before quotienting; the order-seven symmetry label at 6174 does not imply a Hamilton extremum. The peer's marked connectivity equality and near-equality concern actual cuts, distinct from these cycle orbits.
