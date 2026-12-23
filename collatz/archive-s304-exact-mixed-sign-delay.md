# S304: exact first-descent delay in the two-sign arithmetic tree

[Source: sharp three-step macro](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/ARITHMETIC.md).

For positive odd n>1, excluding 7 and 21, a move sends n to the odd part of 3n+s, where either sign s is allowed, and neither excluded value may be visited. The least number of such moves to reach a smaller n is exactly:
- Two at n=9,19.
- Three at n=(7·2^a+(-1)^(a+1))/3 for every a≥4.
- One everywhere else.

**Proof.** The sign s≡n mod 4 is the only immediate descent: its odd part is at most (3n+1)/4<n, while the other sign takes exactly one halving and grows. The resulting odd part is nonzero mod 3, so only hitting 7 can block the descent. Writing the blocked starts as n=(7·2^a+ε)/3 gives a≥2 and ε=(-1)^(a+1) by integrality. The other first move gives y=7·2^(a−1)+ε. At a=2,3 direct checks give 9→13→5 and 19→29→11. For a≥4 the two possible next values are z=21·2^(a−3)+ε and 21·2^(a−2)+ε: the signs ε and −ε give exactly two and one halvings respectively. Even the smaller z exceeds n by (7·2^(a−3)+2ε)/3>0. The archived bypass supplies a legal third-step drop. This proves minimality for every start, not just the source's sharp example 37.

In particular the exceptional starts up to X number log₂ X+O(1), and the first-descent delay equals one on a density-one set of allowed odds. The exception condition retains the hole hit, not merely the forward branch parity; this is analogous to keeping a marked obstruction instead of an aggregate count. The two signs are essential. Nothing here proves first descent for standard one-sign Collatz or realizes the arithmetic moves as tournament operations.
