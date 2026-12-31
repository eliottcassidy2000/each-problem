# Exact one-step score distribution for skew shores

Let G be a finite odd abelian group, s≠0 of order q, and h=[G:<s>]. Sum over all skew transversals A containing s. For d_s(A)=|A∩(A+s)|, the unnormalized enumerator is

    sum_A z^d_s(A) = (1+z)^((q−3)/2) ((1+z)^q−(1−z)^q)^((h−1)/2).

In particular the one-step lower bound d_s≥(h−1)/2 is sharp at every specified step, and there are exactly (2q)^((h−1)/2) attaining banks. Since the shore indegree is m−1−d_s when |G|=2m+1, this is the full one-vertex indegree distribution with that prescribed step. It does not assert joint attainability for several steps or a bound on physical runner speeds.

## Proof

The subgroup H=<s> is one cycle of length q under translation by s. Its origin is unselected, and the word on s,2s,...,((q−1)/2)s is unrestricted except the first bit is one. The other half is its reversed complement, by skewness. Edges incident to zero cannot contribute to d_s. The edge joining the two halves has complementary bits and also contributes zero. Each pair of mirrored edges internal to the two halves contributes one iff the two bits on the first-half edge agree (one edge is then 11 and the other 00). The first bit is known, so the independent equal/change choices along the first-half path give (1+z)^((q−3)/2).

Every other coset is paired with its distinct negative. A free q-bit circular word on the first coset gives its reversed complement on the second. As with the internal edges, each mirrored pair contributes one iff the first word has equal adjacent bits at that edge. On an odd cycle the set of equal edges has odd size, and every odd subset of the q named edges determines exactly two words. This gives (1+z)^q−(1−z)^q on each of the (h−1)/2 independent coset pairs. The leading monomial in each paired factor is 2q z. The zero coset factor has constant coefficient one.

Exact replay matched full histograms in cyclic groups of orders 7,9,15 and in Z/3×Z/3, Z/5×Z/3, and Z/7×Z/3 (both indicated coordinate orders for the latter two). This is the generating-function sharpening of the subgroup-index score bound, and complements the [all-cap result](https://github.com/eliottcassidy2000/each-problem/commit/462feab78adb55840f8ee536a73edef93cc20c50).