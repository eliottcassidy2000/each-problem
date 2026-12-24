# S281 — full residue coverage and power sparsity prohibit positional automata

Source [S281 seven-letter selection theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session281_chanpak_20261112/selection/PROOF.md). Let S be the actual scalar support from the rooted singleton under its fixed seven physical letters. We use its proved all-modulus admissible residue coverage and bound |S cap [1,X]| <= (1000/41) X^(4/5). The source already excludes rational unary generating functions; here the new obstruction concerns arbitrary positional radix recognizers and arbitrary polynomial-coefficient recurrences.

**Theorem (every radix).** For every integer base b>=2, the canonical base-b expansions of S do not form a regular language. More generally any deterministic finite-state recognizer with r states accepting ONLY true members of S and at least one representative of each admissible residue modulo b^k must obey

    r >= k/4 - (5/4) log_b(2000/41).

The same resource bound applies to nondeterministic automata counting states, since the argument shortens one accepting path, not a determinized state set.

Proof. For each of the at least b^k/2 admissible residues choose an accepted word. If its expansion has at most k digits, its value is already below b^k. Otherwise retain the final k digits and shorten the nonempty prefix: preserve its first nonzero digit and the automaton state immediately before the suffix. Delete loops from the path for the remainder of the prefix until that part has length at most r-1. (For an NFA, retain the particular run; epsilon transitions can first be removed without increasing the number of states.) The shortened word remains canonical, remains accepted, and retains the same residue. Its length is at most k+r, so its value is below b^(k+r). Different residues give distinct integers. Then
    b^k/2 <= (1000/41) b^((4/5)(k+r)).
Solving proves the inequality. If a fixed automaton recognized all S, its r would be constant while k is arbitrary, contradiction. QED.

This is a general sparse-support theorem: exponent alpha<1 and at least c b^k occupied suffixes force at least ((1-alpha)/alpha)k-O(1) states. It distinguishes a finite automaton producing valid *construction words* from an automaton recognizing their actual positional numeric outputs. It does not preclude a powerful algorithm that uses growing memory or a sparse language with missing residue classes.

**Theorem (every polynomial recurrence).** If a sequence c_n over a characteristic-zero field is nonzero exactly for n in S, then no nontrivial eventually valid linear recurrence with coefficients polynomial in n exists. In particular the characteristic series and any actual positive multiplicity series supported on S are not D-finite, and are transcendental over C(z).

Proof. The source proves arbitrarily long gaps of omitted odd targets; also every even target is omitted, so S has arbitrarily long ordinary consecutive gaps and infinitely many later members. Alternatively the power-sparse bound alone proves this via average gap length. Suppose sum_{j=0}^d p_j(n)c_{n+j}=0 eventually, with p_d nonzero. Above all integer roots of p_d, every d consecutive zeros propagate indefinitely. A sufficiently late gap of length d forces the entire later sequence zero, contradiction. For d=0 the contradiction is immediate. Coefficient extraction of a nonzero polynomial differential equation yields such a recurrence; algebraic functions in characteristic zero are D-finite because derivatives remain in their finite-dimensional algebraic extension of C(z). Thus no transcendence theorem external to the elementary finite-dimensional argument is needed.

Additional finite control: BFS on the actual seven matrices modulo 2^k does not generally reach all odd triples, even though every odd scalar is reached. The first strict full-packet failure is k=4 (305 of 512), and scalar shortest-depth diameter is only 3 through k=7. This is an experimental gap between scalar and packet, NOT an all-k short-depth assertion.
```json
[{"k":1,"states":1,"N":1,"diam":0,"scalarDiam":0,"missing":0},{"k":2,"states":8,"N":8,"diam":2,"scalarDiam":1,"missing":0},{"k":3,"states":64,"N":64,"diam":4,"scalarDiam":1,"missing":0},{"k":4,"states":305,"N":512,"diam":5,"scalarDiam":2,"missing":0},{"k":5,"states":1700,"N":4096,"diam":6,"scalarDiam":2,"missing":0},{"k":6,"states":11175,"N":32768,"diam":8,"scalarDiam":3,"missing":0},{"k":7,"states":68568,"N":262144,"diam":9,"scalarDiam":3,"missing":0}]
```

Old roots: THM2200's convex-semigroup support holes, THM4077 Mahler's 2-adic tangent full shift, and the Rule30 finite-cylinder versus actual single-seed distinction. The recent reverse-bit carry optimum and twin-type capacity lower bounds are close in spirit: one must retain the complete positional suffix at a physically valid height. There is no implication for unrestricted Chan–Pak.
