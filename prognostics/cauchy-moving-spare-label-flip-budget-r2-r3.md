# Moving spare labels: sharp arity-two and arity-three isolated-flip budgets

Extends Shannon's [fixed-transposition sharp bank theorem](https://github.com/eliottcassidy2000/each-problem/commit/518616c15a8e1f30582c16999595ae9a1d64b9aa). We allow a different finite-support permutation in every bank, moving arbitrary non-anchor sites and not necessarily fixing the remaining anchors. The countable vertex set has one alternating orientation bit on each r-set. Each operation is the signed permutation on r-sets wholly contained in its infinite coinfinite bank, induced by its finite-support permutation of that bank; it fixes the other coordinates. We require the final transformation to be the isolated sign toggle of one named r-set R, as an action on all orientation assignments.

**Theorem.** The minimum number of operations is 3 for r=2 and 6 for r=3, even in this enlarged finite-moving-label model. At r≥3 the same proof gives at least six operations, not the full fixed-swap lower bound 3·2^(r−2). Infinite-support permutations and more general actions are not covered.

Proof. Let M be the finite union of all moved labels and R. For operation i let m_i=|M∩bank_i|, let ε_i be the sign parity of its permutation, and ignore even operations for the following parity ledgers (they may still change coordinate permutations). Odd operations necessarily have m_i≥2. The remaining external labels are fixed by every operation. Their finitely many joint bank-membership types have some infinite classes. For each infinite class take one membership-testing coordinate. The operation's binary row b_i records those class memberships. Every b_i is nonzero since its bank is infinite but M and all finite membership classes together are finite.

Fix a set T of t external vertices, 0≤t≤r−1, and consider the finite signed coordinates T∪S, S⊂M, |S|=k=r−t. Each operation acts on this block only when T is in its bank. In that case it acts on the k-subsets of M∩bank_i, leaving other coordinates fixed. Order M before the external labels to choose signs.

There are two independent parity characters on this finite signed permutation group:

- parity of the unsigned permutation of coordinate indices is ε_i·binom(m_i−2,k−1);
- parity of the total coordinate sign flips is ε_i·binom(m_i−2,k−2).

A transposition inside M∩bank_i swaps exactly binom(m_i−2,k−1) unordered pairs of k-sets, and changes orientation on exactly binom(m_i−2,k−2) k-sets if the two swapped labels are taken adjacent. For arbitrary positions the orientation-flip parity is unchanged under conjugation, and both quantities are homomorphisms in the permutation. This proves both characters (binomial conventions outside range are zero). Equivalently the second counts inversion pairs across all k-sets modulo two. The proof therefore needs neither commutativity nor preservation of any individual moved label.

If t>0 the final action on the block is identity. For any nonempty set J of infinite membership types with |J|≤r−1, choose at least one vertex of every type and pad with additional distinct vertices of an already chosen infinite type until |T|=r−1. The unsigned character for k=1 yields

    Σ_i ε_i ∏_{j∈J} b_ij = 0 mod 2.

Let O be the mod-2 support of rows b_i of odd operations. Thus O annihilates all nonconstant squarefree monomials through degree r−1. If O is odd, adjoining zero yields an annihilator also of the constant; if nonempty even, O itself does. The elementary Reed–Muller minimum-distance argument (split on a varying coordinate and induct) gives |O|≥2^r−1 in the first case, ≥2^r in the second.

For r=2, the t=0 sign-flip character is Σ ε_i=1: its block contains precisely the single target sign flip. Thus O is odd and at least three odd operations occur.

For r≥3, define the second weighted support W by the rows of odd operations with binom(m_i−2,r−2) odd, reduced mod 2. On t=0 the sign-flip character gives |W| odd. On t=1 the unsigned character gives exactly that same weight and forces each linear moment of W to vanish. Therefore W∪{0} annihilates degree≤1, and |W|≥3. Suppose the total number of operations is fewer than 2^r−1. Then O must be empty. At every row in W, the odd-permutation count is even (O empty), but the weighted count is odd. So at least two odd operations occur at each W-row, giving at least six. For r=3 either O nonempty costs at least seven, or O empty costs six. Shannon's previous six-bank construction uses a single transposition and three banks for each of the two spectator choices, so attains the new lower bound. Likewise the original three-bank construction attains r=2.

At the r=3 optimum all six operations must be odd, their membership rows consist of exactly three nonzero types repeated twice, each pair having opposite m_i parity. Indeed W consists of three rows, their sum is zero, and W∪{0} is a two-dimensional linear subspace. This is a necessary equality condition on the spare projection and bank-size parity, not a classification of the internal permutations.

## All-arity moment tariff

More generally for J nonempty, t=|J|, repeat an infinite type to choose |T|≥t. The unsigned character yields for each 0≤j≤r−t−1,

    Σ_i ε_i binom(m_i−2,j) ∏_{a∈J} b_ia = 0 mod 2.

The target imposes Σ_i ε_i binom(m_i−2,r−2)=1 and Σ_i ε_i binom(m_i−2,r−1)=0. Lucas' theorem turns each binomial parity into a product of binary digits of m_i−2. This provides a weighted Boolean moment obstruction to any proposed short mixed-permutation word. It does not by itself prove 3·2^(r−2) for r≥4 or give the original weak-independence Borel theorem.

Connections: [finite Walsh marked positions](https://github.com/eliottcassidy2000/math/commit/3c135b361494bc5ed69407d120a7876d7e4e9482), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The previous fixed-transposition proof uses only spectator flags; the new obstruction retains the parity of the entire finite-moving-label bank and distinguishes the two signed-permutation characters.
