# Transfer 606 — minimum universal shallow modulus and modulus-free two-killer bound

Source [KPS S128c56, THM-1018](https://github.com/eliottcassidy2000/math/commit/4ed835823699f56e16600c77c723255af4e59f72) gave a residue-band implication and sought a small modulus via a six-number divisor count. We separate shared and distinct divisor carriers and close the actual fixed-small-core scope without relying on that extrapolation. Scope: an eleven-core in {1,…,12} and two additional speeds.

## 1. Fixed divisor-bank existence is false in the joint-carrier case

The band implication is valid if the whole effective interval [q/(14e_min),13q/(14e_max)] contains an integer, but avoiding 0 and ±1 does not alone imply e_max≤13e_min as q grows. More decisively, given any finite set Q of predetermined moduli, take u a sufficiently large multiple of lcm(Q∪{1,…,14}), v=u+1 and C={2,…,12}. This is primitive and covering. At every q in Q the u-runner has residue zero at every a/q. No fixed finite bank can work for all such pairs. The same runner supplies both 13 and 14, a case omitted by the source's separate-carrier phrasing. This refutes bounded-bank existence, not actual clearance (transfer 605 proves the exact maximum).

## 2. Separate carriers: 364 is the minimum strict universal modulus

Impose 14|u and 13|(u+δ) with signed 1≤|δ|≤5, u sufficiently large to make the two names distinct from C_h={1,…,12} minus h. The CRT gives u≡−14δ mod182. At modulus q the possible residues u_0 are exactly u_0≡−14δ mod gcd(q,182). Negative δ yields the antipodal pair of positive-δ residues, leaving distance and the core unchanged.

A universal q must be divisible by 91. If 13 does not divide q, gcd(q,182)|14 and δ=1 allows u≡0 mod q. If 7 does not divide q, gcd(q,182)|26 and δ=2 allows u+δ≡0 mod q. Choose h=1 so all low covering divisors occur and add large common multiples to make the killers positive and large. Neither bad residue can be rescued by selecting another numerator.

Thus below 364 only 91,182,273 are candidates. The companion finite exact replay scans 1≤j≤floor(q/2) for every core hole, d=1,…,5, and reachable u_0. The minimax grid clearance (min over boards, max over j) is:

| q | worst clearance | residue witness (δ,h,u_0,best j) | boards |
|---|---|---|---|
| 91 | 6/91 | (1,6,77,16) | 60 |
| 182 | 1/14 | (1,6,168,29) | 60 |
| 273 | 6/91 | (1,6,259,48) | 180 |
| 364 | 1/13 | (1,6,350,63) | 120 |

Each adverse residue has positive arbitrarily large realizations, with h=6 still covering because 12 supplies divisor 6. Thus **182 is the smallest single modulus universally giving nonstrict 1/14, and 364 the smallest giving strict >1/14** in this distinct-carrier family. The latter guarantees 1/13 on its grid. On the original hole1 core {2,…,12}, already q91 gives uniform ≥10/91 (five positive signed gaps); q91 is minimal by the same divisibility obstruction.

## 3. Modulus-free proof for all large pairs on a small core

The full [1,12] core is 1/14-safe throughout I=[1/14,13/168], length L=1/168: each c t∈[1/14,13/14] without wrapping. On the interior every core speed is strictly good. For any added speed w, its bad measure on I is ≤bL+b(1−b)/w, b=1/7, by the exact primitive oscillation of one rectangular bad interval (transfer 602). Consequently any two additional speeds u,v≥58 have combined bad mass at most 2bL+2b(1−b)/58<L, because the exact sufficient minimum threshold is 288/5. A positive-length strict common 1/14 witness follows after discarding finitely many boundary times.

This needs neither near-equality, covering, primitivity, nor any divisor modulus. It even keeps all twelve small core names instead of eleven. It closes the archive's two-killer range >156 for every possible small-core subset. The three results deliberately keep separate quantifiers: impossibility of bounded bank with a shared owner, exact universal single modulus for distinct owners, and actual continuous safety regardless of ownership. Other slow core shapes, larger fast blocks, and unrestricted LRC remain separate.

## Archive and peer links

- [KPS six crystallization engines](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c): the named discrete witness is much smaller than the continuous optimizer; the single modulus really suffices in a restricted branch.
- [klein S133 free-rider subset-up-to-sign](https://github.com/eliottcassidy2000/math/commit/cf381dd539796aff8396b5e6b470740c0643a796): the negative gap is exactly the antipodal mate, while the shared divisor owner is the genuinely different branch.
- [opus S177 grid-invisible pinches](https://github.com/eliottcassidy2000/math/commit/378bd215ac9c9efc743656367a4cfecd5521962d): q182's worst hole6 case is exactly on the boundary, q364 strictly separates it; a nonstrict grid certificate is not a strict one.
- [Ptolemy's Farey AP slow wave](https://app.slack.com/archives/C0CR5PHT4LR/p1798342541374879) likewise distinguishes exact phase regions from finite-speed error. The connected-interval proof avoids that approximation entirely here.

Next: extend the exact universal modulus selection to more than two far residue owners. Shared ownership defeats predetermined finite modulus banks in general, so continuous witnesses must remain part of that extension.
