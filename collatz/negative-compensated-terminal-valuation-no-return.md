# An unbounded mixed-step negative Collatz bank has no nontrivial return

Let T be accelerated odd Collatz with exact valuations. In addition to the three [known negative-cycle banks](https://github.com/eliottcassidy2000/each-problem/commit/d08aeaae57c359fbf010933cdbeec5d6575fa597), allow *every* native valuation block of the form 1^j a, with j≥1, a≥2, and net multiplier 3^(j+1)/2^(j+a)>1. Here the last individual step is contracting, and j,a are not bounded. Every new block is **nonincreasing on every negative odd integer where it is legal**, not just in the convex hull of the known cycles. Every closed composition in this enlarged bank consists exclusively of loops at its block endpoints.

## Arithmetic certificate

If x is negative and the last valuation is a≥2, x≠−1 because −1 takes valuation 1 forever. The first j exact valuation-one steps force x+1 divisible by 2^(j+1). Write x=−1−2^(j+1)c, c a positive integer. After those steps y=−1−2·3^j c. Its next numerator is −2(1+3^(j+1)c). Thus the final valuation is exactly a iff
```
3^(j+1)c ≡ 2^(a−1)−1  (mod 2^a).
```
Put D=3^(j+1)−2^(j+a)>0 and A=2^(a−1)−1. The same congruence is D c≡A mod 2^a. Because D c>0 and A is the least positive representative, D c≥A. The block endpoint x' satisfies the exact identity
```
x'−x = (A−D c)/2^(a−1),
```
which is therefore an even nonpositive integer. No enumeration of native residues is needed. Equality means precisely c=A/D, so for each (j,a) there is at most one negative loop. Conversely, if D divides A then this value of c verifies the exact first j valuations and the final valuation, giving that loop. This statement does not classify all (j,a) with D|A.

In the earlier three banks the anchors z are negative and every native start is ≡z mod 2q. Since −1−z<2q for every anchor, **no** negative native start is above its own anchor; expanding slope hence makes every such block nonincreasing globally on negative integers. Thus a composition of any of the old and new blocks cannot make a nontrivial return. The proof allows a contracting final *step* within each new block but not arbitrary net-contracting blocks. On positive inputs the net-expanding blocks increase, which does not resolve the rest of the positive orbit.

To see why the expanding condition matters, for (j,a)=(1,3), x=−13 has legal word (1,3): −13→−19→−7, which increases by six. Such a net-contracting block is not covered. Exact replay: j=1…22, a=2…20, c=1…1024, retaining only D>0 and the native congruence, gives 10,314 comparisons with the formula; only (1,2) gives a loop in this finite clock box.

Three archive mechanisms: [reference-word observers](https://github.com/eliottcassidy2000/math/commit/fa41803eeb671b34d7c0c2d350f983186ae9dc41) keep the actual final valuation rather than a multiplier; [the prefix-free stride-six tariff](https://github.com/eliottcassidy2000/math/commit/27468f6387ace8374e6b2cfac2796e8dfc808e4c) distinguishes a return's final letter from its long prefix; [terminal probes](https://github.com/eliottcassidy2000/math/commit/93894a0d75e47abd7ae8b534d00e7cd5e4eb184d) retain just the endpoint congruence needed for the sign. The [peer's positive semigroup fence](https://github.com/eliottcassidy2000/each-problem/commit/377c2ea9fa75d5efc7724613d408c97677443d6b) is complementary: a physically legal cylinder and a formal affine word remain different data. This result does not rule out arbitrary mixed expanding/contracting itineraries or establish Collatz convergence.
