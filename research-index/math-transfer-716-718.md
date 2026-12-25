# Transfers 716–718: two evaluations are not a flip clock

## Hamilton zero mode at order eight

The first Hamilton moment that sees the flip-chain zero eigenspace at n=8 is **p=3**, versus p=7 for the [score-energy observer](https://github.com/eliottcassidy2000/each-problem/commit/38ca980b5b35dcc09672c3b28411b180ec8202da). Here H counts oriented Hamilton paths with no normalization, and the inner product is the uniform labeled tournament law. The λ=0 grade is 14 out of 28 edges. H is converse-even; a path uses seven edges, so its Walsh degree is at most six. H and H² therefore miss grade 14.

Take the named support S consisting of all edges from {0,1,2,3} to {4,5,6,7}, except 04 and 05; use the lower-to-higher variable convention. An exact sparse convolution gives
```
[χ_S](128H)^3 = −145440768
[χ_S]H³       = −8877/128 .
```
This detects the zero eigenspace of the unlabeled chain as well: the whole grade projection of H³ is invariant under relabeling, and its named coefficient certifies that it is nonzero. The claim is a finite theorem, not a Hamilton count exclusion.

### Reproduction (integer arithmetic)

Set F=128H. Expand F by listing the 8! permutations and expanding each product of seven factors (1+A_ij). Only masks whose runs all have even length are needed; reversing any odd run gives an involution canceling its contributions. Independently, a named disjoint forest of c nontrivial even-length paths carrying k edges has F coefficient ±2^c(8−k)!, by contracting its paths to blocks, with sign calculated along any directed traversal under the edge convention. The two generators agree on all 36,289 nonzero terms (including the constant).

```python
from itertools import permutations, combinations
from collections import Counter, defaultdict
from math import factorial

edge = {uv:1<<k for k,uv in enumerate(combinations(range(8),2))}
S = sum(edge[i,j] for i in range(4) for j in range(4,8)
        if (i,j) not in {(0,4),(0,5)})
F = {0:factorial(8)}
for lengths in [(2,), (4,), (2,2), (6,), (2,4)]:
    k, c = sum(lengths), len(lengths)
    for p in permutations(range(8), k+c):
        j, x, s = 0, 0, 1
        for length in lengths:
            for a,b in zip(p[j:j+length],p[j+1:j+length+1]):
                x |= edge[min(a,b),max(a,b)]
                s *= 1 if a<b else -1
            j += length+1
        v = s * 2**c * factorial(8-k)
        assert F.setdefault(x,v) == v
assert Counter(x.bit_count() for x in F) == {0:1,2:168,4:5880,6:30240}

groups = defaultdict(list)
for x in F:
    o = x & ~S
    if x and o.bit_count() <= 2:
        groups[o].append(x)
result = terms = 0
for a,A in groups.items():
    for b,B in groups.items():
        if a>b or (a|b).bit_count()>2:
            continue
        for x in A:
            for y in B:
                if a==b and x>=y:
                    continue
                z = S^x^y
                if z in F:
                    terms += 1
                    result += F[x]*F[y]*F[z]
assert (terms, 2*result) == (142974,-145440768)
```

No entry in a contributing triple can be the constant, since two supports span at most 12 edges. The three supports must be distinct, since repeats would leave at most six edges. Any edge outside S appearing in their union consumes at least two of their at most 18 occurrences, in addition to the 14 required in S. Thus the union outside S has size at most two, establishing completeness of the filter. The loop counts each unordered triple three times, whereas the cube uses six orders. This proves the final multiplier two.

## Hamilton drift cannot be a smaller additive induced deck read

In answer to the additive version of the [one-flip drift question](https://github.com/eliottcassidy2000/each-problem/commit/d9dcd4b023d4130cabd7bad70c2138571e2a63a8): for every n≥5 the full vertex set is necessary for a linear combination of induced-card statistics (also with arbitrary named weights). Indeed all its Walsh supports live on at most k vertices if the cards have size at most k. For odd n take the whole spanning path of even length n−1. For even n≥6 take two disjoint spanning-together paths of lengths 2 and n−4. The contraction coefficient is nonzero in H by the preceding block argument. The drift (P−I)H multiplies this coefficient by −2|S|/binom(n,2), so it survives. More generally a polynomial of degree d in k-card counts needs dk≥n: each term only sees the union of d cards. This does **not** rule out a nonlinear decoder of unbounded degree from an unmarked deck.

## Historical transfers 716–718

* [716 / S19d: molecular independence polynomial](https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df). Retain the comparison of the x=1 and x=2 evaluations on the same conflict graph, not a claim that either scalar is a dynamic flip register. A decomposition of H(T) by its conflict graph is a statement at a fixed T; powers of H as an edge-sign function are the different operation used above.
* [717 / S19e: alkane path recurrence](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8). Deletion of the terminal path vertex gives P_n=P_(n−1)+2P_(n−2), with P_0=1,P_1=3, hence P_n=(2^(n+2)−(−1)^n)/3. Integer roots at x=2 are not unique among fugacities: they occur at every x=j(j+1) for nonnegative integers j.
* [718 / S19f: cycle/path comparison](https://github.com/eliottcassidy2000/math/commit/a85510fb133177a13e259d512396589094928a02). For a cycle n≥3, cutting at one site gives C_n=P_(n−1)+2P_(n−3)=2^n+(−1)^n. The ratio at x=2 is 3/4 asymptotically; for x≥0 the general ratio is (r₊−r₋)/r₊²= (2r₊−1)/r₊², decreasing as r₊>1 increases. At any s≥3, a union of long enough components (path n+2≥s, cycle n≥s) with total vertex count V and P path components has evaluation modulo 2^s exactly (−1)^(V+P)3^(−P). Indeed each factor reduces to one signed unit. Since 3 has order 2^(s−2) modulo 2^s (square to 9 and successive squaring raises the valuation of 3^(2^k)−1 by one), and −1 is not in its subgroup modulo 8, the residue records P mod 2^(s−2) and the sign. This concerns those conflict-graph shapes when prescribed; it does not say that all abstract path/cycle collections occur as tournament conflict graphs.

Three independent comparison sources: [the Newton polygon's two constant-term branches](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215), where a coefficient test is not a global identity; [the exact endpoint of the Bonferroni ruler ladder](https://github.com/eliottcassidy2000/math/commit/ef0d52805df0625411eb62bdec05f02dcf34423e), where the higher-order test sees what the first projection loses; and [parity-dependent half-tiling recurrences](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1303-from-kind-pasteur-2026-06-22-kps-s31r-the-3-modes-are-pari.md), which suggest keeping the odd spanning path separate from the even two-path witness. The concept atlas's perspective ladder already separates marked deletion from unmarked deck multiplicity; the new obstruction measures the vertex support a product of bounded-card reads can actually reach.

Next manifest index: 719.
