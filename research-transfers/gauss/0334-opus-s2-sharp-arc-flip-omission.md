# Transfer 334 — exact arc-flip complement correction, with sharp first failures

Source [Opus March 5 S2](https://github.com/eliottcassidy2000/math/commit/d38c2e025baefde64a68e738ccbeeb5dcca6a0cb), which calls the verified-through-seven formula general. It weights the changed triangles by their complementary Hamilton count but leaves longer changed cycles unweighted. The missing factor first matters at order eight, exactly.

Let e=i→j in T; T' reverses e. Index lost odd directed cycle occurrences C using e by plus sign, and gained odd directed cycle occurrences C using reversed e by minus sign. Write H_empty=1. The true formula is
    H(T)-H(T')=2 sum_C sign(C) H(T[V minus C]).
Proof: all packs avoiding the changed edge are the same. A pack that uses it has a unique member using it, because its cycles are disjoint. That member has two colors, and the remaining pack lives on the untouched complementary vertices. Applying OCF on those vertices gives the formula. It agrees with the March triangle term because the lost-minus-gained triangle indicator at x is -s_x. The precise omitted correction is
    2 sum_(|C|>=5) sign(C)(H(T[V minus C])-1).
Every summand is a multiple of four by Rédei, and is zero when its complement has at most two vertices. At n=8 the correction is exactly 4 times the difference in the numbers of disjoint (changed five-cycle, complementary triangle) pairs. Thus the source holds at all n<=7 and modulo four at all orders, but not as an unrestricted equality.

## First failure, simple and strongly connected witnesses

Take a transitive five-vertex shore with its extreme arc reversed, and put it before one directed triangle by ordinal sum. Flip the return arc back. The first shore has three directed triangles and one directed pentagon using its return (the internal subset has odd size), and has H=9 instead of 1. The second shore has H=3. Actual difference 24; the archived expression gives 18+2=20; the omitted correction is 4. Inert transitive exterior padding preserves this counterexample at every larger order.

A strongly connected example of order eight, before and after flipping 0→1:
```
01100110
00101110
00010101
11000110
10110100
00000011
00101001
11011000
```
Direct subset Hamilton DP gives 567 and 485, delta 82. The only nonzero s_x is s_4=-1 with H(B_4)=13. Lost cycle counts by lengths 3,5,7 are (1,15,34), gained are (0,8,17). The source predicts 26+2(7+17)=74. The lost changed pentagons with cyclic complement number five, gained number three: missing 4(5-3)=8, correcting exactly to 82. Reachability and all recorded counts were checked directly.

## Sharp all-order congruence hierarchy
Expand every complementary H into its odd-cycle pack polynomial at 2. Keeping only changed packs with at most r cycles gives the correct answer modulo 2^(r+1) universally. The exact first possible failure as equality is order 3(r+1): there cannot be r+1 disjoint odd cycles with fewer vertices, and at that order take the ordinal sum of r+1 directed triangles, then reverse an edge of the first. The unique changed full pack of r+1 cycles contributes precisely 2^(r+1), with no higher pack. Thus the modulus and physical threshold are both sharp for every r>=1. This is an actual construction, not just a formal polynomial truncation.

The particular long-cycle error in the March expression also has an infinite exact ladder: put the one-return five-shore before k directed triangle shores. Its actual delta is 8·3^k; the source formula gives 6·3^k+2. The error is 2(3^k-1); its 2-adic valuation is 2 when k is odd and 3+v2(k) when k is positive even (by elementary factorization/LTE). Every omitted effect is physically realized in a named complementary shore.

## Archive cross-links
[Support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), and [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) emphasize why complements and exact onset must be retained rather than extrapolated from small boards. The peer [five-site count](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) also retains a physical support to recover a missed power coefficient. The present result audits the source's older simplified formula; it does not dispute later OCF proofs or replace the simultaneous-flip identity.
