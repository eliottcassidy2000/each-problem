# S6014 — Finite strong-block reduction for the growing ready-unit tile

Historical [growing deletion lanes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/growing_deletion_lanes_20261117/README.md), final singleton test. The six-phase nonready construction gives 19535/19537, but calls for a stronger growing ready repair. This note gives a complete finite test at any specified tile count and excludes all tile counts up through 43 at *arbitrary total tile order*.

For a tournament C with marked vertex u, write H(C)=h, R(C) the optional ordered two-path-cover count, T_e,T_o the weighted end menu at u (weight H(complement)), S_e,S_o the dual start menu. Write T=T_e+T_o and S=S_e+S_o. The historical tile test asks for two tiles B with common H and W=R(B)+2S_e(B), with S_e=S_o, T=2H, and signed end T_o-T_e=0 or 2. The first is the ready branch; the other is its -2 companion. The equality of start parities is important: it is precisely the normalized physical output condition.

**Theorem.** Put o(x)=odd part of x. For each prescribed odd tile count h, compute the finite banks below from strong components, including a singleton C with H=1,R=2:
- Ready: take every marked strong C with H(C)=c dividing h, T(C,u)=c. For every factorization of h/c into strong counts of a suffix, with every choice of strong block profile R_i, retain key (h, o(2R(C)+S(C,u))·product o(R_i)).
- Companion: take every marked strong C with H(C)=h, T(C,u)=2h and T_o-T_e=2. Retain key (h,o(R(C)+S(C,u))).
The desired two tiles exist at height h, with no bound on their number of vertices, if and only if the banks intersect. The suffix can always be made nonempty by transitive singleton padding. In particular there is no match for h≤43. The only companion keys there are (13,59) and (25,169), both absent from the ready bank.

## Proof

Decompose B=P⊕C⊕D in SCC order, where C contains u, P is its preceding components and D its following components. Put H(empty)=R(empty)=1. Ordinal joins multiply H and R: both paths of an ordered optional cover split into the two respective ordinal blocks, and concatenate independently. The named menus factor
T(B,u)=R(P)T(C,u)H(D),
S(B,u)=H(P)S(C,u)R(D).
Reason: a partial path ending in C cannot meet D; in earlier components the two path slots are optional and unrestricted. The dual gives the second formula. Also T(C,u)≥H(C) by cutting every full path at u. For nonempty P, R(P)≥2H(P), with equality iff P is a singleton (two empty-slot choices account for 2H, and if |P|≥2 there is a split with both slots nonempty).

The signed-end menu equals the unweighted count of full Hamiltonian paths starting at u, by the archived signed menu identity; analogously signed-start equals the end count. A vertex in a strong component can start/end a full path inside that component by cutting a Hamiltonian cycle; a singleton does too. Thus T_o-T_e=0 exactly when P is nonempty, and S_o-S_e=0 exactly when D is nonempty.

Ready: T(B)=2H(B) forces R(P)/H(P)=2 and T(C)=H(C). Hence P is exactly one singleton. By the two factorizations W=(2R(C)+S(C,u))R(D). Arbitrary transitive suffix padding multiplies W by powers of 2 without changing h. The odd part is precisely the ready key.

Companion: positive signed end forces P empty. The signed end count is the start-at-u count in C times H(D); the former is a positive integer, H(D) odd, and their product is 2. Hence H(D)=1 (a transitive suffix); T(C)=2H(C) and signed end=2. Now W=(R(C)+S(C,u))R(D) with R(D)=2^|D|. Every stated key is realizable by choosing the indicated blocks, padding D to make it nonempty, and aligning the two powers of 2. Therefore bank intersection is both necessary and sufficient. QED.

## Computable all-height cutoff and finite result

[Busch's exact strong minima](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) give h≥5^((n-1)/3), with sharp residue-class floors, in particular order 8 minimum 45 and order 9 minimum 75. So h≤43 needs only singleton and strong orders 3..7. To enumerate every strong class with named vertices, fix a directed Hamiltonian cycle on labels 0,...,n-1 (every strong tournament admits one), orient every remaining chord freely, and retain every possible marked vertex. There are exactly 1+1+4+32+512+16384=16,934 charts including singleton. Isomorphic repeats do not affect the key sets.

Independent exact subset DP: for every subset X sum counts dp[X,last] initialized by singleton endpoints, and extend along each outgoing available arc. H(X)=sum_last dp[X,last]; R=Σ_X H(X)H(complement), T_e/o(u)=Σ_{X with u in X, parity} dp[X,u]H(complement). Compute starts with all arcs reversed. Store odd R values by h. Dynamic programming on h builds every suffix odd product, base 1={1}, extending by each factor c>1 of h and each recorded odd R; singleton padding changes no odd part. For every marked strong C satisfying T=H, multiply the ready key by every suffix odd product. For companion retain the two end-test equalities. This gives 80 distinct ready keys and two distinct companion keys, with no common key. Example companion fixtures (before appending a transitive suffix):

- H=13, rows (10,4,9,18,7), marked 1; end=(12,14), start=(5,9), R=104, W=118.
- H=25, rows (14,20,8,18,37,15), marked 1; end=(24,26), start=(15,19), R=304, W=338.

The start parities become equal after a nonempty transitive suffix, as required. The ready-bank comparison already includes arbitrary products of strong suffix counts, not just a symmetric or transitive suffix.

## Archive and peer connections

- The g=5 versus g=9 same-count 91 re-encoding in the source gives a companion only after changing the deletion core.
- The four-vertex H5 tile shares R=32 with transitive order five, but opaque growth multiplies the defect by H; this proof shows exactly which ordinal components can inhabit a *nonopaque* ready tile.
- The 19537=7·2791 missing-phase example remains a valid nonready witness; this stronger singleton test cannot be solved by simply making a small-count tile taller.
- [Kaczynski S175 growing clone library](https://github.com/eliottcassidy2000/each-problem/commit/69aa8d870dbf5126fa223622ffaf541c356c234c) likewise bounds strong core size while allowing arbitrarily many transitive clone presentations. [Shannon S142 matching port](https://github.com/eliottcassidy2000/each-problem/commit/4142f51d87dd588c0c6342ab72af57fb0f2d51fb) distinguishes actual named interface counts. Here the exact boundary is a scalar-height finite core catalogue plus an unbounded but removable dyadic exponent.

The physical growing ready-unit question outside this finite tile-count band and Chan–Pak remain open.
