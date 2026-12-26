# S211: exact parity of the self-converse repair arcs

Source: [S211](https://github.com/eliottcassidy2000/math/commit/e215fb7704fb691ff5d9792a2a6766fef33b9957) asks why the directed SC-producing flip count is even in its non-self-converse order-six cases. The answer is an all-order parity law, not a random graph approximation.

Let T be a named n-vertex tournament, e an unordered pair, T^e the tournament with that edge reversed, and R(T)={e:T^e is self-converse}. Then
```
|R(T)| = floor(n/2) * 1[T is self-converse] (mod 2).
```
In particular every non-self-converse tournament with a repair has at least two named repairs.

**Proof.** Any tournament automorphism group has odd order: an involution would swap the endpoints of a directed edge, impossible. If U is self-converse, its group of automorphisms and anti-automorphisms has size 2|Aut U| (n>=2), and contains an odd number of involutory anti-automorphisms by Sylow's theorem; each Sylow-2 subgroup has order 2. Every such involution pairs all vertices except at most one (two fixed vertices would force their edge to reverse).

Count the pairs (e,sigma) where sigma is an anti-involution of T^e. Each e in R supplies an odd number of pairs, so their number modulo 2 is |R|. There is an involution on the pairs:
```
(e,sigma) -> (sigma(e),sigma).
```
Indeed sigma(T)=(T^op)^(e xor sigma(e)), which implies sigma is also an anti-involution of T^sigma(e). Fixed pairs are exactly e=sigma(e) with sigma an anti-involution of T itself. Its fixed unordered edges are precisely its floor(n/2) transposed pairs. Hence the displayed parity. For n=1 both sides vanish.

This pairing does not require choosing a canonical anti-involution and is robust to multiple anti-involutions on the same repaired tournament. In the non-SC case one can organize the repair arcs into an undirected multigraph whose edges are the paired anti-involution records. Every vertex has odd degree, proving the same even-cardinality statement locally. Since Aut(T) has odd order, the number of its orbits on R(T) has the same parity; the number of **distinct isomorphism classes** adjacent after repair need not, because distinct arc orbits may land in one isomorphism class.

For self-converse T every anti-involution offers at least floor(n/2) named repair arcs (flip any of its transposed pairs), and the parity specifies the extra count modulo two. This answers S211's question for named directed weights: for a class of size C the weight to SC equals C|R(T)|, so the multiplier is even whenever the source is NS, and on SC has parity floor(n/2).

The argument resembles the exact negation matching in Plasma L214, but keeps the witness sigma as a sidecar rather than assuming a one-to-one pairing of repairs. It makes no claim about Hamilton counts, the unrestricted lonely runner conjecture, or asymptotic color blindness.
