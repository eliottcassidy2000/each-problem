# Half-base exceptional bound for the integral repeated-path quotient

Use the [degree-three decomposition](https://github.com/eliottcassidy2000/each-problem/commit/08f9f7a8e6bfaa5378050a2c4b2cd52e5d90a400) and [random tournament model](https://github.com/eliottcassidy2000/proven-conjectures/commit/98c7d98211c4553e6b45b7821c5a99bc4446cf00). For a uniform labeled n-vertex tournament, the composite

    Ω₄(reg; Z) → Ω₃(reg; Z) → Q₃ = Ω₃(reg; Z)/Ω₃(dist; Z)

is onto except with probability **O(n⁵ 2^(−n))**. The second arrow is the quotient. This is not vanishing of regular H₃. Nor do we claim optimality of the exceptional rate.

The device is to use a *shortest unfilled cycle*, not a universal set of common-neighbor tests. For a given root v let B have O=N⁺(v), I=N⁻(v), and edges o→i from O to I. Its integer cycle lattice is the v-summand of Q₃. An alternating cycle C corresponds to the sum of (v,o,i,v) with alternating coefficients along C. Call a cycle filled if its class, with zeros in the other summands, is in the displayed image. Simple cycles generate integrally, for instance by a spanning forest.

## Direct witnesses and a counting rule

An external O-vertex c with no B-edges to the cycle's I-vertices fills C. Append c to the alternating sum. The two forbidden interior deletions cancel by the two zero margins. Deleting the penultimate v gives allowed distinct paths since every cycle i points to c. The first face is distinct, and deleting c gives the desired cycle. An external I-vertex with no edges to the cycle's O-vertices works by prepending. This is the append/prepend construction applied to **all lengths**.

Expose the root and cycle. Each external vertex independently has one of 2^(k+1) equiprobable types at a cycle of length 2k: its shore and its neighbor subset on the opposite cycle shore. Cross edges between external vertices are still fresh coins.

We will have r disjoint pairs of allowed labels. If a label is split into two options, each option is charged the full original probability for an upper bound. Within each pair all edges from one label class to the other must have a specified orientation. On m vertices this costs at most

    C^r (r / 2^(k+1))^m.

Indeed first assign each vertex a pair, then for a pair with a vertices the sum over all splits is Σ_j binom(a,j) 2^(−j(a−j)), bounded by an absolute C: for j≤a/2 bound by binom(a,j)2^(−ja/2) and double, giving ≤2(1+2^(−a/2))^a. The pairs concern disjoint vertex sets. This estimate includes empty classes and requires no independence between alternative splittings.

## A square

Name the two rows a₁,a₂ and the two columns b₁,b₂. A nonfilled square has no outside empty type. On each side only two singleton labels and one double label remain.

For an external double row x split the original square by inserting x between its two rows. The two smaller expressions are squares on rows (a₁,x) and (x,a₂) with opposite x contributions. For either i, an outside singleton column adjacent only to the other original row and **not** adjacent to x is a direct witness for the square (a_i,x). If the original square fails to fill, at least one of these two witness sets is empty. Label x by one failed option. All edges between this split label and its matching singleton column class must be present in B. Do the transpose for double columns against singleton rows. This gives exactly **four disjoint label pairs**, so the cost for a fixed square is ≤C⁴(4/8)^(n−5). Summing over roots and squares gives O(n⁵2^(−n)).

## A shortest obstruction of length 2k ≥ 6

At a root with any failure take a shortest unfilled simple cycle. It has no chord, since the two smaller cycles would sum to it up to sign. The internal non-cycle cross edges alone thus cost 2^(−k(k−2)).

An exterior vertex cannot have two nonconsecutive neighbors in the cyclic order of the opposite shore: the two-edge shortcut would split C into two strictly shorter cycles. For k=3 every pair is consecutive, but the full triple also fails as a possible type: coning from that vertex writes the cycle as the sum of three squares. In general a vertex with all opposite cycle neighbors gives the same k-square cone. The only possible types are therefore a singleton or a consecutive double on either shore.

Each double is a twin of one cycle vertex a with respect to the opposite cycle sites. Replace a by this external twin x. The difference is a square, hence filled by minimality. The new cycle must be unfilled. Thus every opposite external singleton with sole original neighbor a must be adjacent to x: otherwise it sees nothing on the replacement cycle and directly fills it. The doubles and corresponding opposite singletons give **2k disjoint pairs**.

The sum of the resulting probabilities over k≥3 is bounded by

    Σ n^(2k+1) 2^(−k(k−2)) C^(2k) (k/2^k)^(n−2k−1)
    ≤ (3/8)^n exp(O((log n)²)).

For the inequality use k/2^k≤3/8 and complete the square in k in the remaining exponent. This is o(2^(−n)). Together with the square case it proves the result.

The exponent improvement comes from charging a simultaneous complete rectangle of cross edges for *all* replacements, rather than reserving one independent trial per pair of spare vertices. All fillings are integral alternating sums. Consequently the inclusion of distinct paths induces a surjection on degree-three homology on this event: subtract a regular boundary to make a cycle distinct. Injectivity is a separate question.
