# Rising Collatz repeats: a short variable-length window with no cross-center joins
Peer [fixed-length two/three repeat cutoff](https://github.com/eliottcassidy2000/each-problem/commit/50d77244fb4c37d4427469650a6d67029164e89f) and [physical suffix join](https://github.com/eliottcassidy2000/each-problem/commit/7ef4ae9589b505e982096de8965bfe39ddb906db).
For a shortcut parity word W of length l and a odd bits, write T^l=(3^a x+B_W)/2^l. If W is rising (3^a>2^l), its rational fixed center is c_W=B_W/(2^l−3^a), a 2-adic integer with 3-adically unit denominator. A physical endpoint after r repeats lies in z≡c_W mod 3^(ar), as the peer endpoint calculation proves.
For two rising words W,V of lengths l,L and odd counts a<=b (relabel), put δ=B_W(2^L−3^b)−B_V(2^l−3^a). If δ≠0, a shared endpoint after r repeats of each yields 3^(ar)|δ. Since both intercepts nonnegative and both denominators negative, 
|δ| < max(B_W 3^b,B_V 3^a)
≤ 3^(a+b) max(2^(l−a),2^(L−b)),
using B_W≤2^(l−a)(3^a−2^a). This expression yields the exact sufficient inequality
b + max(l−a,L−b) log_3(2) ≤ 2a
for three-repeat disjointness.

There is a clean **all-length window**. Let n be the minimal allowed length and M the maximum, and c=log_3 2. Then:
- b+(l−a)c ≤ M+c(l−a)
- b+(L−b)c ≤ L ≤ M.
If M≤c(1+c)n, then since a>c l and l≥n, we have M≤c(1+c)l<(2+c)a−c l. Thus both bounds <2a, and |δ|<3^(3a). Three repeats of genuinely different primitive centers cannot share any integer endpoint within this window. Numerically c(1+c)≈1.029. A fully rational sufficient window is M≤41n/40, since 2^100>3^63 proves c>63/100 and .63*1.63>41/40. This proof uses no floating comparison.
If δ=0, the common rational fixed point is integral 2-adically, and its unique deterministic 2-adic shortcut parity tape is periodic with both words. Two periodic prefixes of the same infinite tape are powers of a common primitive word (take gcd of periods). The centers are then genuinely identical, so deduplication by primitive word is essential; no bound for two differently named powers of the same word is claimed.

Consequently for a bank of primitive rising words of varying lengths in the rational window, the union of r>=3 endpoint classes has exact natural density sum_W 3^(-r a_W), with no overlap or independent-phase assumption; all sufficiently large endpoints in each class realize that word's literal repeats. This remains a free-source repeat exclusion, not a statement that arbitrary fixed positive orbits eventually descend. The width constant is sufficient, not proved optimal.

Next: determine the first length-spread ratio at which three-repeat disjointness fails, if any, and whether the joint two-ended congruence further increases the window.
