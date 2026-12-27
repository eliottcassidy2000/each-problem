# The cyclic collar exposes the path counts it was meant to hide

The [full odd-length arc-profile collision by ordinal joins](https://github.com/eliottcassidy2000/each-problem/commit/854b131cd1668a2464f0fc81e67f816c6931ab4b) is not strong. A common strongification, used successfully for shorter profiles, wraps an n-vertex base A as the directed three-way join

    A → x → L → A,

where x is a singleton and L=(l_1,...,l_r) is a transitive tournament in forward order. This note proves that the full sorted arc-profile cannot identify two such collars whose bases have different Hamilton counts, for r≥2 and r≠n. For r=1 this also holds when n is odd. The published ordinal relation is separated by a nine-cycle count for every r≥1 and any common padding.

## Recover all path sizes from two sorted arc tuples

Write P_j for the number of simple directed paths on j vertices in the base, with P_0=0 and P_j=0 outside 1≤j≤n. In particular P_1=n, P_2=binom(n,2), and P_n is the Hamilton count. Every directed cycle that meets two blocks goes through x exactly once, uses a nonempty increasing word in L, and a nonempty path in A. For an edge x→l_i the odd q-cycle coordinate is therefore

    C_q(x→l_i) = sum_{h=0}^{r-i} binom(r-i,h) P_(q-2-h).

All these edges have triangle coordinate n. No other edges do when n≥2 and r≠n: an A-edge lies in at most n−2 triangles, L is transitive inside, an edge from L to A has one triangle, and an edge from A to x has r. Within this extracted group the five-cycle coordinate is

    P_3+(r-i)P_2+binom(r-i,2)P_1,

strictly increasing in r−i. Thus one finds x→l_r and, when r≥2, x→l_(r−1) without retaining names. The first gives every odd P_j by q=j+2; the difference of the second and first gives every even P_j by q=j+3. These lengths occur within the collar's order. When r=1 and n is odd the first tuple alone gives P_n. This is a no-go for this common collar on unequal-H bases, not a proof of the strong version of the full-profile conjecture.

## Exact collision failure at nine cycles

The seven factors in the ordinal relation have triangle counts 1,2,3,4,4,5,4. Their disjoint triangle-pair counts are 0,0,0,0,0,0,1. These are obtained by listing triples and testing whether their vertex sets are disjoint. With the source's signed multiplicities, total triangle count ties, and the signed difference in disjoint triangle pairs is +11: disjoint pairs from distinct factors contribute all cross products, so the difference is the signed sum of d_33(B)−binom(c_3(B),2) over the factors B. No higher odd cycles than five occur in those ordered bases.

For equal padded base order n, the Rédei–Berge odd-cycle packing formula gives equal P_j for j≤5, and

    ΔP_6 = 44,    ΔP_7 = 44(n−6).

The only differing contribution on six or seven vertices is the two-triangle packing at weight four, with n−6 ways to add a singleton to a six-site pack when counting P_7. The aggregate collar count of simple q-cycles is the old base count plus Σ_{j≥1} binom(r,j)P_(q−1−j). Thus the odd totals through seven tie, but

    Δc_9 = 44[(n−6)r + binom(r,2)].

This is nonzero for every positive r at n≥99, including r=n and padding to even n. In particular the two-singleton strongification already introduces a gap of 4,092 nine-cycles at n=99.

An independent enumeration of rooted cycles on every labeled base of orders 2 through 5 with r=2 verified 6,568 odd arc coordinates against the two path formulas. Named-profile recovery is exact in the stated regime, whether or not the base consists of small strong factors.

## Archive mechanisms

- [Weighted cycle formula](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/01-canon/theorems/THM-5071-weighted-cycle-formula-for-digraph-path-totals-and-one-reciprocal-pair-exclusions.md): separate a single old path from a weighted pack on that path's support.
- [Presence-cube additive rigidity](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md): adding vertices exposes disjoint packing interactions rather than merely summing scalar increments.
- [Strong-module depth floor](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/lagrange-strong-module-depth-sharp-hamilton-cover-floor.md): cyclic ears can force strength while preserving inclusion, but they can expose additional path information. Here the full odd profile precisely reads that extra information through two ports.
