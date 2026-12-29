# GL000 — marked trace reconstruction has an exact integral precision price

## Direct source receipt

Source: [constantterm/gln at 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). Independently read Challenge.lean lines 28650–28735 and 37710–37780, and the complete modular Results/Definitions.lean and Motives/AbelianVarieties/ClassicalResults/Assembly/MainTheorems/Shtukas.lean. The latter's actual wrapper obtains a Base, invokes exists_placeSystem_scaling_counts, and calls Shtuka.theoremD, Lang.theoremE and Positive.isPositive_of. The Challenge version of Results.shtukas_definition is explicitly sorry; the modular Results/Definitions.lean version has a body. Neither fact by itself certifies the full dependency graph or statement equivalence.

The named ShtukaOf fields include LowLattice, scale, value, both Frobenius containment directions, short Frobenius matrices, uniqueness, and an algebra clause equating a vector-height predicate with a trace-dual boundedness predicate. This note proves a small algebraic precision theorem about a literal finite DVR model only; the source's Vec/Bdd predicates and global asymptotic comparisons are not identified with this model.

## Theorem (marked multiplication from sufficiently precise pair/triple traces)

Let R be a DVR with uniformizer pi and fraction field K. Let A be a finite free associative R-algebra equipped with an R-linear trace functional tau whose pairing (x,y) -> tau(xy) is nondegenerate over K. Fix a named R-basis e_1,...,e_d. Define G_{ij}=tau(e_i e_j) and t_{ijk}=tau(e_i e_j e_k). Let r be the largest valuation among the Smith factors of G. The multiplication structure constants in this basis are determined modulo pi^N by the pair and triple traces modulo pi^(N+r), for every N>=1.

Proof: with e_i e_j = sum_l c_l e_l, the vector of traces t_{ijk} as k varies is G^T c. If two marked R-algebras have congruent Gram and triple data modulo pi^(N+r), subtract their equations. Integrality of the two multiplication vectors implies G^T(c-c') is in pi^(N+r) R^d. Since pi^r (G^T)^(-1) is integral by Smith normal form, c-c' is in pi^N R^d. This argument requires neither a trace-positive real form nor a simultaneous diagonalization, and works in residue characteristic two. If all elementary divisors are units, there is no extra precision charge.

More precisely, with exact G, transform t to Smith coordinates by the left unimodular multiplier for G^T. In the coordinate with Smith exponent r_i, the needed precision is N+r_i, separately; the inverse right multiplier is unimodular. This is a marked anisotropic price, not just the valuation of det G.

## Sharpness even with all trace-word lengths

Take the same split matrix order in both charts:
O_r = [[R,R],[pi^r R,R]], with ordinary matrix trace.
Use basis E11,E22,E12,pi^r E21. The Gram matrix has Smith exponents 0,0,r,r (its off-diagonal 2x2 block is pi^r times the swap). For delta=pi^(N-1), keep three named basis vectors and replace e_3 by f_3=e_3+delta e_4. This is a unimodular basis change within the same order. Each corresponding matrix differs by a matrix in pi^(N+r-1) M_2(R). Multiplying any finite words telescopes their difference into that same ideal. Thus **all** named word traces, not merely the pairs/triples, agree modulo pi^(N+r-1).

But e_1 e_3=e_3 whereas f_1 f_3=f_3-delta f_4: the named multiplication coefficient differs modulo pi^N. Hence the loss r is exact in general, even if arbitrarily long word traces are allowed. It is a loss of marked structural information, not a claim the two unmarked orders are nonisomorphic. The example includes p=2; no division by two.

## Replay

The following finite test is supplementary to the proof. For p=2,3,5,7; r,N=1..4, enumerate all 4^ell words for ell=1..5 in both bases and compare traces mod p^(r+N-1); verify the named f_1 f_3 coefficient -p^(N-1) mod p^N. 87,296 exact word comparisons passed. Reproduce by direct matrix multiplication; the telescope proves all remaining word lengths.

## Bridges and remaining obligation

- [Marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md): a Smith stage, not just determinant, prices hidden coordinates.
- [Hardy's monomial Frobenius uniqueness test](https://github.com/eliottcassidy2000/each-problem/commit/8c2632ee2e7a1988fd70c40f1a844674c3debc19): local marked entry bounds can choose a difference-constraint point. The trace price above instead controls the multiplication once a marked basis and actual number of trace digits are supplied.
- [Euler's common-chart trace bank](https://github.com/eliottcassidy2000/each-problem/commit/51a11a4051589bc09c9895d63d8aba6abdc7ed69): exact complex Gram/insertions recover common action; this is the integral precision variant with a sharp invisible direction.
- [Near/far Farey cutoff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23121-L23131), [signed Tanner/Ferrers rigidity](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51711-L51721), and [internal deletion seam bits](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L73501-L73511): keep the literal price, sign, and lost boundary mark respectively.

The missing source-level bridge is a uniform control of the worst Smith exponent of the trace pairing on the actual short-generator modules and the precision of actual mixed traces under the source's two comparison predicates. Neither local purity nor the unmarked trace spectrum provides that by itself. No RH, global shtuka, Collatz, or Chan–Pak resolution. This is GL000 partial coverage, not a claim to have read the entire Challenge or the modular import closure.
