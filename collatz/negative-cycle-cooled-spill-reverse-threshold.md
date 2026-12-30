# Negative-cycle tariff at the actual two-halving spill

Companion to [negative-cycle reverse tariff](./negative-cycle-exact-reverse-tariff.md), commit 29a5752072045080cb0a3001a2b5ac30e965aafc. This closes a uniform reverse-height exclusion through **1 to 2L accelerated odd inverse edges** for the original rising 110 family after its two-even cooling spill, with no exponent cap. It is not an unrestricted Collatz statement.

Let L>=1, m>=1 with m≡1 mod8. Put

    y=8^L m−5, z=9^L m−5, w=z/4.

The positive shortcut orbit rises by L 110 blocks from y to even z, then has exactly two even steps: z≡4 mod8. The cooled vertex w is odd. The last odd before the even z is v=12·9^{L−1}m−7. The accelerated exponent from v to w is4 (the previous complete blocks have exponents1,2).

## 1. Pre-spill odd vertex

Even as a formal arithmetic coordinate, z has the integral inverse step with exponent2 to v=(4z−1)/3. The tariff proof at z requires only that the formal inverse expressions are integral and positive, not that the initial z is odd. Thus prepend this arithmetic exponent2 to any inverse word from v of length r<=2L−1. The combined word at z has length<=2L and is negative-seed admissible. If it deviates from the alternating rail anywhere, the earlier proof gives x>=2y+1, with equality attainable for L>=2 by deleting the first exponent2 from the earlier sharp word. This handles the last odd before the two-even spill.

## 2. Cooled odd vertex exact threshold

**Theorem.** For every L>=10 and m≡1 mod8 as above, no nonempty admissible accelerated inverse word of length 1<=r<=2L from w has a positive odd endpoint x<y. For every 1<=L<=9 there is such an endpoint at length one. The threshold ten is exact, for this specified inverse-depth bank.

Proof: w is congruent to −5/4 mod3^{2L} in the 3-adic integers. Every admissible inverse word of length<=2L therefore transfers to that negative rational seed. Its first exponent is even since w≡1 mod3.

If the first exponent a>=4, reducing it by2 gives the same actual endpoint after the first edge from formal z, because 2^a w=2^{a−2}z. The entire word now falls under the earlier negative cycle result at z: a cycle-lift word has endpoint at least y; every noncycle-lift word has endpoint at least2y+1. This includes immediate-fresh words with higher first exponent.

The remaining first exponent is a=2. Then the first actual endpoint is

    x1=(4w−1)/3=3^{2L−1}m−2,

while its transferred reference magnitude is n=2. (This even reference magnitude is a formal residue lift, not an accelerated odd state.) The inequality x1<y is equivalent to

    m(3^{2L−1}−8^L)+3<0.

It holds for every 1<=L<=9, and fails for every L>=10; 3^{17}<8^9, 3^{19}>8^{10}, the ratio (9/8)^L/3 increases, and the negative integer difference for L<=9 is at least5 in absolute value. This proves the sharp negative cases.

If continuing from reference n=2, the next exponent must be even. Exponent2 gives reference magnitude3 and actual endpoint

    x2=4·3^{2L−2}m−3.

This is greater than y for all L>=10 (ratio (4/9)(9/8)^L>1 there). No further edge is admissible on this branch since the next actual endpoint is divisible by3, as is reference magnitude3, whenever the word would have length>=3<=2L.

If the second exponent is at least4, the second reference magnitude is odd and at least11. Its accelerated forward 3n−1 orbit reaches1 in one edge, since 3n−1=2^{a+1}; it never enters the 5,7 cycle. Every subsequent odd reference ancestor is at least9: 1 and3 forward-reach1 without passing this second reference vertex, and 5,7 stay in their own cycle. The same sharp local logarithmic inequality

    a−3/2 > log_2(n'/n)

holds on each remaining edge starting from reference2: its first use has 2^a n>=32, and the subsequent uses have n>=9. Telescope after the initial exponent2. With total exponent sum S and final reference magnitude n>=11 this yields

    S−3r/2 > 1/2+log_2(n/2) >= 1/2+log_2(11/2) > 5/2.

Since the excess lies in half-integers, S−3r/2>=3. Also

    n <= sqrt(2)·2^{S−3r/2}.

Put lambda=2^S/3^r. The exact affine lifting identity is

    x=lambda(w+5/4)−n=lambda·9^L m/4−n.

As r<=2L, we have n<=sqrt(2) lambda(9/8)^L and lambda>=8(8/9)^L. The lower bracket is positive, so

    x >= lambda[9^L m/4−sqrt(2)(9/8)^L]
      >= 2·8^L m−8sqrt(2)
       > 2y−2.

For odd x this gives x>=2y−1, which is greater than y for L>=10. All cases have now been covered, including terminal multiples of3 at the last edge.

## Scope

This excludes every short reverse rival at the cooled vertex w through 2L *accelerated odd edges*, on the long 110 family L>=10. The first exponent2 gives an explicit surviving smaller ancestor for L<=9, matching the earlier small-k join boundary. The result does not exclude longer paths, mixed meetings at other vertices or arbitrary forward words. It does not prove that this family, or Collatz in general, eventually descends by its forward orbit.
