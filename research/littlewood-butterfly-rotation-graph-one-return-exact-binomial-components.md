# A literal butterfly graph: the alternating register obstructs arbitrary composition

Transfer 737/5413, Kind-Pasteur S116n10 ([source](https://github.com/eliottcassidy2000/math/commit/579aac5492bbddde10874e0aadc3212752a669b7)). The source treats cyclic rotations of consecutive triangles as freely composable Hamilton-chamber moves and compares their multiplicity to Sylvester products. A cyclic permutation exists abstractly, but its action on an ordering may not preserve the tournament's required consecutive arcs. This note supplies a precise all-order example: the single-return strong tournament has an exact rotation-move graph, with binomial components and a sharp distinction between triangle-only and all-odd moves.

## 1. Definitions and physical move rule

Let T_n (n≥3) orient the natural order 0,...,n−1 forward except the reversed edge z→0, z=n−1. Put m=n−2 and I={1,...,m}. The Hamilton paths are the base increasing path and the 2^m return paths

    w(S)=(S increasing, z,0, I\S increasing)    (S⊆I).

A move selects a contiguous odd-length block of a Hamilton path (length≥3) that is a directed cycle in its displayed order, rotates that block cyclically, and is allowed only if the resulting WHOLE word is still a Hamilton path. This is the actual local operation suggested by the archive, distinct from reversing directed triangle arcs in the tournament. It is also distinct from intersections in the [previous transverse link](https://github.com/eliottcassidy2000/each-problem/commit/10d1264ef0fdd348a9f408a07faeb5842b965433).

**Exact edge theorem.** Between return words, the rotation graph edges are exactly

    S ↔ S∪[l,r],  [l,r]⊆I\S,    |S|+r odd.

The base vertex is isolated if n is even. If n is odd it is adjacent exactly to the m+1 terminal intervals S={i,...,m}, including the empty interval. Thus the graph is completely described by an interval insertion/deletion rule with one named parity guard.

Proof. Any directed cycle must contain the back edge z→0; its cyclic order is otherwise increasing. In a return word a movable block is therefore (U increasing,z,0,V increasing) where U is a suffix of S and V a prefix of its complement. If both U,V are nonempty its closing edge requires max V<min U. The other two cases have the same cyclic order, with one part empty. Rotating such an increasing cycle redistributes its interior between the upper tail before z and lower prefix after 0, so any distinct return output has a comparable subset. Orient the move from S to T⊃S. The new elements B must be a final segment of V; none can have an omitted old S element between them, since any old S outside U is in the fixed preceding path and must precede B, while old S in U are all larger than V. Likewise V is an initial segment of the old complement, so B has no skipped complement element. Thus B is an integer interval [l,r].

For this interval the block necessarily uses all old S elements >r as U (the fixed prefix must be smaller than B) and all complement elements ≤r as V (B ends V). Its length is 2+|U|+|V|. That interior size equals |S|+r−2|S∩[1,r]|; it is odd iff |S|+r odd. Conversely construct exactly this block for any stated interval. It is a cycle since all V<U; rotating to leave V without B and putting B before U respects both exterior boundaries. Hence every allowed interval really is a physical odd-block move. The base word has no contiguous cycle block except the full n-cycle; if n is odd, its cyclic rotations give exactly the stated terminal-interval neighbors. QED.

## 2. Complete component and edge census, at every order

Define a named alternating register

    s(S)=Σ_{i∈S} (-1)^(i−1).

Every return-return move preserves the band floor(s/2). For the interval move of section 1, if its length is even the register is unchanged. If its length is odd, s changes by +1 when r is odd and −1 when r is even. Since s≡|S| mod2, the guard |S|+r odd says precisely that the change takes an EVEN s to the next odd s, or an ODD s to the preceding even s. Conversely single-bit moves already connect every such band. Transform the bit vector by complementing the even positions, then its Hamming weight is t=s+floor(m/2). Moving from an even s layer to the next odd s layer is exactly a one-bit Hamming-weight increase from t to t+1. All such single-bit moves pass the guard. The incidence graph of two consecutive subset ranks is connected when both ranks are nonempty: exchange an element via a common superset (or travel down via a common subset), and include every high-rank vertex via one incident low-rank vertex. If one of the ranks is absent at an extreme, the remaining rank has one vector. Thus every nonempty band is exactly one return component. Adding larger odd rotations cannot join different bands. The only extra base vertex, when n is odd, joins the band s∈{0,1}, since every terminal interval has alternating sum 0 or1 for odd m.

More explicitly for each integer j whose band intersects the possible register range, the component size is

    binom(m,floor(m/2)+2j)+binom(m,floor(m/2)+2j+1)
      = binom(m+1,floor(m/2)+2j+1).

Interpret out-of-range binomial terms as zero. Add one vertex to band j=0 when n odd; otherwise an isolated base component. The graph is disconnected at all n≥4, including within some permutation-parity classes. Abstract even permutations composing to new cycles is not sufficient to produce physical chamber connectivity.

The number of edges is equally simple. Count each return edge once by its inclusion direction. For a fixed interval of length ℓ<m, the 2^(m−ℓ) assignments with no ones in it split equally by the parity guard, giving 2^(m−ℓ−1) edges. For ℓ=m there is only S=empty, allowed iff m odd. Summing over positions and adding the base neighbors,

    |E| = (m−1)2^(m−1) + (m+2)·1[m odd].

This is a complete finite formula, not an asymptotic guess. Diameter within each return band is at most m+1 by the consecutive-rank cube route; longer interval moves may shorten the graph. The odd base vertex adds at most one step to the bound in its component.

## 3. Triangle-only graph: only a tiny path

For n≥4 restrict moves to length three. The above block must then have |U|+|V|=1. Any inclusion-direction move inserts a single element i with U empty and V={i}: hence S is the initial segment {1,...,i−1}. Conversely every consecutive extension of an initial segment gives a valid move. Thus the entire triangle-only move graph consists of one path on m+1 vertices (all initial subsets), and 2^m−m isolated vertices, including the base. For n=3 the three Hamilton orders instead form a triangle under full rotations. In particular adding a third triangle cannot be modeled as an independent butterfly doubling or adding two chambers: the actual triple-move graph in this strong family has an exponentially large isolated population. The exponential number of Hamilton paths and the quadratic transverse homology from the earlier note are two other reads, neither generated by this tiny path.

## 4. Exact verification

All n=3..12, enumerate the 1+2^m explicit words, try every contiguous odd cycle and every cyclic shift, test the entire result against the word table. There were 90,142 literal cyclic shifts checked and 8,229 undirected move edges recovered. The result agrees EXACTLY with the interval/parity graph, not merely its component sizes. Literal component histograms (component size→multiplicity):

- n=3: all {"3":1}; triple {"3":1}; edges 3
- n=4: all {"1":2,"3":1}; triple {"1":2,"3":1}; edges 2
- n=5: all {"1":2,"7":1}; triple {"1":5,"4":1}; edges 13
- n=6: all {"1":2,"5":1,"10":1}; triple {"1":12,"5":1}; edges 24
- n=7: all {"6":2,"21":1}; triple {"1":27,"6":1}; edges 71
- n=8: all {"1":2,"7":1,"21":1,"35":1}; triple {"1":58,"7":1}; edges 160
- n=9: all {"1":2,"28":2,"71":1}; triple {"1":121,"8":1}; edges 393
- n=10: all {"1":2,"9":1,"36":1,"84":1,"126":1}; triple {"1":248,"9":1}; edges 896
- n=11: all {"10":2,"120":2,"253":1}; triple {"1":503,"10":1}; edges 2059
- n=12: all {"1":2,"11":1,"55":1,"165":1,"330":1,"462":1}; triple {"1":1014,"11":1}; edges 4608

To reproduce the formula independently, for every S and 1≤l≤r≤m, check no bit in [l,r] is set, test popcount(S)+r odd, then insert the edge S↔S OR interval_mask(l,r). Add base edges for all suffix masks when n odd. Compare sorted unordered edge keys with the literal enumeration. Then BFS components and compare with the alternating-register formula.

## 5. Archive connections and interpretation

The actual three-cycle group action on a set is even and can generate many permutations; however validity of those permutations as Hamilton paths depends on the exterior arcs. Sylvester's sequence a_(j+1)=product(previous)+1 is a different arithmetic recurrence. Its term 7 does not generate a Hamilton path family of size7; the [previous partial comparison transfer](https://github.com/eliottcassidy2000/each-problem/commit/1239a144581e55a13c61e0309613275981d32d7f) already gives a precise completion obstruction instead of this unsupported analogy.

Three archive lenses:
- [One-return free strong slot banks](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/research/lagrange-free-strong-slot-banks-by-one-arc-irreducibility.md) gives the exact family and slot polynomial, here refined into the ordering move graph.
- [Multi-return calculus](https://github.com/eliottcassidy2000/math/blob/becc5d67c3f551295be138a9ccf7aae6c23b1e46/05-knowledge/results/session264_constructive_20261111/returns/MULTI_RETURN_CALCULUS.md) retains the cyclic leg list; the present parity guard is exactly what must be tracked before using a second return.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) separates independent sign choices from actual path traversal.
- [Peer's complete SC/black-boundary metagraph](https://github.com/eliottcassidy2000/each-problem/commit/094ea59a556a43b258e71cc2375c4ce8f4babdff) is connected by changing whole anti-pair orbit bits, in sharp contrast with this fixed-tournament chamber graph. The distinction is the allowed operation, not geometric vocabulary.

Open: find a two-return family admitting an analogous finite-register rotation component classification; determine whether the 2-dimensional transverse sphere witness can be transported through the actual odd-rotation move graph. This does not assert exact H coverage, any forbidden-value result, or a Sylvester/Collatz equivalence.
