# A linear logarithmic triangle-deficit barrier for count realization

Let a strong tournament contain a marked shortest path of length $d=m-1\ge2$ realizing the diameter. Its m vertices induce $Q_m$: only consecutive edges go forward. Define the deficit $r(T)=c_3(T)-(m-2)$, the number of cyclic triangles outside the consecutive triples. All logs here are natural.

**Theorem.** With $L=2+\lfloor\log X/\log(3/2)\rfloor$, the number of distinct Hamilton path counts at most X from such boards with $r(T)\le r$ is at most
$$
 L(r+1)\binom{L}{r}\,128^r e^{3r}
$$
for integers $0\le r\le L/2$. Thus for all but $O(X^{0.7})$ primes up to X, every strong witness, if any, needs deficit **greater than $\lfloor(\log X)/20\rfloor$** for sufficiently large X. The same exception cap applies to all target integers together. This is a necessary condition, not a realization theorem. The gain over encoding each outside row with an independent cut position is to sort once and budget both its row inversions and its edge lengths.

## Bounds on the two sizes

Start at the core. From any current strong subset U, include one mixed vertex when available. It belongs to a new triangle by following a directed path from an out-neighbor to an in-neighbor inside U; it preserves strongness. Otherwise strongness of the ambient board supplies two opposite uniform types and an edge closing $U\to x\to y\to U$. Add both. This creates at least $|U|$ triangles. The Hamilton multiplier exceeds $3/2$ per single by the [signed splitting theorem](https://github.com/eliottcassidy2000/each-problem/commit/042087c724d6309d9e43432f47c0092fafe01efd). For a pair it is at least 3: the [return formula](https://github.com/eliottcassidy2000/each-problem/commit/a7d279b4a5b20218e9322a7c67e27a3ad6fbf1f3) adds $F_U(2)\ge 2H(U)$, since every pack on a nonempty set has at least one atom. This exceeds $(3/2)^2$.

Thus the number k of outsiders satisfies $k\le r$. Starting the same growth at a triangle gives $|T|\le L$. A shortest path core has no other triangles since each forward step has size one.

## A joint code

Split the triangle budget as $b+f+g\le r$ according to whether a noncore triangle uses 3, 1 or 2 outsiders. Order the k outsiders by decreasing **internal** score, breaking ties arbitrarily. Record all rows in this order; we do not need labels.

1. **Residual orientation.** With internal scores $s_i$, transitive scores $t_i=k-i$ for $1\le i\le k$, set $\delta_i=t_i-s_i$. The sum W of the lengths of backwards arcs is $\sum_i t_i\delta_i$, by pricing each reversed arc at its span. Prefix sums of $\delta$ are nonnegative (they count backwards crossings) with total zero, hence $\sum_i s_i\delta_i\ge0$. Counting transitive triples by their source gives $2b=\sum(t_i^2-s_i^2)=W+\sum s_i\delta_i$. Thus $W\le2b$. There are at most
$$
 2^{2r}\prod_{\ell\ge1}(1+2^{-\ell})^k\le 4^r e^k
$$
possible arc sets, by weighting each span $\ell$ by $2^{-\ell}$. Paying for lengths, not just the number of edges, removes a factorial-sized choice.

2. **Cut positions.** Let $a_i$ be the number of core vertices beaten by outsider i. Record the weakly decreasing rearrangement in $\binom{m+k}{k}$ ways. Whenever $i<j$ but $a_i<a_j$, either their arc is backward, or $i\to j$ participates in at least $a_j-a_i$ triangles with a core site (one for each site beaten by j but not i, at least that many). Different pairs charge distinct triangles. Therefore the stable sorting permutation has at most $W+g\le 2r$ inversions. Its inversion vector costs at most $\binom{k+2r}{k}\le8^r$ choices, also with ties. This controls the loss from sorting the rows in the *wrong* order for their cut positions.

3. **Row shapes.** A row has a 1 for each beaten site in core order. It pays one triangle per adjacent 10 and per nonadjacent 01. Adjacent 01s number at most one more than adjacent 10s. Thus the sum of all ordinary 01-inversions in the rows is at most $f+k\le 2r$. With each $a_i$ given, the numbers of preceding zeros at successive ones are a partition in a rectangle, determining that row. The total shape bank has size at most
$$
 2^{2r}\prod_{\ell\ge1}(1-2^{-\ell})^{-k}\le4^r e^{2k},
$$
using $-\log(1-x)\le2x$ on $[0,1/2]$.

These data recover the marked board up to isomorphism. Multiply the bounds, use $\binom{m+k}{k}\le\binom{L}{r}$ and sum over $m,k$. For $r=\lfloor\log X/20\rfloor$, the log of the bound divided by $\log X$ has limsup at most
$$
 [7\log2+3+\log(20e/\log(3/2))]/20 <0.64 .
$$
This proves the claimed exception cap. For a prime Hamilton count, any realization reduces to a strong one after dropping singleton components: counts multiply over the linearly ordered strong components and each nonsingleton contains a triangle. A prime cannot pay for two. No assumption of Chan–Pak is used in the counting argument.
