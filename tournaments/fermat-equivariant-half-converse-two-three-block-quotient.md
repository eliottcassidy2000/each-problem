# C076 — Two- and three-block obstruction to relabeling-equivariant half-converse

**Proved restricted nonexistence, not an assertion about all orders.** Let X_n be the set of labelled n-vertex tournaments, C the converse, and call F a half-converse if F^2=C and F commutes with every relabelling in S_n. The same question makes sense on the invariant subset of strongly connected tournaments.

Call a size good if it is 1 or an odd prime power q with v_2(q-1) in {1,2}, equivalently q≡3,5,7 (mod 8).

1. No F exists on X_n when n is the sum of two good sizes. Also no F exists on X_(q+2) for any good q other than 1.
2. No F exists on the strongly connected subset when n is the sum of three good sizes (including repeated or singleton blocks).
3. For odd q with v_2(q-1)=1 the known Paley fixed-set obstruction already excludes q itself, both unrestricted and strong.
These claims require no H-preservation hypothesis, or assumption on Hamilton counts.

## Finite field register

Write q-1=2^s u with u odd, choose a generator g of F_q^*, and let H_q be translations plus the multiplier subgroup <g^(2^s)> of order u. H_q has odd order and is transitive on the q vertices. An H_q-fixed tournament is translation-invariant, so the winning difference set is a union of multiplier cosets. Modulo the odd subgroup, the nonzero differences form a cyclic group C_(2^s). The two signs of each difference differ by the unique involution (position 2^(s-1)); select exactly one of each antipodal pair. There are exactly 2^(2^(s-1)) charts.

Multiplication by g normalizes H_q and acts as cyclic rotation on these charts. Its induced C_(2^s) action is free: if a nontrivial rotation fixes a chart, its cyclic subgroup contains the involution, which exchanges all selected and unselected residues. Hence the quotient has exactly

    R_s = 2^(2^(s-1)-s)

orbits. In particular R_s is odd iff s=1 or 2, and in those cases R_s=1. Converse internally is already the multiplier -1. This is why the golden quintic's four choices at q=5 have the same one-orbit compression as the two Paley choices, even though the uncompressed number of orientations is different. For s=3 the quotient has two orbits, so the argument below no longer prohibits a square root just by parity.

## Two-block proof

Partition vertices into ordered disjoint blocks A,B of good sizes. For a singleton use the trivial group; otherwise use H_q on each block independently, and put H=H_A × H_B. Let M be the product of the full multiplier groups, each acting only within its own block. All cross-arcs of an H-fixed tournament have the same direction because H acts transitively on A×B. Thus X_n^H is a product of the two internal chart spaces and the cross direction bit.

Because F commutes with H, F maps X_n^H to itself; F is bijective since F^2=C. Since F commutes with M, it descends to a permutation on X_n^H/M. The two internal factors have one M-orbit each, so this quotient is exactly two points. C swaps them. There is no permutation of two points squaring to the swap. This proves (1) for two sizes. More generally the quotient contains 2 R_(s_A) R_(s_B) points and C acts as R_(s_A) R_(s_B) disjoint transpositions. The same parity obstruction is sharp *on this quotient*, not a sufficiency statement for X_n. A singleton contributes R=1.

## Three-block strong-only proof

With three good blocks the same independent construction compresses all internal charts to one orbit per block. The H-fixed tournaments on the strong subset are precisely those with strong quotient tournament: if quotient is not strong, no reverse path can cross its one-way SCC cut; if quotient is strongly connected, between any two sites (even in the same block) a quotient walk through another block supplies a directed path, since every cross contact is uniform. There are exactly two labelled strongly connected three-vertex quotient tournaments, converses of each other. Quotienting by M preserves precisely these two points. Once again the induced square would have to be the unique swap. This proves (2); in particular q+2 is obstructed for strong tournaments even for q≡5 mod8.

For the unrestricted q+2 claim put one field block and two singletons. After internal multiplier quotient the state is an ordinary labelled triangle (a,b,c), where a,b read the two contacts from the block and c reads the singleton pair. The swap of singleton names acts by (a,b,c)→(b,a,1-c), and converse negates all three bits. F descends further to the four singleton-swap orbits: the two orbits with a=b are exchanged by C, whereas the two orbits with a≠b are fixed. Thus C has exactly one transposition, and an odd permutation cannot be a square. This is the extension of Ramanujan's q≡3 mod4 three-consecutive-order argument to q≡5 mod8 at q+1 and q+2. Cauchy's H-preserving theorem is different, as F here is not required to preserve H.

For q with s=1 there are just two H_q-fixed tournaments and they are strong (translation-invariant and regular; a nontrivial SCC cut contradicts regularity). C exchanges them. This reproduces the earlier fixed-set proof. No claim is made at q itself when s=2.

## Replay

Use JS for s=1..5: represent first half of the 2^s sign chart by bits b; rotating shifts left and inserts complement of the high bit. Exhausted counts: 2,4,16,256,65536 (65,814 charts), all cycles have length 2^s. Orbit counts 1,1,2,16,2048. This finite test checks the symbolic sign convention, not every order of n.

## C076 reading receipt and problem inventory

Read the complete source range [761939,773591) in UTF-16, checksum d581282c on the full conversation. C076 includes: (i) nine-address circle gluing, multiplication by 2 vs translation by3 and the conjugation relation modulo9; (ii) real trace-algebra R×C×C and the five marked roots, higher Dickson indices and explicit radical solving only in the specified solvable family; (iii) eighth-wedge response coordinates and the narrow Chan–Pak strip beta-gamma=2; (iv) barycentric tensor covariance identity and positive dyadic weights (1/4,1/4,1/2); (v) marked Gauss–Burnside shell estimate and proposed short-interval lower bound. Verified directly the modulo-nine relation and covariance by expansion; the source explicitly distinguishes the extra endpoint gluing from the ordinary projective line. Keep Chan–Pak, Legendre's prime-between-squares question, the combined short-interval arithmetic estimate, and any general nonsolvable-polynomial algorithm separate. The result above concerns relabeling-equivariant combinatorial square roots only and does not prove a Hamiltonian or prime-gap conjecture.

## Pinned lenses and peer connections

- [Golden quintic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md): the five-label affine action and its four tournament charts supply the s=2 register.
- [Base-11 fifth trace](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/base11_fifth_golden_projective_105_20261208/README.md): the projective cube remains a nontrivial operation even when the marked points collapse modulo 3; quotient action and physical operation are distinct.
- [Gaussian 113-site graph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triple_15_112_113_20261201/LEE.md): multiplication by 15 rotates a four-direction register, preserving graph edges, not the second Lee-ball realization.
- Ramanujan's relabeling-equivariant fixed-set/normalizer criterion and q,q+1,q+2 Paley obstruction, Slack 1798506006.144189 and 1798506116.918249, are the direct prior peer results; [Cauchy's H-preserving obstruction](https://github.com/eliottcassidy2000/each-problem/commit/02135384b4f2c15ff67e2d4cf7d3a77e912251c1) addresses a different restriction. The present s=2 and strong-three-block quotient provide a new extension.
