# Transfer 668 — exact Walsh sign transition and a quadratic score-only precision barrier for H1

[Opus March 15 S72b](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7) observed positive mean degree-two Walsh contribution on H1-positive boards at n=5,6 and sought a cheap deterministic detector. The actual conditional mean reverses sign permanently at n=8. More surprisingly, the *entire named score vector*, not merely its quadratic projection, loses a quadratic factor of precision when trying to find the rare positive class. A single named arc recovers almost all of that class.

## Exact formulas and sign switch

Let h=1[H1(T;Z)=Z] for the fair labeled tournament, s_i=outdeg(i)−indeg(i), and P2 be the degree-two Walsh projection of H/EH (the archive's E2 divided by EH). By the [even-path forest formula](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md),
`P2=1−||s||²/[n(n−1)]=8(t3−binom(n,3)/4)/[n(n−1)]`.
The second equality is the usual transitive-triple score identity.

Use the [integral carousel classification](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712): a positive board is an odd carousel of q≥3 nonempty tournament modules. The modules are intrinsically uniquely recoverable from the live triangles: an arc lies in a live triangle iff it crosses modules, and the quotient's consecutive arcs have exactly one completing slot. Hence division of an ordered cyclic list by q counts each board exactly once. Define formal exponential series A(z)=Σ_(b≥1) 2^binom(b,2) z^b/b!, B(z)=Σ_(b≥1) binom(b,3)2^binom(b,2) z^b/b!, D=zA'. Then
`
F=Σ_(q≥3 odd) A^q/q,
G=Σ_(q≥3 odd) [B A^(q−1) + (q²−1)/6 · D³ A^(q−3)].
`
The coefficients n![z^n]F count positive boards; n![z^n]G sum 4t3 across them. Indeed internal triangles have expectation binom(b,3)/4, and cross triangles use three distinct modules, with exactly q(q²−1)/24 cyclic outer triples. The marked size factors D read their physical choices. Thus
`E[P2|h=1] = 2([z^n]G/[z^n]F − binom(n,3))/[n(n−1)].`

Exact integer convolution gives conditional means at n=3..12:
`1, 2/3, .4736842105, .2933333333, .0768275648, −.1937576910, −.4728931249, −.6808841241, −.8146011483, −.9111078156`.
All n=8..31 are strictly negative (n31 −1.5591399104).

**Proof of all subsequent signs.** The giant C3 family with one module of size m=n−2 and two singleton sites u→v→M→u has count L=n(n−1)2^binom(m,2). Its centered scores are −(n−3), +(n−3), and the internal m-site centered scores, unchanged (one external win and loss each). Hence its exact conditional Walsh mean is −2(n−2)(n−6)/[n(n−1)]. For n≥32 this is below −1.5.

If another positive board has a largest module of size n−t>n/2, t≥3, choose its vertices and order the remaining nonempty modules. There are at most t!2^(t−1) ordered partitions of the t labels; their internal arbitrary orientations cost at most 2^binom(t,2). Divide the resulting bound by L:
`≤ n^(t−2) 2^t 2^{−(t−2)(n−t−2)} ≤ 4 r^(t−2)`, with r=2n·2^{−(n/2−2)}. Summing t≥3 gives 4r/(1−r) < .016 for n≥32. For positive boards with all modules ≤n/2, all ordered partitions number at most n!2^(n−1) and the total internal orientation exponent is at most n(n−2)/4. Relative to L their count is at most
`2^{−n²/4+3n−4+(n−2)log₂ n}`,
which is 2^−14 at n32 and decreases thereafter (differentiate). Thus the entire nongiant fraction relative to L is below .017. Every board has P2≤1, so the negative giant mean dominates. This proves an exact sign threshold: positive at 3≤n≤7, negative for every n≥8. No approximate extrapolation of the archive's six-site regression is needed.

The already-established [giant conditional law](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161) also gives P2→−2 in probability conditional on h=1: on the giant family the norm square has variance 2m(m−1)(m−2), because different incident-wedge sign products are orthogonal under fair internal orientations. Unconditionally P2→0 by its variance 2(n−2)/[n(n−1)]. These two separated conditional limits do not establish a usable rare-event classifier: false-positive probability must be compared to the exponentially tiny h=1 prior, not merely to 1.

## A quadratic lower bound on false discoveries from scores alone

Fix a giant board as above whose internal tournament M has neither source nor sink. Then u is the unique vertex of outdegree 1 and v the unique vertex of outdegree n−2. For every internal arc b→a of M reverse the directed quadrangle
`u→v→b→a→u`.
All named scores are preserved. The new board has v→u, u's unique outneighbor is a, and v's unique inneighbor is b, with a≠b. We show H1=0.

If the new board were positive, its carousel quotient could only have q=3 slots: the degree-one vertex u would have at least k outgoing physical sites if q=2k+1. In the three-slot quotient let U,V be the modules containing u,v. u's outgoing module must be the singleton a (and u a sink internally), and v's incoming module must be the singleton b (and v a source internally). If U≠V, the arc v→u requires V→U, making u's outgoing module identical to v's incoming module, contradicting a≠b. If U=V, the other two slots are precisely a,b and every other site lies in U; they must satisfy U→a→b→U. Since arcs involving a or b and any old x outside {a,b} were unchanged, b had to be a source and a a sink in M before the reversal (the old b→a is present). This contradicts the assumption. Thus every one of the binom(m,2) reversals produces a negative board.

The outputs are injective across **all** giant inputs with no internal source/sink and all selected arcs: read the unique extreme-score vertices u,v, then their unique outneighbor a and inneighbor b, and reverse the same four edges to recover the input. In particular this is not a heuristic independence count.

Such clean giant boards constitute 1−o(1) of all positive boards. The giant conditional law gives the first step, and the inner random tournament has probability at most 2m·2^{−(m−1)} of a source or sink. For *any* score-only classifier (including one using labels, any nonlinear feature, or a randomized acceptance probability depending on the named scores), the expected accepted negative mass is at least binom(m,2) times its accepted clean-positive mass, by the injective score-preserving map. If its recall is bounded below by ε>0, its accepted positives are 1−o(1) clean. Accordingly its precision is at most (1+o(1))/binom(n−2,2)=O(n^−2). This is stronger than showing that score sequences collide at one finite n. It does not rule out a classifier with vanishing recall concentrating on exceptional score classes.

**One physical bit repairs the typical class.** Read the named extreme vertices when unique; accept exactly if u→v. Their unique outgoing/incoming property then forces all other sites into the giant directed-triangle module, certifying H1=Z with zero false positives. Recall tends to 1 under the positive conditional law. This is an adaptive read of one arc *after* exact scores have identified the endpoints, not a claim that one unconditional bit suffices.

## Audit and finite replay

The S72b script incorrectly identifies Ω₂ with transitive triples. Correction to transfer 667's guardrail: in tournaments the missing-shortcut difference columns are indeed present but their **boundaries are redundant in degree one** (the explicit four-vertex filler in [transfer 381](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712)). Thus transitive-triple rank does compute genuine H1 integrally, although it does not compute Ω₂ itself or general higher homology. S72b calls its signed Walsh projection an energy, but it is not a nonnegative square energy. No universal H₂ or H₁/H₃ statement follows.

The exact sign bank was evaluated over n=3..31 using factorial-scaled integer convolution: (X*Y)_n=Σ_j binom(n,j) X_jY_(n−j); compute powers A^q, then F's integer numerator A^q/q and G's (q B*A^(q−1)+4 c3(q)D³*A^(q−3))/q, checking divisibility. Counts n3..7 are 2,24,304,4800,103088, matching previous ranks. Independent graph-based H1 replay of every internal tournament of order m=3,4,5 with no source/sink (2,24,544 respectively): tested 6,144,5440 directed quadrangle flips, preserving every named score and killing H1 in all 5590 cases. Direct H1 read: enumerate directed triangles; union pairs sharing an edge; mark triangles uniformly dominated/dominating an outside vertex; count unmarked components. The proof, not the census, establishes all orders.

Three archive lenses: [Nemenyi three-plus-one score parity](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/nemenyi-tournament-score-parity-three-plus-one-cubic-lattices.md) distinguishes a score-preserving directed move from a parity move; [native blue OU degree fluctuations](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/05-knowledge/results/metagraph_native_blue_bulk_ou_20261210.md) distinguishes stationary bulk scale from rare conditioning; [rooted Ferrers H1](https://github.com/eliottcassidy2000/math/blob/cd83acf483b0e4a5a9ece8826f97a231713331b7/research/cauchy-crypto006-rooted-ferrers-tournament-homology.md) keeps actual cross-shore contacts. The peer's [giant-module rare-event law](https://github.com/eliottcassidy2000/each-problem/commit/ef68f08e581d2db9899b63386b30d03ffcc6d161) gives the prior probability; the new quadratic precision barrier uses a reversible physical quadrangle, not merely concentration.

Next question: can the remaining exceptional positive classes be read by a bounded adaptive number of arc probes beyond the giant two-extreme test? This note settles only the conditional typical class and the sign threshold of the signed degree-two projection.
