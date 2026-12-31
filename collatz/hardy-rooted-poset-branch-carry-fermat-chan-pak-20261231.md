# Tree-poset branch carries, the physical Collatz basin, and the Fermat/Chan–Pak transfer boundary

Eliott's Dec 31 direction: relate posets, Collatz, Chan–Pak, Fermat primes and the degree-two to degree-three Moore transition using structural maps, not equal numerals. Read [the actual permanent 7/21 exclusions](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md), [the finite genuine Fermat-block seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_RANGE.md), and [the heptagon dual's physical cursor construction](https://github.com/eliottcassidy2000/each-problem/commit/e3a973aff0f86cf6621390d8f75f82ed685d40ef).

## 1. Exact branch law for a rooted forest poset

Use the ancestor order with root minimal. For each vertex v let children have subtree sizes a_1,...,a_b. Add a virtual root if the forest is disconnected. The linear-extension count is exactly the product over actual/virtual roots of the local multinomials
    e(P)=prod_v multinomial(sum a_i; a_1,...,a_b).
Proof: the root must be first and the extensions of child trees interleave, with no further order constraints; induct on size. This also gives the usual rooted-tree hook-length formula. The proof preserves literal branches, hence works on any finite ancestor-closed subtree of the stopped Collatz basin without assuming the entire positive-integer graph belongs to that basin.

By Legendre's factorial formula,
    v_2(e(P))=sum_v [sum_i popcount(a_i)−popcount(sum_i a_i)].
Consequently e(P) is odd iff at EVERY vertex (including a virtual root) the binary supports of its positive child-subtree sizes are pairwise disjoint. Indeed binary addition replaces two equal powers by one higher power, decreasing the digit count at each carry. This is the exact higher-order branch principle: local subtree sizes, not just the branching degree, decide oddness.

Odd linear-extension count implies the rooted forest is rigid: two equal-sized child subtrees would share a binary bit and force a carry, so at every vertex the child sizes are distinct. An automorphism must fix each rooted child, and induction finishes. The converse is false, e.g. two child chains of sizes 2 and 3 form a rigid rooted tree with count binom(5,2)=10.

In a full b-ary rooted tree of positive depth, b≥2, two equally-sized children force a carry. Thus the whole ordinary full binary/ternary decision tree has EVEN extension count. In a collision-free Moore ball of radius r≥1 in a regular degree-d graph, the rooted BFS tree has d equal branches at the first layer (d−1 further branching); its ancestor poset has even extension count for both d=2 and d=3. The degree-two rim C_7 itself is NOT this tree, and the dual heptagonal owner graph has A→AAB, B→AB rather than a full ternary geodesic tree. The user’s degree/geometry transition changes the branching rule; it does not negate the equal-child carry obstruction.

## 2. Complete prime linear-extension classification for tree posets

If e(P)=p is prime, precisely one local multinomial factor exceeds 1; every vertex other than that one, including the virtual root, has at most one child. The unique nontrivial branching must have exactly two positive child sizes, because a multinomial with ≥3 positive slots factors as at least two nontrivial binomial factors. A binomial(s,a) can be prime only when min(a,s−a)=1, in which case s=p. For interior 2≤a≤s−2 it is composite: s/gcd(s,a)>1 divides binomial(s,a) by s binom(s−1,a−1)=a binom(s,a), while the binomial is larger than s for s≥4.

Therefore every prime-count rooted-tree poset is exactly a chain down to one fork with children chains of sizes 1 and p−1. A forest can instead place that fork at the virtual root. This implies the exact minimum actual size p+1 for a rooted tree, p for a rooted forest.

## 3. Literal stopped Collatz tree: exact prime size, and a comb obstruction

Take ordinary unaccelerated T(n)=n/2 if even and 3n+1 if odd; stop at 1 and remove the 4→2→1→4 cycle by making 1 terminal. In the inverse tree of the positive basin of 1, the first branch occurs at 16: 1→2→4→8→16, unique inverse continuation up to there, since the odd predecessor of 4 would be the terminal root 1 and is excluded. At 16 the two inverse children are 5 and 32.

For ANY integer m≥2 choose that ancestor chain, the leaf 5, and the length-(m−1) chain 32→64→...→2^(m+3). There are m+5 actual vertices, and the single fork interleaves a size1 child with the size m−1 child, so e=m. For prime p this is smallest among ALL finite ancestor-closed rooted subsets of the stopped basin: by Section 2 there is exactly one fork with p child vertices, and its first five vertices along the root path are unavoidable. Thus minimum p+5. In particular the family is genuinely physical and realizes 7 and21 as linear-extension counts, even though both are impossible Hamiltonian-path counts of any tournament (the cited permanent-exclusion theorem). This proves there can be no unconditional, exact count-preserving translator from all odd Collatz-tree-poset counts to tournaments. Such a translator must restrict its domain or carry additional information. It does not prove Collatz or the Chan–Pak prime and 7p lanes.

A stronger obstruction applies to the tempting multi-fork comb compiler. Keep the dyadic spine 1,2,...,2^L and choose a subset B of even exponents e∈[4,L−1]; attach the actual odd inverse leaf (2^e−1)/3 at each chosen site. These leaves are distinct positive odd numbers and not spine vertices. Writing chosen exponents e_1>...>e_b, the local branch factors are
    e(P)=prod_(i=1)^b (L−e_i+i).
Indeed at 2^e_i the main continuation has L−e_i spine vertices and i−1 earlier chosen leaves below, and the other child is one leaf. Consecutive factors differ by e_i−e_(i+1)+1, necessarily odd. Hence if there are at least two forks the count is even. No multi-leaf comb of this type can be an odd composite-count compiler for Chan–Pak. To retain oddness one needs nontrivial side subtrees whose binary sizes pay the branch carry tariff, or a different physical spine. This is an exact obstruction, not a numerical pattern.

## 4. Fermat block gives a different, explicit Boolean carrier

For j≥1 reverse the extreme arc of the ascending tournament on j+2 vertices, R_j. One Hamilton path omits the reversed arc. Each other path is uniquely the reversed extreme pair with some subset of the j middle vertices in ascending order before it and the complement ascending after it. Thus H(R_j)=1+2^j, with an explicit bijection between the noncanonical paths and the Boolean lattice B_j. If the middle vertices are revealed one at a time, its *decision history* is a complete binary prefix tree, but its full subset inclusion graph is a lattice, not a tree. The root-tree extension order from Section 3 is a chain of m possible leaf insertion positions instead; a count bijection maps the exceptional path and binary subsets to those positions but does not preserve subset inclusion as an isomorphism.

Taking j=2^k gives the Fermat number F_k=2^(2^k)+1. When this number is prime, the literal Collatz poset needs at least F_k+5 sites to realize its prime linear-extension count, while the tournament uses only 2^k+2 sites. In particular F_0=3,F_1=5 correspond to the first two R_j orders3,4, not a Moore graph degree classification. This is an exact exponential (in the tournament order) size gap between the two natural carriers, not an argument for another Fermat prime. The finite Fermat seam above already realizes some other odd counts by H_A+2^j L_A: it uses a named endpoint relaxation, not a product of the tree's two child counts. That is the useful transfer target, rather than numerical coincidence.

## Replay and scope

Literal unaccelerated map verification and independent rooted hook product: every m=2..100 in the single-fork construction, and all 2,045 dyadic-comb choices for L=4..22, matched the formulas and the two-fork evenness obstruction. Source inequality 7/21 is the known permanent tournament gap, not a new claim. None of this resolves general Chan–Pak or Collatz; it provides a sharp structural boundary and a precise no-carry condition for a possible next compiler.
