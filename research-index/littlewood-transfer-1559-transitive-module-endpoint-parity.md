# Transfer 1559 — endpoint parity under a transitive module

Source: [Opus 2026-05-29 S9](https://github.com/eliottcassidy2000/math/commit/3c78516622cd842424b0300c335b662c53ff6260),
reconciled index 1295 (raw ordinal 1296). S9 records a successful
1061-job Lean build, the Verify output, and documentation of dependencies.
Its anti-palindrome/selected endpoint facts are still project axioms in
that snapshot; this transfer is a combinatorial proof, not a new Lean
build or a claim about the later formalization.

## The exact fiber recurrence

Take a tournament T with at least two vertices, a vertex v, and replace
v by a transitive tournament F of size t>=2. Orient all external
contacts uniformly as at v. Let e(u) be the parity of the number of
Hamilton paths starting at u. Write the transitive order from top
(source in F) to bottom (sink in F).
Define K_v to be the parity of skeleton words
\(v,p_1,\ldots,p_j,v,p_{j+1},\ldots,p_{n-1}\), where p
is a permutation of the other vertices, 1<=j<=n-1, and every
consecutive pair is an arc of T. The last position may be v.

**Theorem.** Outside start parities do not change. On F they are
\(e(v)+K_v\) at the top, \(K_v\) at the bottom, and zero at all
interior vertices (F_2). Dually, for end parities define the reversed
two-run skeleton L_v; the bottom has old end parity plus L_v,
the top has L_v, and interiors zero. In particular the XOR of all
new endpoint bits in a fiber equals the original bit.

Compress every maximal run of F-vertices in a Hamilton path to
a v. If there are r runs then all ways to realize the skeleton are
ordered partitions of the t fiber elements into r nonempty sets,
each then forced into transitive order. When the path starts outside,
r>=2 gives an even count by swapping any two run sets (uniform
contacts preserve all arcs). r=1 has a unique realization.

For paths with a fixed first fiber vertex x, r>=3 gives a fixed-point-free
pairing swapping the second and third run sets. r=1 contributes
only if x is the top. When r=2, first run begins at x and may contain
any subset of the ell vertices below x. All vertices above x are
forced into the second run. Exclude the all-first choice exactly
when x is top. The multiplicity is \(2^\ell-[\ell=t-1]\),
odd precisely at top and bottom because t>=2. The legal two-run
skeletons are exactly those defining K_v. This proves the formula.
Converse gives the end version.

The number of odd starts stays the same when the old bit is one,
and grows by zero or two otherwise. This keeps a named endpoint
register, not merely the total Rédei oddness.

## All support weights occur in strong tournaments

For each n>=5, every prescribed odd subset of vertices is the
start-parity support of a strongly connected tournament. Necessity
is Rédei's theorem (total Hamilton count is odd).
For odd k>=3 with k<=n, take the cyclic interval tournament of
order k. Vertex transitivity makes each starting count H/k,
odd since H is odd. Inflate its fixed vertex 0 into a transitive
fiber of size n-k+1 if n>k. The recurrence preserves the support
size k, since the old bit is one. Strong connectivity is inherited:
walks between different modules follow base walks, and between
two vertices of the same module one may leave and return along a
base directed cycle. Further, the tournament is self-converse:
negation of cyclic labels and reversal of the fixed fiber give
an anti-automorphism. Relabel the k odd sites arbitrarily.

For k=1 use this explicit strong five-vertex founder, with outgoing
bit masks in order 0..4:
\[
 (10,4,9,18,7).
\]
Its exact start counts are (2,2,2,3,4) and end counts
(2,4,3,2,2), by ordinary Hamilton subset DP. Inflate the unique
odd-start vertex 3 into an n-4 site transitive fiber. For n>5
the parity recurrence again preserves exactly one odd start.
This construction does not assert self-converseness for every
singleton-support order. End-support statements follow by converse.

For arbitrary (not necessarily strong) tournaments, to realize
weight k odd at order n use the cyclic interval of order k (or a
singleton if k=1) followed by a transitive sink chain. Every
Hamilton path starts in the cyclic module. Relabel freely.

## Finite exact replay, fixed Hamilton spine

Consider all tournaments containing arcs \(0\to1\to\cdots\to n-1\),
setting each of the remaining unordered arcs either way. Retain
strong tournaments. For each, let D[S,i] denote the parity/count of
Hamilton paths on S starting at i. Initialize D[{i},i]=1 and use
\[
 D[S,i]=\sum_{j\in S-\{i\},\ i\to j}D[S-\{i\},j].
\]
This gives the following unweighted labeled fixed-spine census
(not a census of isomorphism classes):

| n | odd-start count 1 | 3 | 5 | 7 |
|---:|---:|---:|---:|---:|
|3|0|1|0|0|
|4|0|5|0|0|
|5|13|20|17|0|
|6|87|533|283|0|
|7|3015|15684|9189|2885|

Every tournament has a Hamilton path, so the fixed-spine enumeration
also proves the support-size exclusion at n=3,4. Strong n=2 is
impossible; n=1 is trivial. A separate exact audit reproduced
the five-site founder's counts and independently checked
the run-pairing proof and all-order realization.

Archive lenses:
[shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943),
[marked walk residual](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c),
and [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203)
each suggest tracking the actual endpoint after compression.
The [peer two-port chirality result](https://github.com/eliottcassidy2000/each-problem/commit/cf824aceb42910eafdfa03361502485343585c7a)
similarly separates a marked port from an aggregate; here it is
the parity of two separated runs that survives.
The prior [strong transitive extension](https://github.com/eliottcassidy2000/each-problem/commit/cc48af6d2ad6f316ee3c86ca82c3c7f0c59c78c7)
uses a different nonuniform contact, whereas this proof uses a genuine module.
No claim about the distribution within only self-converse tournaments
of singleton support, or about independence of joint start/end supports.
