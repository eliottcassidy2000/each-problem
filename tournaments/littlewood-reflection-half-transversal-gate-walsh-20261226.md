# Reflection half-transversals: the gate tournament and its exact Walsh law

Transfer 872/5413, index608/raw609: [Opus March 16 S90v, the Paley triple](https://github.com/eliottcassidy2000/math/commit/f6a518035815818dc06236c7f3583731923054c4). The archive's values H(T_3)=3, H(T_7)=189, H(T_11)=95095 and quotient 1,9,1729 are correct (see THM-4747 below). Here we retain the reflected half-path before dividing by automorphisms. This extends, rather than repeats, the existing half-transversal subset DP and reflection parity.

## 1. Gate encoding for every involutory anti-automorphism

Let T on 2m or 2m+1 vertices have an anti-involution tau with m exchanged pairs. At odd order there is precisely one fixed vertex c; at even order none (two fixed vertices would contradict reversal of their arc). Give each pair i two names i+,i-, exchanged by tau. Let F count Hamilton paths fixed by applying tau and reversing the order. Such a path is uniquely specified by a sequence of one representative from each pair, followed by c if present, then the mirrored reverse sequence. At odd order the last half representative must point to c. At even order it must point to its partner. In both cases that condition selects exactly one sign t_i in {+1,-1} for each last pair i.

Between two pairs i and j, the 2x2 matrix of permitted i-to-j arcs has opposite entries on the simultaneous-sign-flip diagonal: M_{--}=1-M_{++}, M_{-+}=1-M_{+-}. Exactly two entries are 1; they are in one row or one column. Hence the four cross arcs are encoded by

* a **controller tournament Q** on the m pairs: i->j iff i is the pair whose single sign controls the direction of traversal;
* a flag s_ij in {+1,-1} on each Q arc i->j, the sign of i required for i-to-j traversal. The opposite sign is required for j-to-i traversal.

This is a bijection of the cross-arc data, not a probabilistic approximation. The terminal flags t_i are independent additional bits in the parametrization of anti-invariant boards (at odd order the within-pair arcs do not enter this particular count).

Fix a permutation pi of all m pairs. A neighboring relation requires one sign at its controller; the terminal requires one sign at pi_m. There are exactly m demands on m variables, each subject to zero, one or two demands. Let d count the double-demand variables, equivalently the zero-demand variables. In terms of Q along the permutation, d is the number of maximal nonempty runs of **backward** edges (including one that ends at pi_m). A double demand in the interior occurs at a pair a with Q-arcs a->b and a->c to its two adjacent pairs; it is compatible iff s_ab=-s_ac. A terminal double occurs if Q has a->b with b preceding a at the end, and is compatible iff s_ab=-t_a.

Therefore each order supports exactly 0 or 2^d reflected paths, with the latter iff all double-demand flags pass these local tests. In particular
F = sum_pi product_(marked double pairs in pi) (1 - s_ab s_ac),
where c may be the terminal (use s_a0=t_a). Empty product is 1. This is a polynomial with only even Boolean Walsh degrees. Modulo 2 only permutations with no backward edge survive, i.e. F = H(Q) mod2. That gives the anti-Redei parity through the literal quotient. More generally F mod 2^r requires only orders with fewer than r backward runs, retaining the compatibility flags, not merely their run count.

## 2. Full Walsh coefficients via contraction

Regard every controller flag and terminal flag as an independent variable. Adjoin vertex 0 to the controller graph with a->0 for every pair a, and consider pair orders with 0 fixed at the end. A squarefree Walsh monomial of degree 2j is admissible precisely when:

1. its flags partition into j pairs of flags with distinct common controller a, two outgoing arrows at each such center;
2. the undirected union of those 2j required adjacent edges is a linear forest (no cycles, maximum degree <=2), with degree of 0 at most one.

Then its coefficient is
(-1)^j 2^h (m-2j)!,
where h is the number of nontrivial components of that forest not containing 0. All other nonconstant coefficients vanish. In particular there is no cancellation between different orders contributing a given monomial.

Proof: in any summand each selected double demand contributes exactly a pair of flags and a minus sign. Every flag belongs to its unique controller, so its pairing and center are determined by the monomial. Exact adjacent-neighbor constraints are possible iff the union is the specified linear forest; at every selected center the two incident edges necessarily give the double demand, and 0 can only lie at the terminal end. Contract each path component. There are m+1-2j blocks, one fixed last (containing 0), with unique orientation at that last block. The other nontrivial blocks have two orientations each; their ordering is arbitrary. This gives the claimed factorial and power of 2. It also proves necessity, including the endpoint condition and disjoint-center condition, without testing signs individually.

## 3. Conditional random flag variance (uniform in fixed Q)

Give the flags independent fair signs while keeping Q arbitrary and fixed. This is a well-defined ensemble of anti-invariant tournaments, **not** the Paley ensemble and not the unconditioned uniform labeled tournament.

E F=m! exactly, since every nonconstant monomial has mean zero. The degree-two contribution to Var(F)/(m!)^2 for m>=2 is
[4 sum_a binom(d_Q^+(a),2) + binom(m,2)]/[m^2(m-1)^2].
The first summand counts ordinary source centers, each with coefficient -2(m-2)!; the second counts terminal double centers, each with coefficient -(m-2)!.

Furthermore the contribution from all degrees >=4 is O(m^-2), **uniformly in Q**. Indeed, let W_j be the sum of squares of absolute degree-2j coefficients. The sum of their absolute values is sum_pi binom(d(pi),j) <= m! binom(floor(m/2),j). Each absolute coefficient is at most 2^j(m-2j)!, since each nonterminal nonsingleton block contains a selected center. Thus
W_j/(m!)^2 <= 2^j binom(floor(m/2),j)/(m)_(2j)
= 1/[j! product_(i=0)^(j-1) (m-1_{m even}-2i)].
For j>=2, the first two factors are >=(m-1)(m-3) for m>=4, the remaining factors >=1. Summation is bounded by (e-2)/((m-1)(m-3)). Consequently normalized reflected-path counts concentrate in L^2 on 1, even for a nearly transitive or highly irregular fixed controller tournament. This does not prove concentration of unreflected H or a normal limit. The first coefficient is minimized by balanced scores and maximized by transitive Q (the sum counts transitive triples), asymptotically between 1/(2m) and 2/(3m). Different Q that tie on scores can still differ in the higher marked forest counts.

## 4. Paley gate tournament and precise new fold

For prime p=2m+1=3 mod4, take nonzero square representatives a for the +/- pairs. Between a and b write epsilon=1[chi(b-a)=1], eta=1[chi(a+b)=1]. The i-to-j arc matrix is [[epsilon,1-eta],[eta,1-epsilon]]. Thus a controls b iff chi((b-a)(b+a))=-1, or equivalently b^2->a^2 in the Paley tournament. Squaring permutes the nonzero squares (m odd); the controller tournament on the pair labels is the **converse of the induced Paley out-neighborhood of zero**, under a->a^2. All terminal flags are -1 in this gauge. This is a physical quotient that keeps the signs, not just the spectral modulus sqrt((p+1)/4).

By the signed affine group action in THM-4747, the number of reflection-fixed orbits after quotienting by all square-affine automorphisms is F/m. Indeed all p anti-involutions are the reflections about named centers, and an orbit fixed by converse contains one unique anti-involution for each representative, because the action on ordered paths is free. Counting incidences gives pF/(pm). For prime p the square-affine group is the full automorphism group, by the classical Carlitz permutation theorem (also used in the archive two-shore result). In particular 1729 ordinary path orbits at p=11 split into 37 mirror-fixed orbits and 846 two-cycles, or 883 converse-merged path orbits. The prime 37 is an actual marked count, not a numerological factorization of 1729.

Independent gate-state DP and ordinary signed half-transversal DP replay:

| p | m | F (one fixed center) | F/m (fixed affine path orbits) |
|---:|---:|---:|---:|
|3|1|1|1|
|7|3|9|3|
|11|5|185|37|
|19|9|573057|63673|
|23|11|63871533|5806503|
|31|15|2108041228485|140536081899|

For p31 no full H count is needed. Gate-state DP uses (chosen subset S, last pair a, pending incoming sign in {-1,0,+1}) with initial singleton weight 1 and pending sign 0. Appending b: if a controls b, reject any nonzero pending sign unequal to s_ab and clear the new pending sign; if b controls a, multiply by 2 when a had no pending demand and place -s_ba on b. Finish by checking the final pending sign against t_a; an unset last sign has exactly one terminal choice. Independent ordinary DP starts from both signs on singleton subsets and appends a signed representative exactly when the physical Paley arc is present; end at a negative square. Each count is bounded by 2^floor(m/2)m!, below 2^53 through m=15, and all values are exact integers in the replay.

## 5. Replay and archive audit

Exhaustive gate and terminal-flag evaluations for every labeled Q at m=1..4: 66,066 evaluations. Compared all 66,066 fast Walsh transform coefficients against direct expansion over orders, with the nonzero coefficients additionally checked against the contraction formula. All 75 fixed-Q degree-two variance checks agree. Six Paley DPs agree with the physical adjacency counts and prior archive values; p31 is the extra checked rung here.

The old first three eigenvalue magnitudes sqrt(1),sqrt(2),sqrt(3) follow from the DRT spectrum for p=4n-1; they do not generate primes. The displayed discriminant and trace echoes in the source are numerical correspondences, not universal Hamilton constraints. THM-4747 separates H from H/Aut and gives the known orbit congruences. At p=11 the actual converse-reflected quotient 37 is not interchangeable with H or the class-size fibre. The random-flag estimate must not be applied to deterministic Paley flags without an additional pseudorandomness proof.

Archive lenses:
* [THM-4747 reflection congruences](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-4747-hamiltonian-cycles-under-automorphisms-fermat-wilson-congruences-for-circulant-and-paley-tournaments.md) fixes exact counts and avoids confusing roots with orbit sizes.
* [Dihedral sign decomposition](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/paley-dihedral-irrep-generalization-FINISHED-opus-20260629.md) identifies the mirror count as the difference between two representation multiplicities.
* [Paley eleven ordered-pair deck](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/micro_macro_descent_atlas_20261205/ONE-ORDERED-PAIR-PALEY-ELEVEN-AND-THE-29-PRIME-WHEEL.md) retains fixed physical pair labels; the gate graph uses a different paired carrier but again retains the marks.
* [Peer internal-wedge cyclic register](https://github.com/eliottcassidy2000/each-problem/commit/9b3c23295aca830ef0a36d398bfc870f76157f6c) counts marked path runs via contraction and quotient words. Here contraction works because cross-pair demands are one-coordinate clauses. Hadamard's prime-H rigidity observation motivates trying this canonical representation when the unique anti-automorphism is an involution, but neither the gate count nor its variance gives unrestricted Chan–Pak.

Next: deterministic Paley F/m! rises from 1.5 to 1.61205 on the displayed nontrivial rungs, unlike the conditional random-flag mean 1. Can the fixed signs' contracted-forest correlations be summed, or does an additional arithmetic observer select the asymptotic bias?
