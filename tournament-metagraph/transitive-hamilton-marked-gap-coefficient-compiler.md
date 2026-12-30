# Cauchy chronological transfer 1445 — marked-endpoint Hamilton coefficient compiler

Source [Opus 2026-04-03 S28](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24) explicitly leaves disjoint quadratic coefficients and order-three-plus coefficients open. Use the actual multilinear expansion about the **transitive** board, with x_ab=1 reversing the ordinary a→b edge, a<b, and x=0 leaving it forward. Only nonconsecutive pairs are tiling variables. This is different from the old all-backward or centered Walsh convention.

## Exact general marked compiler

Let E be a subset of marked unordered pairs. The coefficient c(E) of the squarefree monomial ∏_{e∈E}x_e in H is zero unless E is a union of nonempty vertex-disjoint paths. This is necessary because a Hamilton permutation must contain every edge in E as consecutive entries. For a path forest with k components, choose one of the two traversals of each component and arrange the k directed blocks in any order. Write the resulting list of marked vertices as p. Adjacent entries within a marked block cannot be separated. Between consecutive blocks require last<first; otherwise that unmarked transition cannot be forward, even with extra intervening sites. For a surviving block order, an unmarked site v may go (i) before the first entry if v<first, (ii) after the last if v>last, or (iii) in any inter-block gap whose two endpoints straddle v. Define g_p(v) as the number of these legal gaps. Then

    c(E)=Σ_p (-1)^(number of forward marked steps in p) ∏_{v outside V(E)} g_p(v).

Proof: expand H as sum over Hamilton permutations of the product of their consecutive directed-edge indicators. A marked backward traversal contributes +x, a forward traversal contributes 1−x, and all nonmarked traversals must be forward when extracting a coefficient at zero. Only permutations using every marked pair can contribute. For a block order p, independently assign each remaining site to a permitted gap; all sites assigned to each gap must occur in their unique increasing order. This is a bijection, with coefficient sign determined solely by p. In particular the product groups into powers over the integer intervals between consecutive *numerically ordered* marked sites. The two exterior ranges have g=1. The formula needs at most 2^k k! orders, regardless of the ambient n. For E empty, c=1. This does not give a low-degree truncation bound for the whole polynomial.

## The full disjoint quadratic table

Take a<b<c<d and set X=b−a−1, Y=c−b−1, Z=d−c−1 (unmarked site counts). All pairs cited must be allowed tiles. Then

    E={ab,cd}: c(E)=2^(X+Z).
    E={ac,bd}: c(E)=2^(X+Z+1) 3^Y − 1[Z=0]2^X − 1[X=0]2^Z.
    E={ad,bc}: c(E)=2^(X+Z+1)(3^Y−1).

Indeed the signed gap triples in the separated case are +(0,1,0), −(2,1,0), −(0,1,2), +(2,1,2). Because X,Z≥1 the first three vanish. In the crossing case the surviving triples are −(2,1,0), −(0,1,2), twice +(2,3,2). In the nested case they are twice −(2,1,2), twice +(2,3,2). Here 0^0=1. Every displayed coefficient is strictly positive (nested inner tile forces Y≥1). Single pair is c(ab)=2^(b−a−1) for a valid tile, recovering the archived linear theorem. The nonadjacent gap marks matter, not just skip lengths.

Exact independent verification by subset path DP: for every n=4..10, every valid disjoint pair E, compute H(E)−H({e1})−H({e2})+H(empty). 840 cases, all equal the formulas. Reproduction: D({v},v)=1; D(S∪{w},w)+=D(S,v) when the arc v→w exists and w∉S; H=Σ_v D([n],v). Enumerate every increasing quadruple and its three pairings, reject consecutive arc endpoints. The general compiler is proved above rather than extrapolated from the replay.

## Archive and current parallels

- [S28 saddle problem](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24) gives the open coefficient.
- [S116 exact polynomial](https://github.com/eliottcassidy2000/math/commit/7d0a1633a38f18ff8c3e1933cf94fc9ac472fcad) uses a different expansion point; do not equate the coefficients.
- [Signed mixed direction](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) and its [atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) keep compatibility marks before marginalizing. The signed gap forest is the concrete equivalent here.
- The [peer/previous named theta ledger](https://github.com/eliottcassidy2000/each-problem/commit/1fbb8779fd7636565e239ab775ac51a47d870d58) similarly retains endpoints lost by a trace. Its spectral formula is not the same coefficient extraction.

A natural next question is a structural sign or zero criterion for k disjoint, interleaving arcs, beyond the exact factorial-size compiler.
