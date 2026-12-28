# S92z — exact class-query complexity is not the rooted symmetry tax

**Proved scoped query theorem.** [Historical S92z](https://github.com/eliottcassidy2000/math/commit/563cabad1036b31817cf76c34ebfbf357576e918) suggests small rooted symmetry tax guarantees ranking accuracy and stopping after M/4 comparisons (M=binom(n,2)). In the exact noiseless pair-query model the savings are instead exponentially small. Let T be uniform over labeled tournaments (independent fair arc bits). An adaptive policy reads named arcs and must output the isomorphism class of T with zero error for every input. Let B count distinct queries. Then even allowing internal randomness,

    sup_policy E[M-B] = Θ(M 2^(2-n)).

Explicit lower bound M 2^(2-n)/9, upper bound M[2^(2-n)+O(n^3 2^(-3n/2))]. Almost all tournaments must be queried in full.

## Upper bound: unread means self-loop

An unread edge e could be flipped without changing the transcript, so T^e must be isomorphic to T. Thus M-B is at most the number of physical self-loop flips. [Littlewood's exact asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/0796c98d4d600b17838a6b4cd4f6a6d11e7d664a) evaluates its expectation to the upper bound above. Markov bounds the probability of any saving by the same vanishing expectation.

## Lower bound: adaptive pivot bank

Recursively choose a uniformly random pivot in each subset of size>=3, read its arcs to others in that subset, then recurse on each of the two sets of neighbors. Stop at size two; do not query the internal edge. Query all other missing arcs (including intersubset arcs), so the only unread edges are disjoint pairs. Verify their external contacts; if they are not twins query their edge too. If twins, choose an arbitrary orientation: simultaneous transposition of disjoint twin pairs gives the same isomorphism class. This policy is zero-error for every input.

Condition on a named pair being twins (probability 2^(2-n)). In a current part of size m its survival probability p_m is

    p_2=1; p_m=(m-2)/m E[p_(2+Bin(m-3,1/2))].

The conditional internal arcs are independently fair except for equality of twin contacts; a non-twin pivot keeps both on the same side and distributes every other vertex independently. Directly p3=p4=1/3. In fact p_m >= (1/9)(1+4/(m-1)). This holds for m=2,3,4. For m>=5 apply induction and E[1/(1+Bin(m-3,1/2))]=2(1-2^(-(m-2)))/(m-2). Thus 9p_m >=1+[6-8*2^(-(m-2))]/m >=1+4/(m-1), using 5/m>=4/(m-1). Summing over all M pairs gives the lower bound by linearity. Some fixed choice of random tapes attains at least the average under uniform input.

## Bounded error at quarter budget

If a policy makes at most b queries, a transcript leaf contains at least 2^(M-b) equally likely boards. An orbit has at most n! boards. Exact-class success probability is therefore at most min(1,n!2^(b-M)), even randomized/adaptive. In particular b=floor(M/4) gives exponentially vanishing n!2^(-3M/4). This is a pigeonhole budget for exact class recovery, not a claim about ranking accuracy on correlated comparisons.

Three archive roots: [practical synthesis on neutral flips](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/practical_synthesis_s247.py), [coding applications](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/coding_applications_s252.py), and [prime quotient pair modules](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/euler-a000568-prime-deficit-two-local-defects.md). Littlewood's actual loop estimate supplies the upper bound; the adaptive pivot pairing attains its scale. [Nemenyi's triangle-diagnostic cost](https://github.com/eliottcassidy2000/each-problem/commit/7f71e6f0d18abc5c94143674bd8b41ac03d6fd96) asks for named triangle information instead. No unrestricted Chan–Pak proof follows.
