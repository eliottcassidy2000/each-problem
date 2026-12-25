# Transfer 609 — exact majority dynamics is regular-block sorting, not consensus

Source [KPS S71](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) reported rapid sampled transitivization under two-path majority, also noting occasional two-cycles. For the synchronous rule which chooses strict majority of length-two paths between each pair and retains the old arc on ties, there is a complete structural answer.

## One-step law

For the current edge u→v, let a=#u→w→v and b=#v→w→u. With d_i the outdegree, d_u−d_v=1+a−b by pairing the other vertex contributions. Hence strict majority reverses u→v iff d_u≤d_v. Equivalently the next tournament is the ordinal sum of the original equal-score classes, in decreasing score order, with each class's induced tournament reversed. Distinct-score classes always point in decreasing-score order; equal-score arcs always reverse. This proof includes the tie convention: d_u=d_v+1 is a two-path tie, and the pre-existing decreasing-score arc remains.

Once an ordinal block separation occurs, no later iteration can destroy it. The largest degree in a lower block is strictly below the smallest degree in any block above it: all cross arcs are fixed, and the lower block has at most its own size minus one internal wins. Thus later steps apply the same rule independently inside blocks, refining their internal score partitions.

## Complete terminal structure and time bound

The partition refines until all its blocks are regular tournaments (singletons allowed), at which point each block reverses every round and the ordinal order is permanent. Therefore the eventual period divides 2. A nontrivial regular block has odd order at least 3 and makes the period exactly 2; otherwise the board is transitive and fixed. Any regular tournament itself is a two-cycle T↔T^op, not a rapid route to consensus.

In fact at most floor(n/2) synchronous refinement rounds are needed to arrive at the terminal regime. Along a chain of nonregular subblocks a split reduces its size by at least 2, except possibly a last split with a singleton and a regular block of size s−1. To justify this exception, if s−1 vertices all have score a and the remaining vertex score b, then b=(s−1)(s/2−a). For odd s, the only possibility in [0,s−1] is a=b=(s−1)/2 (regular, no split); for even s the only possibilities are b=0 or s−1. Removing that source/sink leaves the other block regular. A decrease by 1, therefore, ends refinement along that branch. All earlier decreases are at least 2; even if the final decrease is 1, the total number of steps is at most floor(n/2) (for odd initial n, reaching an even parent for the last step requires a prior odd decrease of at least 3). This is a deterministic upper bound, not a claim that this depth is attained.

## Strict Hamilton Lyapunov function

Let T' be the majority update and U_i its equal-score classes before reversal. By reversal invariance and the ordinal join packing structure,
`H(T')=∏_i H(T[U_i]) ≤ H(T).`
Indeed the right side counts all two-colored disjoint odd-cycle packs, including those that lie wholly inside the U_i and every pack that does not; the product counts exactly the former. Equality iff every directed odd cycle belongs to one class. In fact equality iff T was already an ordinal join of regular SCCs. 

Proof of the stronger criterion: in any strong tournament, every vertex lies in a directed triangle (its outshore must meet its inshore by an outward edge or it cannot return). Form components of the intersecting-triangle hypergraph; each union of overlapping triangles induces a strong subtournament. A vertex outside such a union must dominate it entirely or lose to it entirely, since otherwise a path from its outshore to its inshore inside the strong union produces a directed triangle meeting it. Thus arcs between hypergraph components are uniform, their quotient is strong if there are several, and a directed triangle in that quotient would connect them, contradiction. It follows that every strong component has a connected chain of intersecting directed triangles. If all triangles are monochromatic in the score classes, each SCC is monochromatic. Its internal scores differ from global scores only by the constant number of vertices in lower SCCs, so it is regular. Conversely an ordinal join of regular SCCs has exactly this monochromatic property and is in the period-one-or-two regime. Hence H strictly decreases at every nonterminal step and stays constant thereafter.

This result formalizes the actual majority rule, not a claim that other asynchronous/tie-breaking rules agree. It does not solve Hamilton maximization or Chan–Pak.

## Three archive lenses
* [Wiggly margin drift](https://github.com/eliottcassidy2000/math/commit/f6910d1d3b58144d05d51f8107b979fbf7d9abbb) gives a separate dynamical score law; the exact difference d_u−d_v here shows why a local two-path majority is nothing but a score refinement.
* [Three-cycle atom synthesis](https://github.com/eliottcassidy2000/math/commit/3b46a1459fd78bf5f82ea8bf8ffcd63f54f11a61) motivates keeping the intersecting triangles, which prove precisely when the Lyapunov inequality is strict.
* [Covering-case reduction](https://github.com/eliottcassidy2000/math/commit/42889141a7075bfaf595adf40bfb7f6c4f949df) separates a monotone certificate from an optimization solution.
The [peer's full conflict graph fence](https://github.com/eliottcassidy2000/each-problem/commit/98bc90f79d9bcff8a33a3b50f27eadf9399c011b) is a parallel use of SCC structure, though its vertices are cycles rather than original vertices.