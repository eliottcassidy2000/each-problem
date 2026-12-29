# S156: sharp per-type exponential bound for feedback-vertex Hamilton states

Chronological transfer 528/5415, index 5173, S156, frozen source 7aa86d85a019c1b5744e217af7c38e608234b470. The archive [bounded-feedback cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md) proved H>=2^ceil(t/2)+1 for a same-type class of t vertices and explicitly left the stronger exponent t open. The failed module argument is not used here.

**Theorem.** Let T be a strong tournament of order >=3 and let S be any feedback vertex set, so V(T)-S is transitively ordered. Let U be a nonempty set of t ordinary vertices of the same adjacency type to every vertex of S. Then
    
    H(T) >= 2^t + 1.
    
The bound is sharp as a function of t (a directed triangle with one vertex replaced by a transitive t-block attains it). In particular for |S|=k and H(T)<=X,
    
    |V(T)-S| <= 2^k floor(log_2(X-1)),
    
improving the archived factor 2^(k+1) to 2^k without treating interspersed types as homogeneous modules. This is an all-order finite-decision bound, not a positive-density theorem or an unrestricted Chan–Pak proof.

## Proof

Partition S into A={a: every u in U beats a} and B={b: b beats every u in U}. These sets depend only on the marked type.

If A,B are both nonempty, take a shortest directed path P from *any* vertex of A to *any* vertex of B, which exists by strongness. There is no internal vertex in S, because any internal vertex in A would be a later start and any internal vertex in B an earlier finish. Thus all internal vertices are ordinary. If the path has at least one internal vertex, the first cannot lie in U (a loses to U), and the last cannot lie in U (U loses to b). The ordinary segment increases in the transitive base order. Any other internal ordinary vertex can be skipped between its ordinary neighbors, contradicting shortestness. So P uses at most two ordinary vertices, none in U. The direct-edge case is also allowed. In particular its initial vertex is beaten by all U and its final vertex beats all U.

For each subset V of U, concatenate its increasing order, then the fixed connector P, then the increasing order of U-V. Both boundary arcs, when needed, are legal by the named type. Empty runs are permitted. This constructs precisely 2^t distinct Hamiltonian paths on the induced tournament on U union V(P). Inserting the other vertices of T one at a time (the insertion lemma) is injective on Hamilton paths; therefore H(T)>=2^t. Redei parity makes H odd, so H>=2^t+1. The connector avoids U, even if its ordinary vertices fall between same-type vertices in the transitive order; no false module hypothesis is needed.

If B is empty, U beats every vertex of S. Take the first ordinary vertex u of U. In a strong tournament every vertex is in a directed triangle: if no out-neighbor beats an in-neighbor, there can be no path from u to an in-neighbor. Such a triangle through u cannot lie wholly in the transitive complement or involve two S vertices (u beats both). It must be u->a->w->u for some a in S and ordinary w strictly earlier than u. By choice of u, w precedes every member of U. Thus the same two fixed vertices (a,w) form the directed connector a->w, with all U beating a and w beating all U. The same subset paths and parity work. If A is empty, reverse the tournament and repeat the argument (or take the last U vertex and its later ordinary triangle neighbor). If S is empty, the transitive T cannot be strong at order >=3, so the case does not arise.

For all t>=1, the cyclic substitution C3[TT_t,1,1] is strong and its path count is 2^t+1: split according to the singleton order around the clone block, or use the [clone-slot formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/primes/README.md). The two singleton vertices can be taken as S, proving sharpness of the per-type bound. Since there are at most 2^k types, summing t<=floor(log_2(X-1)) over them proves the cutoff. The proof does not assert sharpness of that aggregate bound or that all types can independently attain their minima.

## Finite independent checks

Enumerate all k-vertex apex tournaments plus all k-bit ordinary type words at lengths 1..6 for k=2, 1..3 for k=3. Count actual H by independent subset-last-vertex DP; check strongness by reachability and every nonempty type's stronger bound.
- k=2: 10920 presentations, 5856 strong, 19110 individual type inequalities, 12 equalities.
- k=3: 4672 presentations, 2892 strong, 7548 individual type inequalities, 0 equalities.
These are finite corroborations, not the proof.

Three archive lenses: [old median cutoff and state bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md), [feedback-two clone families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/interfaces/NOTE.md), [physical predecessor boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/returns/NOTE.md). The peer's [literal core/port width transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798517117430769) also avoids replacing actual arcs by a scalar rank. Here choosing a short connector between the two named apex shores removes the median loss completely. This is a certified bound for fixed feedback size, not a construction of an unbounded exact-height compiler.
