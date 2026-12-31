# Complete last-occurrence order in the associative no-swap face

Extension of the [three-axis conservation cube](https://github.com/sigilante/lean-ski#the-3-axis-conservation-law-cube-non-erasing-weak-bases), from the literal rules in [WeakBases.lean](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean), blob 3da7695310a7048ac76dfb9f43902411bce8a2ff. Source SI1 already has the rightmost-leaf invariant. This is an independently reviewed algebraic strengthening, not a Lean run.

Read leaves left-to-right, replacing every primitive combinator by e. Let u be the list of distinct variable letters ordered by their last occurrences (delete every occurrence except the last), and b=1 if the final leaf was a combinator, 0 if it was a variable. The pair (empty,0) never occurs.

**Theorem.** In the basis {S,B,W,I}, the pair (u,b) is preserved by full reduction in arbitrary contexts and by conversion. For q named variables, among associative applicative algebras in which all primitive combinators share a common left identity, this pair is also a complete invariant for their universal equations. The universal finite algebra has exactly
\[
 2\sum_{k=0}^{q}\frac{q!}{(q-k)!}-1
\]
states. This is the state count for the complete register, not a bound for deciding head normal form.

For lists u,v of distinct letters, let L(uv) discard earlier duplicate letters. Define application
\[
 (u,b)\cdot(v,c)=(L(uv),c)
\]
and interpret every combinator as e=(empty,1). This algebra is associative because retaining the last occurrences before concatenation does not change the final order. It is idempotent, satisfies xyx=yx, and e is a left identity. It need not be a right identity.

The S reduction S x y z→(x z)(y z) preserves the pair since L(xzyz)=L(xyz) and the last leaf is inherited from z. B merely rebrackets, W duplicates the final argument without altering its last-occurrence order, and I removes the left identity. Congruence gives invariance under contexts and conversion.

Conversely in any associative algebra with shared left identity e satisfying S, substituting x=y=e in the S law gives z²=z; substituting x=e gives zyz=yz. Interior e's can be removed by left identity when followed by a letter; an earlier variable occurrence is erased with xyx=yx (or idempotence at consecutive copies). Thus each word equals its canonical distinct-variable list with optional terminal e. The explicit model separates different canonical forms. Counting permutations of k variables, with two possible terminal flags except for the empty support, proves the cardinality. This does not assert completeness in the actual nonassociative combinatory calculus.

## Small observers and the other axes

The three-element monoid {e,a,b} taking the last non-e element (e is a two-sided unit) tests support by coloring a chosen variable a and all others e. It compares the order of last occurrences by coloring two selected variables a,b and all others e. The source's two-state right-projection model reads the terminal flag by coloring all variables differently from combinators. Thus q support checks and O(q log q) adaptive pair queries recover the full ordered register, plus one terminal-bit check. At full support there are 2q! possible forms. For instance x(yz) versus y(xz) are indistinguishable to the source M2 rightmost-leaf test and have identical support, but in the three-state monoid with x=a,y=b,z=e their values are b and a.

Adding C (Cxyz→xzy) forces commutativity by x=e; T forces it directly. A commutative left identity becomes two-sided, so the universal associative quotient is exactly the free commutative idempotent monoid, the 2^q subsets. Order and terminal bit disappear but support remains. If K with the same shared left identity is added, its law xy=x forces every y=e by x=e, making this particular quotient trivial.

The associative layer deliberately forgets the independent B and I axes. In the literal source's syntax, RightVarLe1 is preserved in equal-variable-count reductions without B/J. For a closed program applied to distinct variables, nonerasure and a variable-only linear target force every intermediate step to preserve the variable count; the source lemma then works at arbitrary arity, so any such target without B/J must be a left comb (each right subtree has at most one variable). This is a necessary condition, not a general bracket-abstraction completeness result. The I axis changes the application-root predicate separately. Neither leaf-order information nor the cube's phase diagram alone decides general computation.

## Parent plus three children

The Starling has three named argument ports: its parent consumes x,y,z and duplicates z into the two applications (x,z),(y,z). The four output slots have a surjective provenance map onto the three input slots. Their last-occurrence order 1,2,3 is unchanged. B changes bracketing without altering that order; C exchanges child slots and breaks it. A literal parent/child interface, not the degree of an unrelated undirected graph, is what enters this proof.

Compare [named ternary parent deficiency](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/ternary_parent_deficiency_shells_matrix_trijection_20261209.md), [three-slot cofactor measures](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/ternary_parent_signed_cofactor_shtuka_20261209/README.md), and [the marked tournament three-cube](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/chanpak_cube_ternary_windows_20261209.md). The more substantial companion result is the exact [SI8 additive Church floor](https://github.com/eliottcassidy2000/proven-conjectures/commit/f2ccbd22af0a2506e83713e593a972a99e645052), where the marked right-child interface count closes the open multi-input lower-bound problem. No claim of a stochastic tree isomorphism, general Collatz convergence or HNF decidability for SI is made.
