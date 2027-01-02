# S97 productive boundary: the exact multiplicative atom criterion for Chan–Pak

Personal source read: [S97 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69432-L69463), [actual boundary-closure ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/h_productive_boundary_closure_codex_s97.py). The source correctly distinguishes the excluded values 7 and 21 from a false multiplicative ideal 7Z, and uses the known ordered SCC factorization H(T)=∏H(C). Here is the exact remaining arithmetic generator set, with finite certificates for the three exceptional composite atoms.

Let M be the monoid of positive odd integers other than 7 and 21 (include 1). It is closed under multiplication: the only possible nonunit factorization of 21 is 3·7 and 7 is absent. The irreducible elements of M are exactly:
    (i) every odd prime p≠7;
    (ii) 7p for every prime p>=5, p≠7;
    (iii) 49, 63, 343.
Indeed each listed number cannot split into two nonunits in M; the only factorizations of 49 and 343 use 7, those of 63 use 7 or 21. Conversely write h=7^a m with gcd(m,7)=1. If a=0, use the ordinary prime factors of m. If a>=2, write a=2u+3v with u,v>=0 and use 49^u343^v plus the prime factors of m. If a=1 and 9|m use 63 plus the remaining prime factors. Otherwise use a prime p>=5 dividing m and the atom 7p; such a p exists unless h=7 or21. This proves every element factors into the displayed atoms. Every generating set contained in M must include all atoms, so the list is the unique minimal multiplicative generating set (although factorizations are not unique).

The source's exclusion of 7 and 21 implies that every tournament realizing an atom must have one nontrivial strong component realizing it: no product of smaller admissible nonunit counts is possible. Ordered joins of those strong components realize every element of M as soon as its atoms are realized.

### Exact finite witnesses for (iii)

Use the lexicographic pair-bit convention (i,j), i<j, with set bit reversing the transitive arc j→i. Direct Hamilton-path enumeration and reachability certification give these strong cores:
|H|vertices|mask|
|--:|--:|--:|
|49|7|509812|
|63|8|76|
|343|8|17074152|
For H=63 the only backwards arcs are 3→0,4→0,7→0. Independently enumerate the entire fixed-Hamilton-path cube at n=3..7 (2,8,64,1024,32768 boards), by subset/last DP. Maxima are respectively 3,5,15,45,189. There are exactly 343 rooted H=49 boards at n=7, and no H=63 or H=343. Therefore the three displayed orders are minimal, since every tournament has a directed Hamilton path and can be relabelled into the fixed-path cube. The H=343 example is checked directly, not inferred from its numerical value.

## Consequences

The full Chan–Pak conjecture, conditional only on the already-established exclusion of H=7,21, is equivalent to **two infinite families of strong-core witnesses**: all odd primes p≠7, and 7p for every prime p>=5 different from 7. The exceptional atoms above are settled. Ordinary prime realization alone is insufficient: 7p is an independent generator for every such prime. Conversely proving these two families immediately handles all remaining composites via ordered joins. A uniform O(log h) order bound for the two families would imply the same bound for all admissible h, by summing logarithms of factors (the three fixed exceptions cost only a fixed constant per logarithm). No such prime-family theorem is claimed.

For a finite proof target B>=343, it suffices to verify precisely π(B)+π(B/7)−2 atoms up to B (exclude 2,7 from the first prime set; exclude 2,3,7 from the second; add three exceptions). Example B=230519 gives 20,484+3,528−2=24,010 atoms among 115,260 odd integers (ordinary exact sieve count). This is a certification reduction for any coverage bank, not an assertion that the entire indicated range was recomputed here.

If all admissible numbers <=B are independently certified, the numbers reachable using only ordered joins of such witnesses have an exact membership test: (a) every prime divisor other than 7 is <=B; (b) if v_7=1, then either 9 divides the number or it has a prime divisor p in [5,B/7] other than 7. For v_7=0 or >=2 condition (a) suffices, since 49 and343 cover all a>=2. The proof follows from the atom decomposition and necessity of having some factor carrying the single 7; a factor with that 7 and neither 9 nor any such p cannot be a known admissible integer <=B. This tests coverage by the multiplication-only closure, not nonexistence of an as-yet-unknown larger strong core.

The result sharpens the S97 admissible boundary into a precise prime-pair task, distinct from the graph-minor quotient or merely enumerating products of a finite seed.
