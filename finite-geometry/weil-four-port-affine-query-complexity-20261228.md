# Binary affine four-port reconstruction: quadratic query tariff

**Proved:** query-complexity extension of [S97's affine four-port reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/supersingular/ALL_M_AFFINE_PORT_RECONSTRUCTION.md). No claim about general tournament reconstruction or arithmetic rank.

Let N=2^m, m>=4, and let an arbitrary affine F2^m geometry be placed on a fixed set of N named points. A four-port query says whether four distinct points form an affine plane, equivalently distinguishes the two codimension-two-flat incidence counts of S97. The unknown is the labelled geometry up to affine coordinate change. This is a binary query, not a direct request for the unknown fourth point.

* Every deterministic **nonadaptive** query bank reconstructing every geometry has at least N(N-1)(N-3)/(16(N-4)) queries.
* The same order Omega(N²) holds for randomized nonadaptive banks with per-input success >=2/3, even permitting an arbitrary decoder: the constant lower bound is a third of the displayed number.
* A randomized nonadaptive bank of ceil(9 N² ln N) uniform four-set queries uniquely identifies each fixed input geometry with probability at least 1−1/(N²−1). Exhaustive consistency decoding suffices; no efficient running-time guarantee is made. This is not a claim that one fixed random bank succeeds simultaneously for all inputs.
* The S97 adaptive scan already achieves O(N²) queries, though this note does not prove an adaptive lower bound.

## 1. Lower bound from literal transpositions, not bit counting

For each geometry G and unordered pair of different labels, let G' be the geometry obtained by transposing those labels. These geometries differ: a nontrivial affine map has at most N/2 fixed points, whereas a transposition fixes N-2>N/2. A successful deterministic bank must distinguish every such pair of inputs.

Fix one queried four-set Q and choose G uniformly by relabelling the standard geometry. Its probability to be a plane is 1/(N-3), since a fixed first triple of distinct points has exactly one fourth completion among the N-3 remaining points.

If Q is a plane, replacing any one of its elements by any outside label destroys that property: there are exactly 4(N-4) distinguishing transpositions. If Q is not a plane, for each of its four points exactly one replacement produces a plane, and that completion lies outside Q; exactly four transpositions distinguish it. Within-set or outside-only swaps never change the read.

Thus the expected number of distinguishable transpositions per query is exactly

    [4(N-4)+4(N-4)]/(N-3)=8(N-4)/(N-3).

The sum over queries must cover all binom(N,2) pairs for every G, proving the bound after averaging. Repetition cannot help. For a randomized nonadaptive algorithm couple its internal randomness for G and G'. If the transcripts agree, the two outputs agree and at most one is correct. Per-input success >=2/3 implies probability that the two transcripts differ >=1/3. Averaging over G, transpositions and query randomness gives the same necessary lower bound divided by three. This does not extend by conditioning each adaptive query on earlier answers, since that conditioning changes the distribution of G.

## 2. Robust plane rigidity

Identify one geometry with F2^m, and represent the other by a bijection f of its labels. Let h be the smallest Hamming distance of f to any affine bijection. Let delta be the probability over independent uniform x,y,z in F2^m of

    f(x)+f(y)+f(z)+f(x+y+z) != 0.

We claim delta>=h/(6N). The crude constant is enough.

If delta>=1/6 this follows from h<=N. Otherwise choose an anchor z with conditional failure rate delta0<=delta. Put g(x)=f(x+z)+f(z); the conditional test is the homomorphism test g(x)+g(y)=g(x+y). For each fixed x write D_x(y)=g(x+y)+g(y). With independent y,w, the two identities

    g(x+y)+g(w)=g(x+y+w),   g(y)+g(w)=g(y+w)

each fail with probability delta0 because their inputs are independent uniform. If both hold then D_x(y)=D_x(y+w). The two arguments y and y+w are independent uniform, so the collision probability of D_x is >=1-2delta0. Its most frequent value L(x) therefore has mass >=1-2delta0>2/3 (sum of squared masses is bounded by the largest mass).

For any fixed x,y choose u with D_x(y+u)=L(x), D_y(u)=L(y), D_(x+y)(u)=L(x+y); the union bound gives such a u since total failure probability <=6delta0<1. The three D expressions satisfy the additive identity identically, so L(x)+L(y)=L(x+y). Next, whenever g(x) differs from L(x), the homomorphism test fails on that x for at least 1-2delta0 of y. Hence fraction of disagreement <=delta0/(1-2delta0). It is <1/2; since g is a bijection, L must have full rank (otherwise its image has at most N/2 points and there cannot be agreement on more than N/2 inputs). Undoing the anchor gives an affine bijection within distance <=N delta0/(1-2delta0) <=(3/2)N delta. This proves the claim.

## 3. Random nonadaptive upper bound

Triples with repeated elements can never fail the plane test. Every actual failure is an ordered choice of three distinct elements of a plane in G which is not a plane in G'. Each such four-set gives 24 ordered triples. Both geometries have the same number of planes, so their plane families have symmetric difference delta N³/12. A uniform unordered query thus distinguishes them with probability

    delta N³/(12 binom(N,4)) >= 2delta/N >= h/(3N²).

For the fixed actual geometry, the number of rival geometries at distance h is at most binom(N,h) h! <=N^h: compose a representative with the inverse of its closest affine bijection to make it a permutation moving exactly h points, without changing its geometry. For Q=ceil(9N² ln N) independent queries with replacement, the probability of not distinguishing a particular rival is <=exp(-Qh/(3N²))<=N^(-3h). Union bound over all rivals gives failure <=sum_(h>=1)N^(-2h)=1/(N²-1).

This is an information/query theorem for unknown labelled affine geometry, not an efficient recovery algorithm. It is stronger than the N log N bit lower bound because the oracle is restricted to actual named four-port incidence tests; a generic encoding can use arbitrary bits. The probabilistic upper bound is per fixed founder, not a guarantee for a single universal bank.

## 4. Exact finite controls

Enumerated every four-set in the standard geometries m=3 (plane oracle only),4,5 and every transposition exchanging one member and one nonmember. The predicted distinguishing counts agree in 1,120 +87,360+4,027,520 =4,116,000 tests. At N=16 there are 140 planes, and the total distinguishing-query/transposition pairs are 13,440. At N=32 the corresponding numbers are 1,240 and 277,760. At m=3 this is the hypothetical plane oracle; the S97 codimension-two-flat observer is blind there and is not mistaken for it.

AI-assisted mathematics. The robust homomorphism-test mechanism is standard in property testing, here proved directly with vector-valued outputs. No literature priority claim.
