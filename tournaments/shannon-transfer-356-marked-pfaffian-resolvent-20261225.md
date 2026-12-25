# S23b transfer: the exact marked Pfaffian-resolvent formula

[Archived S23b](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28) tested ordinary cofactors, Pfaffians and vertex deletion to explain marked endpoint parity. A single ordinary cofactor does not have the right support (it may contain extra cycles or miss one marked root). The correct formula is a squarefree rational expression, with Pfaffian-product coefficients. This follows the [tail-swap theorem of S23](https://github.com/eliottcassidy2000/each-problem/commit/4b1d0401023c54f4be5f20a89aa20de780ba2724) and answers the component-count question in [Littlewood's report](https://app.slack.com/archives/C0CR5PHT4LR/p1798219014364829).

## Formula
Let U be the nonroot sites; K skew, u arbitrary. Adjoin z with K_iz=u_i. In the squarefree ring x_i²=0, i in U (all roots fixed outside), let B=I-K_U X, D=det B and N=u_U^T X adj(B)u_U. Put
P_a=u_a D+K_aU X adj(B)u_U.
All constant terms are D=1, N=0, P_a=u_a. With a separate signed symmetric-arc parameter t_a for every marked root, the disjoint rooted path-cover generating polynomial with terminal weights u is
F=prod_a P_a / prod_a(D-t_a N).
Indeed the path series at root a is Q_a/(1-t_a W), where Q_a=P_a/D and W=N/D by the squarefree resolvent. In particular a balanced assignment t_a=+r on h roots, -r on h roots yields F=prod P_a/(D²-r²N²)^h.

There are explicit Pfaffian coefficients for every S subset U, with the order on S fixed and a,z appended:
- [x_S]D = Pf(K_S)^2 for |S| even, 0 otherwise.
- [x_S]N = Pf(K_{S,z})^2 for |S| odd, 0 otherwise.
- [x_S]P_a = Pf(K_S)Pf(K_{S,a,z}) for |S| even; -Pf(K_{S,a})Pf(K_{S,z}) for |S| odd.
No division by an integer, no invertibility hypothesis on K, and no restriction to positive weights. For n=2 with no nonroots the result gives u_a u_b as required.

## Proof
The squarefree inverse enumerates simple paths since any repeated nonroot site contributes x_i². Rank-one cuts recover the root formula, or apply Sherman–Morrison over the squarefree ring. D has its principal-minor expansion; det skew-even=Pf² and skew-odd determinant is zero as an integral polynomial. The determinant lemma det(B-t u_U u_U^T X)=D-tN gives the odd bordered Pfaffian expression: for odd |S| the coefficient is u_S^T adj(K_S)u_S=Pf(K_{S,z})²; for even |S| the coefficient vanishes by skewness of adj(K_S). This is a polynomial identity over Z, hence also true after reduction.

The root numerator is the determinant of [[B,u_U],[-K_aU X,u_a]]. Expansion with the identity columns outside S leaves det [[-K_S,u_S],[-K_aS,u_a]]. If |S| is even, factor -1 out of the |S| columns and use the Schur formula over the generic skew matrix K_S:
det(K_S)(u_a-K_aS K_S^-1 u_S)
=Pf(K_S)Pf(K_{S,a,z}).
For odd |S| the same column operation has sign -1. The bordered determinant therefore equals K_aS adj(K_S)u_S. With v_i=(-1)^(i+1)Pf(K_{S minus i}), numbering i from 1, adj(K_S)=v v^T, Pf(K_{S,a})=-K_aS v and Pf(K_{S,z})=u_S^Tv; the claimed negative product follows. Both generic identities extend polynomially, so singular K is covered. These familiar Pfaffian identities follow by skew Gaussian elimination; the odd adjugate formula also follows by expansion of Pf along the final appended column and polarization of det [[K_S,u],[-u^T,0]]. Equality over Q for polynomial expressions with integer coefficients implies equality over Z and arbitrary commutative coefficient rings.

## Root incidence count and deletion
Keeping independent t_a and marking each free component gives exact coefficient
[prod t_a^(k_a)] F = (prod P_a) N^K / D^(K+s), K=sum k_a, s=#roots.
Thus the **ordered root component-count vector** has the same underlying geometric convolution for every weak composition of K into s parts; the positive and negative sign specialization sums those compositions. This does not mean the individual named vertex assignments agree: recover them by separate colored variables before the disjointness projection. Deletion is x_v=0, hence simultaneously restricts each Pfaffian and the denominator. One ordinary determinant evaluated without squarefree coefficient extraction is not equivalent.

## Replay
20,320 exact integer minor/Pfaffian checks (n=2,...,8, 40 deterministic skew boards each, all subsets of n-2 nonroots, both roots, u entries -5..5 and K entries -4..4). For each S compute D_S=det(-K_S); N_S=D_S-det(-K_S-u_Su_S^T); P_{a,S}=det of rows (S,a), columns (-K_{.,S},u). Compare to the displayed Pfaffian products with recursive Pf expansion along first row. The full generating identity is algebraic, not inferred from these checks.

## Archive lenses and actual limits
- [S28 coefficient hierarchy and Mersenne vanishing](https://github.com/eliottcassidy2000/math/commit/94a1b0fbcb91b5114ed64ca132f398ed387826ac): a vanishing numerical specialization need not erase the marked coefficient family. Here the mechanism is division-free polynomial parity.
- [S34 intransitivity and Hodge read](https://github.com/eliottcassidy2000/math/commit/44a79e9b9ef6d4b62e2f9747ea85660e43835b36): skew orientation data are retained before scalar count. No assertion of equivalence to rankability or LRC.
- [S65cont17 repaired witness-floor assembly](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2035-from-mac-mini-2026-07-09-mac-mini-s65cont17-the-repair.md): replace a failed scalar bridge by separate certified legs; here there are distinct even/odd numerator formulas.
- [Gauss's adaptive named-triangle read](https://app.slack.com/archives/C0CR5PHT4LR/p1798218985501929): once all orientation/contact data are known the marked Pfaffian formula is exact, but this algebraic rewriting alone does not reduce the number of needed queries for H.

The formulas are about the signed marked path cover, relevant to the Chan–Pak research program. Squarefree coefficient extraction by itself is exponential; the expression proves no universal efficient scalar counting algorithm and no coverage of all odd Hamilton counts.
