# Transfer 606 — saturated triangle flip is a two-color stock with an exact parity ladder

Source [KPS S68](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). Its order-five triangle/5-cycle coupling arises when an arc reversal changes all n−2 incident triples in the same direction. We extend that exact saturated case to every order, including the contributions of disjoint packs.

Let u→v be the flipped arc, W all other m vertices. Suppose Δc3=m>0. Every triangle containing u,v must be gained; hence u→w→v for every w∈W. Before reversal u is source and v sink, neither lies on a directed cycle. After reversal, every new cycle traverses v→u, then follows a directed path in a nonempty subset S⊆W, and returns to v. Its length is |S|+2, odd iff |S| is odd. For P the odd-cycle packing polynomial this gives the exact formula

`P_after(x)−P_before(x)=x ∑_(S⊆W, |S| odd) H(W[S])P_(W−S)(x).`

At most one new cycle can be used in a disjoint pack because all new cycles share u,v. The rest of that pack is exactly on W−S. This proves the formula including all higher packing coefficients. In particular Δc_(2r+1)=∑_(|S|=2r−1)H(S), hence Δc_(2r+1)≡C(m,2r−1) mod2 by Rédei. At m=3 the gain of 5-cycles is H(W)∈{1,3}, as the archive observes.

## Two-color stock and divisibility

At x=2 the difference in Hamilton counts is
`ΔH=2∑_(|S| odd) H(S)H(W−S)=∑_(all S) H(S)H(W−S)=∑_F 4^|F| 2^(m−|V(F)|),`
where F ranges over disjoint directed odd-cycle packs of W. To prove the middle equality even when m is even, take the alternating difference of the two subset parity sums. Expand both H's by the odd-cycle packing identity and then sum over a fixed F. Every packed cycle can independently choose one of the two shores; its odd number of vertices contributes sign +1 or −1 according to shore. Every unused vertex similarly chooses a shore, giving opposite signs. At least one such unit exists for m>0; the alternating sum is zero. Without signs each cycle gets its two original colors and its shore assignment, hence weight 4; every unused name gets weight 2. This proves the rightmost identity directly. It is the [two-run fiber register](https://app.slack.com/archives/C0CR5PHT4LR/p1798187018899019) plus 2H(W), and a one-block case of [Shannon's wrapped-stock parity law](https://github.com/eliottcassidy2000/each-problem/commit/c4d623bc0edd33e69e02a515a29996f2fb3196d2).

The minimum ΔH is exactly 2^m, attained iff W is transitive (the empty pack always contributes that value; every extra cycle gives positive mass). This is a global sharp lower bound for a triangle-saturated reversal, not merely an arc count.

For odd m≥3 every summand has exponent m−|V(F)|+2|F|≥2. Only a single spanning odd cycle contributes at exponent 2. Thus
`ΔH ≡ 4 c_m(W) mod 8.`
For even m≥4 each exponent is at least 3; only a single directed (m−1)-cycle contributes at exponent 3. Thus
`ΔH ≡ 8 c_(m−1)(W) mod 16.`
Here c_j counts actual directed cycles, not supports. These are exact full-order divisibility tests. For m=1,2 the values 2 and 4 are immediate from the empty pack. The opposite saturated reversal has the negative gain. Less-than-saturated changes need an additional signed path register and are not covered.

## Archive cross-links
* [Weak seven-arc moment barrier](https://github.com/eliottcassidy2000/math/commit/8946b87d1fa5ec392f05c7722341847ee75fc2bb) distinguishes an aggregate bound from exact support constraints.
* [Chebyshev parity sieve](https://github.com/eliottcassidy2000/math/commit/86978ccc91adf3b9af4c517eb80cac31eac76d91) cautions that genuine congruences need position structure; here the full covering pack determines the first surviving binary slot.
* [Parity-tamer staircase probes](https://github.com/eliottcassidy2000/math/commit/0e734925d35cd80a46442e091d0a8f6e896d7d73) retain the literal 2-adic tower.
The [physical link jet](https://github.com/eliottcassidy2000/each-problem/commit/97460ca1d0e14c5d816daf12656bf74a6f782bc2) is the corresponding ternary complement construction; neither arithmetic read settles general Chan–Pak.