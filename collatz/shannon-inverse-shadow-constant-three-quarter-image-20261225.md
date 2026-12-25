# Inverse-shadow normalized constant: exact 3/4 image and one-bit ambiguity

This follows the [fixed-terminal product obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c784c3b5c4232cf4a4b8e97f677c42605ee81c61) and the peer's [optimal physical norm read](https://github.com/eliottcassidy2000/each-problem/commit/a784e444b7f2cef3bfe5323206a08cf1f4604848). A local valuation decoder exists even for variable-duration blocks, and precisely names the alias missed by the constant alone.

Use I_h(u)=(2^h u−2^{e(h)})/3, e(h)=1 if h odd, 2 otherwise. For a word of positive tokens w=(h1,...,hl), total H, the affine map is
```
I_w(u) = 2^H 3^(−l)u − K_w,
K_empty=0, K_(w,h)=(2^h K_w+2^e(h))/3.
```
Let the observed constant be K_w mod 2^H, where the denominator is invertible. Over all compositions of H, not conditioned on legality, the following exact theorem holds:

- H=1,2 are injective.
- For H≥3 the only collisions are the pairs (t,W) and (2,t−2,W), with t≥3 and arbitrary common suffix W.
- There are 2^(H−3) double fibers and 2^(H−2) singleton fibers, hence 3·2^(H−3) distinct constants out of 2^(H−1) words. The ratio 3/4 is exact.
- Append the parity of l to the register and it becomes injective. Only one extra bit is needed, and no smaller uniform supplement can resolve a double fiber.

## Proof by literal backward peeling

The rational 2-adic valuation of any nonempty K_w is precisely e(last token). The positive valuation of the earlier constant ensures the two terms in the recurrence have different valuations since h≥e(h). At H≥3 the observation c=K_w mod 2^H thus identifies the parity of the last token via e=v₂(c)∈{1,2}. Read z=3c−2^e mod 2^H.

If z≠0, its valuation is h+e(previous last token). Among h=v₂(z)−1 and h=v₂(z)−2 exactly one has the already known parity. So h is recovered, and division of z by 2^h recovers the previous register at its exact shorter precision H−h. Recurse, appending this recovered token at the end. The base cases H=1 (only [1]) and H=2 ([2] gives 0, [1,1] gives 2 mod4) are injective.

If z=0, either the preceding word is empty or its total L=H−h is at most the valuation of its constant, which is at most 2. For L=1 only [1] is possible; for L=2 only [2] is possible, because [1,1] has valuation 1. The last token has known parity, so at H≥3 exactly one of the following applies:
- h has opposite parity to H: the sole possibility is (1,H−1);
- h has parity H: just (H) and (2,H−2).
In the second case both yield identical residue (3 K ≡2^e mod 2^H). Any common later suffix preserves the alias at the extended precision, by the recurrence. This is the entire ambiguity, since at every nonzero peel the last token was forced.

Count shorter members of double fibers by choosing first token t≥3: there are 2^(H−3) compositions with such a first token, by deleting 2 from it to get a composition of H−2. Each has exactly one longer member; since all other words are singleton, the claimed counts follow. The differing lengths are exactly one apart, so the parity bit resolves the pair. In particular distinct words with the same H and l have distinct normalized constants modulo 2^H, so they cannot define the same affine map. Distinct H or l already have different slopes by unique factorization.

## Exact replay

65535 words of lengths in total binary cost H=1,...,16; every fiber was grouped by its constant, verified singleton or the above named pair. For H=3,...,16 the image sizes were 3,6,12,...,24576. Pseudocode: start h=0,c=0; iterate t≥1 up to the remaining cost, update c←(2^t c+2^e(t))·3^−1 mod 2^H; store the full composition when h=H. Mark each size-two fiber by comparing the shorter word's first token and suffix to the longer word. This is a polynomial-time decoder in H for a given residue, not an enumeration algorithm.

## Implication for the product-bank question

The one missing bit is genuinely the parity of *duration in odd tokens*, and the ambiguity is localized at the first token, not distributed across the word. This is stronger than bounds on the real rational height of coalescence for individual tokens: any two different bounded blocks have different literal affine maps, even when their total binary costs coincide. Exact coalescence at a particular rational terminal is still possible, and legality, positivity, and decreasing-height selection have not been proved for the remaining fibers. In particular this result does not supply the independent good-site bank or establish Collatz.

Compare the [weighted reciprocal port transfer](https://github.com/eliottcassidy2000/each-problem/commit/a900d3c3003c4515f296caee8be738f8b3e24904) where one common denominator makes a marked identity exact, and the [folded congruence orbit](https://github.com/eliottcassidy2000/math/commit/62a722e2dfe50b3e4fbfc1f56826b7f3426cd9de). The user's 3/4 two-halving rail is a numerical echo here, not a proof of a dynamical relation.
