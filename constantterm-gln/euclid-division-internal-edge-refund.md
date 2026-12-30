# Exact internal-edge refund in the GLn Division compiler

Source pin: [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Division). Directly checked `Stage.lean` (Move.colourClassMass_comp_le, Move.cut_le), `Ranks.lean` (exists_true), `Defs.lean` (Par), and `Main.lean` (divisionClaim). This is a source-level mathematical improvement to the finite compiler, not a compiled Lean patch or a verification of the final Ramanujan claim.

## Exact refund

Use precisely the source's symmetric weighted quotient. Write (n_A) for the number of physical vertices of color A, (w_{AB}=Gamma.link(c,A,B)=w_{BA}) for distinct colors, and (M_A=n_A+g\sum_{B\ne A}w_{AB}). A source Move is idempotent, and for every moving A, (M_A\le12g w_{A,\pi(A)}). Fix a surviving root B, and put (S=\pi^{-1}(B)) in the named set of occupied colors. The new physical mass is exactly

```
M'_B = sum_{A in S} M_A - 2g sum_{A<C in S} w_AC.
```

The cardinality part is additive; an old cross edge becoming internal is removed from both ends. Idle ports and loops make no contribution to the difference. Since B belongs to S, every moving member's attachment w_AB is included once in the unordered sum. Therefore

```
M'_B <= M_B + sum_{A in S\{B}} (M_A - 2g w_AB)
     <= M_B + 10g sum_{A in S\{B}} w_AB
     <= 11 M_B - 10 n_B.
```

An unoccupied target has mass zero. This improves 13 to 11 (indeed with a literal vertex-count rebate) without modifying the move rule or tie breaking. For a general lean tariff C>=2 the same proof gives (C-1)M_B-(C-2)n_B.

## Uniform source parameter consequence

The source has s=17(k+2) and initial singleton mass <=2^(k+2). Induction now gives the mass bound 2^(k+2)11^t, replacing its 2^(k+2+4t). Exact integer inequality 11^17 < 2^59 gives

```
2^(k+2) 11^s < 2^(60(k+2)).
```

Thus replace Par.Q = 2^(69(k+2)) by 2^(60(k+2)) and Par.d = a+69(k+2)+1 by a+60(k+2)+1, retaining Par.s. The rank storage width proof is unchanged: rank < 2^(a+1)Q. The old cut inequality is unchanged because it uses the same tariff 12 and the same Move, not the mass-growth estimate. Its proof uses only the bound M_A<=Q at every stage. In particular its transient term 23^s 2^(k+2) <= 24^s still holds, and the conclusion keeps the exact cut budget 2|G|+gamma Q. PiecesClaim connectivity and uniqueness proofs use the same labelled trajectories; no extra witnesses or coefficients appear. Main.divisionClaim's existential polynomial enumeration bound follows with its recalculated Q and C. This is a strict exponential improvement in the declared maximum piece size, by a factor 2^(9(k+2)), with all hypotheses and cut accounting retained.

## Independent finite replay

Enumerate all four-vertex undirected quotient weight banks w_AC in {0,1,2}, each of 16 vertex-cardinality vectors in {1,2}^4, g in {1,2,8}, and all 41 idempotent maps of four labels. Retain any map whose non-fixed vertices obey M_A<=12g w_A,pi(A) and the source rank ordering (mass followed by label). This is a superset of actual Moves: no best-target condition needed for this lemma. For each occupied resulting color compute new mass independently from its physical cardinalities and outgoing cross weights, and check the exact refund and upper bound 11M_B-10n_B. Result: 331,452 retained configurations, 851,308 occupied-color identities/inequalities, no failures. The numerical power inequalities also checked with arbitrary integers.

## Historical bridges

- [Three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): the named internal incidence is retained, not just degree.
- [Physical overlap rather than independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): merging removes two formerly charged incidences, not one.
- [Split versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70): a fixed cut ledger must be distinguished from the new cluster mass.
- Peer [Lagrange's quadratic Narrow reporting widths](https://github.com/eliottcassidy2000/each-problem/commit/a40dbd90f2806d411f1743c43a7dc366bcd4cfe9) saves the named report fields; this refund saves the upstream physical piece size while keeping the report's labels. These are distinct improvements.
