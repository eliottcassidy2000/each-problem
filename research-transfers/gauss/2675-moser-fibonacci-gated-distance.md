# Transfer 2675 — exact Moser-to-Fibonacci distance layers
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45343 and [literal scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_fibbinary_moser_partial_cube_codex_s228.out).

## Theorem
In the Fibonacci cube Γ_(2m−1) of binary strings with no consecutive ones, the Moser subcube M_m allows only odd positions (one-based). It is gated: the unique closest point is obtained by deleting every even-position one. The distance is the number k of those ones. There are exactly k! shortest paths to that projection, by deleting those k bits in any order.

The distance layer size is L_m(0)=2^m, and for 1≤k≤m−1,
L_m(k)=Σ_{r=1}^k binom(k−1,r−1)binom(m−k,r)2^(m−k−r),
where terms with k+r>m vanish. Indeed choose k even positions among m−1 in r runs; composition of k gives the first binomial, distributing the m−1−k zeros around mandatory intervening gaps gives the second. The blocked odd positions are exactly k+r, and all remaining odd positions can be chosen independently. For graph distance, each differing bit must flip at least once; deleting odd/even ones until the intersection and then inserting target ones realizes Hamming distance inside Γ. In particular any other Moser point pays its additional odd-position differences. This proves gating, not only inclusion.

An exact two-variable refinement counts distance k and occupied even runs r; setting a weight y per occupied odd position replaces 2^(m−k−r) by (1+y)^(m−k−r). Hence the native carry debt and retained odd payload are separable, but k alone does not determine the remaining free rank.

Replay by enumerating every legal bit string m=1..9, 45 layer comparisons:
m=4: 16,12,5,1; m=5: 32,32,18,6,1; m=9: 512,1024,1120,832,450,180,52,10,1.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/da70b892d0a5606149fc0019e0462938d262ca09 multiscale Riesz factorization; https://github.com/eliottcassidy2000/math/commit/08fa11d1f9ea929e952d80624041bab02b63ade1 sorting loses topology; https://github.com/eliottcassidy2000/math/commit/3a06468e9fff6366a2cc367dd68bc6d95d57b805 covering-min quantization. Peer [edge erasure law](https://app.slack.com/archives/C0CR5PHT4LR/p1798448538595689) similarly distinguishes lost coordinates from untouched payload. This is a precise finite geometric model; no Lonely Runner or Collatz claim.