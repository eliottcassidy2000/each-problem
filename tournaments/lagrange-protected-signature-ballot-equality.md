# When do protected signature classes attain the product ballot bound?

This extends the [one-path extremum](https://github.com/eliottcassidy2000/each-problem/commit/184bb0687d565729baedec5235570d91f8e3d19a) to a prescribed rank in each protected signature. It decides saturation, not the count in general. Compare the [component-fusion algorithm](https://github.com/eliottcassidy2000/each-problem/commit/dc392806d3d80506f0dc8187a15351a54469d538) and [named prerequisite graph](https://github.com/eliottcassidy2000/each-problem/commit/3377007207d7faa5bd32dc74afe857ea5586fe73). Signature classes are not legal components.

## Statement

In a tournament, protect a nonempty set of names. Delete a pair only if it has opposite views of every third surviving name. Switch at a protected root: if $A$ is the skew arc matrix take colors $c_i=A_{ri}$ off the root and switched arcs $S_{ij}=c_i c_j A_{ij}$ off the root. Legality now means opposite colors and identical switched views of every third surviving name off the root.

Partition active names into classes by their full switched views of the other protected names. A pair must lie in one class. For class $i$ of size $n_i$ prescribe $0\le k_i\le\lfloor n_i/2\rfloor$ deletions of pairs. Let $F(\mathbf k)$ count distinct named matchings admitting an execution at those ranks. No terminality requirement. Put $B(n,k)=\binom nk-\binom n{k-1}$.

Draw a directed graph on the classes. For distinct classes $j,i$ put $j\to i$ if $k_i>0$ and some vertex of $j$ distinguishes two vertices of $i$ in $S$. In words: the vertex's two arcs to that class have different signs.

**Theorem.**
$$F(\mathbf k)\le\prod_i B(n_i,k_i).$$

Equality holds precisely under the following three tests.

1. Every class of positive rank is transitive in $S$ with alternating colors in its transitive order.
2. Every tail $j$ of an arrow is exhausted: $2k_j=n_j$.
3. The directed graph of classes is acyclic.

Thus an entire Cartesian product of choices can be certified without listing the choices. In the equality case one fixed order of classes works for every choice, although the internal deletion orders can vary.

## Proof

Project an executable matching to each class by forgetting the other classes. This only removes possible witnesses. These projections together identify the original matching. The one-path bound applies separately with the protected names retained. This proves the inequality. Equality requires every local ceiling to be met (all ballot factors are positive) and **every** combination of local matchings to work. At positive rank the local equality criterion is one legal path, equivalently test 1 by switching.

In an alternating transitive class of positive rank, *any* consecutive pair can be prescribed in some local matching of the requested rank: take it first and continue with adjacent pairs. This fact permits simultaneous tests, one mark in each class.

If $j\to i$ but $k_j=0$, prescribe a consecutive pair of $i$ distinguished by an undeletable vertex of $j$. This contradicts equality. Hence for any interacting classes relevant to an arrow both ranks are positive.

We claim every switched cross matrix between two positive-rank classes depends on **at most one** of its two indices. Indeed, in the two transitive orders, a consecutive $2\times2$ square with both a horizontal and a vertical change makes the two corresponding adjacent pairs mutually obstruct each other. The two pairs are separately prescribable, so this is impossible. To see that local squares suffice, suppose two neighboring rows differ somewhere. At that column the prohibition forces both rows to keep their respective values at the next column on either side. The difference propagates to both ends. These rows are distinct constants, and any next row either agrees with a constant row or differs somewhere and is therefore constant too. All rows are constant. Otherwise all rows are identical. This proves the claim.

It follows that for every arrow $j\to i$ there is a consecutive pair of $i$ distinguished by **every** vertex of $j$. Prescribing it requires removal of the whole of $j$, proving test 2. On a directed cycle prescribe one such pair in each class for its incoming arrow. Each would have to follow the prescribed pair of its predecessor, impossible. This proves test 3. It is not sufficient to check just the two-way obstructions.

Conversely process the classes in any topological order, following any chosen local execution within each. All outside names that could distinguish two members have already disappeared by test 2. Every internal deletion is therefore legal globally. This proves equality.

## Two diagnostics

* Three classes of size two, one opposite-color pair in each. Arrange a directed three-cycle on the classes. For each arrow $j\to i$, let every vertex of $j$ beat the first vertex of $i$ and lose to the second. Give the three classes distinct protected signatures using two protected names besides the root. This is a literal switched tournament (undo the switch to recover the original one). Each two-class restriction attains the product at rank one in each class, while the full problem has no first move. Thus pairwise saturation misses a genuine higher obstruction.
* If the entire switched target is transitive, an arrow to $i$ means a letter of $j$ lies strictly between two occurrences of $i$ in the global word. Interleaving $i,j,i,j$ at positive ranks is forbidden by a two-cycle. A strictly nested class blocking an outer class must be fully erased. Test 3 in this transitive setting reduces to the absence of two-cycles: after excluding those and enforcing test 2, each arrow goes from a strictly smaller interval to a strictly containing interval.

## Finite check

A direct recursion on the original surviving names tested opposite colors, matching signatures and equality of the switched rows away from the pair. Sorted sets of unordered pairs were deduplicated before tabulating rank vectors. Independently we tested transitivity by sorting within classes by switched score and checking every forward arc, built the distinguishing graph and removed sources. For sizes $(2,2,2)$ with fixed alternating internal orders, all $2^{12}$ cross matrices and all eight rank vectors gave 32,768 comparisons and 5,352 equalities. For sizes $(3,2)$, all $2^{10}$ switched tournaments and all $2^5$ colorings, with all four rank vectors, gave 131,072 comparisons and 35,584 equalities. The three tests agreed throughout, including the zero rank vector.
