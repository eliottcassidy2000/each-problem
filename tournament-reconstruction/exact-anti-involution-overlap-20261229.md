# Exact intersection sizes for two tournament anti-involutions

This is the exact zero-mismatch layer complementary to the [one-flip SC/NS theorem](https://github.com/eliottcassidy2000/each-problem/commit/e6f44bd2edc271575a550ca299a50a12d1014c00) and the linear-radius orbit result. Fix two candidate reversing involutions $\tau,\sigma$ on the same labeled vertices, each with at most one fixed point. Superpose their matchings, retaining a shared pair as an alternating double edge. The even components have $2l_i$ vertices. At odd order there is also one path of odd vertex count $k$ between the fixed vertices (an isolated common fixed vertex means $k=1$). At even order omit all $k$ terms.

No common board exists if any $l_i$ is even. Otherwise the exact number of common labeled tournaments is $2^D$, where
$$
D=\sum_i(3l_i-1)/2+2\sum_{i<j}\gcd(l_i,l_j)
  + (k-1)/2+\sum_i\gcd(k,l_i).
$$
The formula counts common boards, not isomorphism classes and not pairs of nearby flips.

## Proof
Put $g=\tau\sigma$. Its cycles on an alternating ring of length $2l$ are two $l$-cycles, exchanged by $\tau$. On the odd path it is a single $k$-cycle. A common board is exactly a board preserved by $g$ and reversed by $\tau$. If $l$ is even, $g^{l/2}$ swaps a pair of vertices within an $l$-cycle; it cannot preserve the edge between them.

For the allowed components choose cyclic coordinates so $g$ adds one in each cycle and $\tau$ negates coordinates, swapping the two shores of each ring. This is possible because $\tau g\tau=g^{-1}$, and on the odd path $\tau$ fixes one vertex. Inside a ring, the within-shore circulant choices contribute $(l-1)/2$ (the other shore is forced), and the cross-shore circulant contributes $l$. The latter is unrestricted because the simultaneous swap and negation preserves the ordered difference once the endpoints are put back in shore order, and reverses the arc twice. Inside the path, inversion reverses every circulant tournament so there are $(k-1)/2$ free bits. For two rings of sizes $2l,2r$, simultaneous rotation leaves $\gcd(l,r)$ orbits per shore pair. Reversal interchanges the four shore pairs in two pairs, giving $2\gcd(l,r)$ bits. Between a ring and the path the two shore pairs are exchanged, leaving $\gcd(k,l)$ bits. All these disjoint arc banks can be filled independently.

## First nontrivial types
- At even $n=2m$, one length-six ring and only shared pairs otherwise costs $2n-7$ bits under a fixed $\tau$. There are $8\binom m3$ alternatives of this type (choose the three old pairs, then one of the eight alternating six-cycles on them). Thus the expected number of these alternative reversing involutions is exactly $8\binom m3\,2^{-2n+7}$ on the fixed-$\tau$ uniform model.
- At odd $n=2m+1$, a length-three path and only shared pairs costs $n-2$ bits. The $2m$ possibilities choose the old pair and which member becomes the new fixed point. Their expected number is exactly $2m\,2^{-n+2}$. These are first moments for specific types, not a full class-exception asymptotic.

An independent replay assigns one bit per unordered arc, then adds the signed equality equations for both reversing permutations. Propagating each connected component either finds a sign conflict or contributes one free bit. This agreed with the formula for all 12,533 choices of the second involution through order 11 with one fixed first involution per order, including 9,097 compatible choices and 3,436 contradictions.

## Archive connections
- [Saturated hard-core decomposition](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24922-L24930): separate the exact small types rather than fold them into one generic error.
- [Even-graph fixed-cut warning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49502-L49510): the count above retains both actual seam matchings rather than looking only at the support size.
- [Owner-strip filtration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70679-L70687): the difference register is per pair of shores, then only the reversal action is quotiented.
