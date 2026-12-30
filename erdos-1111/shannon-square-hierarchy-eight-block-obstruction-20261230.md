# A square-power hierarchy already forces the eight-block c=4 obstruction

This strengthens the model-limit proofs of [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798611435351239) and [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/8fd0ef185d8c18ee087340efde6b4dd2dbce231e). It also closes the possible rescue of the compressed fifth-power hierarchy in [our quantitative construction](https://github.com/eliottcassidy2000/each-problem/commit/1dfeb679b179a751853700a763950d84685c8895). The new argument uses entropy at the final tiny anchor rather than 4^n. It does NOT settle c=4 for general graphs.

## Theorem
Fix r≥8, D_*≥(100r)^128 and any real parameters D_e≥D_* ordered as McKenna/Liu–Meng (increasing upper endpoint, decreasing lower endpoint), with D_f≥D_e² whenever e≺f. Independently include every cross-block edge with probability D_e/n. As n→∞ these graphs, even after arbitrary o(n) vertex deletions, contain anticomplete sets each of chromatic number ≥4.

Set x=D_(1,7), y=D_(4,8), z=D_(3,8); y≥x²,z≥y². Put C=100r, α=1/(Cx), β=1/(Cy), η=α³/100. All parameters fixed while n grows.

### 1. A small robust nonbipartite lower shore
Use Ramanujan's two-independent-batch construction on the first three blocks: split edges with probability at least D_*/(2n) in each batch with exact original union law. Orient the first batch cyclically 1→2→3→1. Directed DFS gives a path of ≥n/4 vertices w.h.p.: otherwise at the time n/2 vertices are finished, one block has ≥n/6 finished while its successor has ≥n/4 unvisited and no forward edge between them. The probability of any such empty rectangle is at most 3·4^n exp(−D_*n/48)=o(1). Take the first 3 floor(αn) vertices of that path as L, αn+O(1) per block.

Any deletion of ≤ηn vertices leaves at most ηn+1 path components, so for each deletion at most 2^(ηn+1) two-colour assignments. Two of the three block-majorities share a colour; for n large each of their same-colour classes has ≥αn/4 vertices. The independent second batch eliminates that assignment with probability at least 1−exp(−D_*α²n/32). The union over deletions and assignments has entropy exponent at most
    n[η(1+ln(3α/η)+ln2)+o(1)].
It is <D_*α²n/32: use η=α³/100, α≤1/C, and α ln(1/α)≤1. Hence w.h.p. deleting ≤ηn vertices never makes L bipartite.

### 2. The anchor can be much less dense than the old proof required
Take fixed T⊂V_8 of floor(βn) vertices. Conditional on L, edges to T are still independent, each probability at least z/n for any first-three block. For any i≤3, demand an edge between every U⊂L_i of size ceil(ηn/6) and every W⊂T of size ceil(βn/6).

The no-edge probability ≤exp(−zηβ n/36). The number of choices is at most
    exp(n[(η/3)(1+ln(6/η))+(β/3)(1+ln(6/β))]).
Indeed use ambient blocks of n, ceil thresholds at most twice their unrounded values. It is enough that
    zβ ≥48(1+ln(6/η)),    zη ≥48(1+ln(6/β)).
These inequalities follow already from square growth:
    zβ≥y/C,
    zη≥y²/(100 C³ x³)≥sqrt(y)/(100 C³).
For an explicit coarse check, x≤sqrt y, C≤y^(1/128) and y≥C^128 with C≥800. Then 1+ln(6/η)=1+ln600+3ln C+3ln x≤ 9+2ln y; 1+ln(6/β)≤3+2ln y. Using ln y≤4 y^(1/4), both right sides are ≤816 y^(1/4) and the two lower bounds exceed this because y^(1/4)≥C^32. Thus anchor failure probability per i is ≤exp(−zηβ n/72)=o(1).

Let B=L∪T. If B after o(n) deletion were 3-colourable, one colour occupies ≥βn/6 of T, hence fewer than ηn/6+1 vertices of each L_i (else the above expansion violates proper colouring). Remove that colour from L along with the o(n) deletions: <ηn vertices have been removed, contradicting robust nonbipartiteness. Thus χ(B)≥4.

### 3. Four middle blocks make the other shore
Let A consist of vertices in V4,...,V7 with no neighbour in B. Condition on L,T (selected without the middle edges). Each middle vertex has probability ≤3αx+βy=4/C of any neighbour in B, independently across middle vertices. Thus ≥3.9n middle vertices survive w.h.p., and arbitrary o(n) deletion still leaves that lower bound with o(n) error.

For each pair, w.h.p. there is no empty rectangle of side ≥n D_*^(−1/3), by the crude 4^n exp(−n D_*^(1/3)) bound. An independent set has at most one block of that size, so total independent-set size ≤n+(r−1)nD_*^(−1/3)<1.01n. Three independent sets cannot cover A, and χ(A)≥4. By definition A,B are disjoint and anticomplete. All high-probability events and linear robustness occur simultaneously.

## Consequence
Not only the original 36th-power and new fifth-power hierarchies, but every hierarchy with at least square growth at the stated base has a typical pair of anticomplete 4-chromatic shores. Entropy at a tiny anchor changes the condition from zηβ≫1 to zβ≫log(1/η) and zη≫log(1/β). This is why reducing growth alone cannot rescue the independent ordered random construction within this regime. Different graph distributions (or atypical, specially constrained outcomes) remain open. The original #1111 is disproved; the sharper c=4 boundary remains.
