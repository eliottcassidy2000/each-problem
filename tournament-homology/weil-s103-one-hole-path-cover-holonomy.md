# S103: one-hole path-cover holonomy and an exact singular Smith stratum

Source: [S103 word/necklace classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/README.md), especially its [vertex DAG and actual insertion rule](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session103_words_necklaces_20261029/triangularity/AVOIDING_WORD_TRIANGULARITY.md). Avoiding words give every ordered path-cover matrix unimodular. The singular Smith forms were left open. We obtain an exact new stratum for the ordered (n-1)-path matrix.

## General hole-cover lift

Let T be any loopless digraph on n>=3 vertices, C a marked directed Hamilton cycle, and s its successor. A spanning cover with n-1 ordered nonempty paths has exactly one directed edge and n-2 singletons. An ordered tuple of distinct starts can be regarded as a permutation of all n labels: append its missing vertex v in a distinguished last (hole) slot. The canonical cover uses pred_C(v)->v. Reindex the columns by this canonical bijection.

The diagonal of the new matrix is 1. Every noncanonical edge u->v gives a transition of the permutation by the 3-cycle on LABELS

    (v, s(u), u)

since the actual end tuple replaces u with v, and inverse canonical reindexing replaces s(u) with u. The new hole is s(u). The triple's labels are distinct because the edge is noncanonical and no loops are allowed. Thus the hole follows the reverse of the base digraph D_C with noncycle arcs s(u)->v, and the full transition remembers the permutation of its occupied slots. All such lifted edges have coefficient one.

**Consequences.**

1. If D_C is acyclic, the full lifted noncanonical graph is acyclic. Conversely any directed simple cycle of D_C, followed in reverse, returns the hole to its initial label and acts by a permutation pi of the n-1 other labels. Repeating this traversal ord(pi)=t times returns the entire state. Thus the support of the reindexed ordered (n-1)-path matrix has exactly one perfect matching iff D_C is acyclic, iff per(A_T)=1 (the last equivalence is the source's elementary cycle-cover criterion).
2. For a particular directed simple base cycle of length l, the chosen lifted transitions on all states with holes on that cycle give a disjoint union of (n-1)!/t directed cycles of length lt. Turning each cycle on or off independently instead of the diagonal gives at least 2^((n-1)!/t) perfect matchings of the support. No cancellation of signed determinants is assumed.
3. Every transition is an even permutation, so the reindexed matrix splits into even and odd permutation-state blocks. Interchanging any two occupied slots is an involution that exchanges these blocks and preserves entries. Hence its determinant is a square (possibly zero); the original determinant differs only by the canonical column-permutation sign.

## Exact Smith form when D_C has a single directed cycle

Assume D_C has precisely one directed simple cycle, of length l. Its only nonsingleton strong component is that cycle, with no extra internal arrows. The lift over this component decomposes into the (n-1)!/t directed cycles above. All other hole states have singleton strong components with diagonal 1. Eliminate singleton blocks by integer unit pivots, respecting the base SCC order. There cannot be an outside path connecting two states over the cyclic component: its projection would leave and return to that component. Therefore elimination leaves exactly the direct sum of blocks I+P_(lt) (cyclic permutation) with the remaining unit diagonals. These blocks have Smith factors 1 repeated lt-1 times and one factor 0 if lt is even, 2 if lt is odd, by consecutive unit elimination or the relation e_i=-e_(i+1).

In particular when the unique base cycle is a digon v<->w, neither endpoint can be the Hamilton-cycle successor of the other (that would create a loop in T). Their two predecessors are different from each other and from v,w. The product of the two lifted 3-cycles fixes the original hole and is the 3-cycle (w,pred(w),pred(v)) on the other labels, up to reversing traversal notation. Hence t=3, l=2. **The integral Smith form has exactly (n-1)!/3 zero factors and all other factors 1.** Its support has exactly 2^((n-1)!/3) perfect matchings because no matching can use a transition between distinct strongly connected components.

## Actual five-letter grammar with exactly one forbidden occurrence

For the unique-Hamilton-cycle grammar in S103 (seed B, A->a,b and B->c,d,e), assume exactly one adjacent forbidden occurrence be or ee. Then D_C has exactly one directed simple cycle, a digon.

Proof by the archived insertion rule. Before the first forbidden pair every step is avoiding, hence the base state D_C is acyclic. A nonforbidden step has chosen parent's old successor q either a source, or with its sole incoming arrow from the parent p which is a source. The new x is a source; the only modified old outgoing row is q, and it omits p and q. Consequently no new cycle can contain q and no preexisting cycle can involve q, so the cycles are preserved. The same argument uses only the local predecessor/source properties, not global acyclicity, and holds at all subsequent nonforbidden steps.

At the first forbidden pair, just before its initial b or e, write r for the parent (a maximum), q its cycle successor. The source proof of the b/e avoiding step gives sole incoming r->q and r a source (for e this includes the initial seed case). Insert p after r. The D_C incoming set of q is now {r,p}; r remains a source because q's replacement outgoing row omits r. The next letter e uses the new second maximum p as parent and q as successor. Its insertion adds a new source x and changes q's outgoing row to include r but omit p. The only incoming edges of q are now from r,p,x, with p and x sources; the only incoming edge of r is q->r. Thus the unique new simple cycle is q<->r. No other old outgoing rows change. The rest of the word has no more forbidden occurrences, so that digon is preserved.

Combining this with the one-hole lift proves the all-order exact one-forbidden stratum: M_(n-1) has rank n!-(n-1)!/3 and torsion-free cokernel of rank (n-1)!/3. At order six (ee) the matrix has size 720, rank 680, and nullity 40, with 2^40 perfect matchings of its support. The matrix remains singular in every characteristic. This is not a classification of M_2 or all forbidden words.

Independent finite check: a graph-generation and simple-cycle DFS replay in JavaScript found 502 legal words with exactly one forbidden occurrence through length 7 (orders through 11), each with exactly one base digon; counts at lengths 0,...,7: 0,0,1,4,14,42,119,322. The proofs do not rely on that finite check.

Archive connections: [named arc vs quotient](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd), [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3), [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a). The marked hole departure alone does not determine its true period: its carried permutation multiplies the base digon length by three. The arithmetic is a concrete 2-to-6 lift, not a claim about Collatz or Chan–Pak count coverage.
