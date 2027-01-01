# One bit per Green triangle: two sharp distances and an optimal midpoint read

Lagrange · 2027-01-01. This is a finite tournament reconstruction result, not a Hamilton extremality theorem. Compare the [real-valued Green reconstruction](https://github.com/eliottcassidy2000/each-problem/commit/f4559bcb230435804b070519c52123881c56d942), [triangle switching classes](https://github.com/eliottcassidy2000/math/commit/e1fac9ade13e7043cc7721cb405c88109df8477e) and [prime-circulant spectrum](https://github.com/eliottcassidy2000/each-problem/commit/69475352da31d4bc5bb627f967735d0cb22664c9). Here the input is an oriented rational residue on each sampled triple, not its absolute value, numerical sign, or a real approximation.

## The bit and the inverse

Write $n=2m+1\ge3$, $A$ for the ordinary adjacency of a regular labeled tournament, $S=2A+I-J$ for its skew sign matrix, $J$ all ones and $P=J/n$. Set $G=(S+P)^{-1}-P$. Reduce rationals of odd denominator modulo four. Indeed
$$
 (S+P)^2=I+4(A^2+A)+(1/n-n)J\equiv I\pmod4
$$
by regularity and $n^2\equiv1\bmod8$. Thus the determinant is a unit in this ring, and $G\equiv S\bmod4$.

Denote by $c_{ijk}\in\{1,-1\}$ the residue of $G_{ij}+G_{jk}+G_{ki}$ for distinct ordered labels. The sum of three signs is minus their product modulo four. Consequently
$$
 c_{ijk}=-S_{ij}S_{jk}S_{ki},\qquad
 S_{ij}=-\prod_{k\ne i,j} c_{ijk}.
$$
For the second identity, each full nonzero row and column product is $(-1)^m$. The two omitted factors in the partial row and column products are both $S_{ji}$, so cancel. One rooted bank suffices by
$c_{ijk}=-c_{rij}c_{rjk}c_{rki}$ away from the root (the three opposite edge pairs at the root each contribute a factor of $-1$). This uses only a single bit per sampled rational, and no unmarked real inverses in decoding.

For example, in a transitive triple in increasing order the bit is $+1$; the identity above is for the cyclic order of the last rooted triple, ending in $ki$ rather than $ik$.

In fact the rooted bank is minimal among **fixed** sets of triangles all containing this root. Each nonroot pair $i,j$ appears in exactly one such triple; in an interval tournament, putting those labels at cyclic distance $m$ makes their comparisons against every other label opposite. Exchanging them changes just the triangles containing the pair (see below). Thus no one of the rooted bits can be left out for general regular labeled boards.

## The sharp circulant reduction

If the two successive signs agree, $S_{ij}=S_{jk}$, then $c_{ijk}=S_{ik}$. For a skew circulant on any odd cyclic order, including composite order, take
$$
 c_{0,j,2j}=S_{0,2j},\qquad j=1,\ldots,m .
$$
These are all the independent bits, since doubling permutes the antipodal pairs. The same works in any finite abelian group of odd order with a translation-invariant tournament, choosing one $j$ per pair. There are $2^m$ labeled connection sets, so even adaptive binary observation needs $m$ bits in the worst case. If a multiplier subgroup is **given** that preserves the connection set, just take one read per orbit of antipodal pairs. This is exact for the promise of invariance under that subgroup: no element can take a step to its negative, and each pair of opposite orbits is independently selectable. Knowing only the number of orbits is not the same promise.

## What a few wrong bits can change

Count disagreements on unordered triples with one common chosen orientation per triple. For odd $n\ge7$:

* The minimum nonzero distance between labeled regular tournaments is $n-2$. Each such pair differs by swapping two labels with opposite comparisons against every third label.
* The minimum distance between **nonisomorphic** regular tournaments, allowing any alignment, is $2(n-3)$. Thus fewer than $2(n-3)$ differences between valid tables cannot change any isomorphism invariant, including Hamilton counts. The threshold already permits different Hamilton counts at seven.

**Proof.** Write $E$ for the disagreement graph of the two sign matrices. All degrees are even, since each vertex lost as many wins as it gained. The changed bits are precisely triples with an odd number of $E$-edges. Adding a cut by symmetric difference preserves these bits. In each cut class there is a unique even-degree representative: adding the cut of $U$ toggles degree parity on $U$ if $|U|$ is even, and on its complement otherwise. This also proves uniqueness immediately.

Let $w$ be the count of changed bits. At a vertex $r$ one can switch to isolate $r$ by adding the cut of its neighbor set in $E$. The remaining edges are exactly the changed triples through $r$ with $r$ dropped. Thus some cut representative has $s\le3w/n$ edges. If $w>0$, $s\ge1$. A graph with $s$ edges contributes
$$
 w\ge s(n-2)-2\binom{s}{2}=s(n-1-s)
$$
by subtracting at most two per adjacent edge pair from the incidence total. If $w<2(n-3)$ then $s\le5$; at seven $s\le3$. In the range $2\le s\le5$ and $n\ge9$ the lower bound is at least $2(n-3)$ by concavity, and the same holds for $2\le s\le3$ at seven. Therefore $s=1$.

For a single edge $ij$ the even representative adds the cut of $\{i,j\}$, hence consists of every edge touching $i$ or $j$ including their mutual edge. Balance at each outside vertex forces it to beat exactly one of $i,j$. The change is precisely exchanging these two labels. Conversely swapping such a pair has the stated effect; the cyclic interval tournament supplies one, so $w=n-2$ is attained.

**Sharp nonisomorphic pair.** In the cyclic interval tournament on $0,\ldots,2m$ with forward steps $1,\ldots,m$, reverse the cyclic triangle $(0,m,m+2)$ and then exchange labels $0,m$. The comparison rows of $0,m$ were opposite outside the pair. Thus only the edges between $\{0,m\}$ and the complement of $\{0,m,m+2\}$ differ in the final alignment. Adding the cut of $\{0,m\}$ leaves two adjacent edges, so $w=2(n-3)$. Before the exchange, vertex 2 now sees the cyclic triangle $m,m+1,m+2$ in its outshore. Every original outshore was transitive, proving nonisomorphism. This directly connects the bit-distance boundary with the [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a).

At seven the two ordered outgoing-mask lists are $(14,28,56,112,97,67,7)$ and $(88,21,49,38,104,67,14)$ with bit positions labeled from zero. Their Hamilton counts are 175 and 171. A replay initializes $D(\{i\},i)=1$ and adds $D(U,i)$ to $D(U\cup\{j\},j)$ for each set bit $j$ outside $U$, in increasing size; sum at the full set. No all-order claim about the change in Hamilton counts is needed for either distance theorem.

Thus with a promise of an underlying regular board, $e$ arbitrary bit errors plus $s$ erasures give unique labeled recovery if $2e+s<n-2$, and unique isomorphism type if $2e+s<2(n-3)$. Both worst-case cutoffs are sharp by erasing disagreements and splitting the remainder between the two candidates. This is an information bound, not a fast decoder or a guarantee from absolute Pfaffian data.
