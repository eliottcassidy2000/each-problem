# Transfer 333 (S133): exact second Hamilton-count floor for every reduced core order

Source [S133 core floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session133_fractran_spectrum_refinement_20261101/core_reduction/THEORY.md), using Busch's strong minimum. A core has no singleton SCC; H multiplies over SCCs. Let g(N) be the source's minimum H on cores of order N, and g₂(N) the smallest *strictly larger* H attained by a core of that same order.

**Theorem.** At orders 0,3,4 there is no second value (1,2 are infeasible); g₂(5)=11. For N≥6:
[
 \frac{g_2(N)}{g(N)}=
 \begin{cases}
 27/25 & N\equiv2\pmod3,\\
 125/81 & N\equiv0\pmod3,\ N\ge12,\\
 125/81 & N\equiv1\pmod3,\ N\ge16,\\
 5/3 & \text{otherwise}.
 \end{cases}
]
In the 125/81 cases the exact second-layer cores are ordered joins of triangles and b=(N mod3)+3 strong four-blocks, with a=(N−4b)/3 triangles. There are binom(a+b,b) unlabeled second-layer types. In the 27/25 cases they are ordered joins of one strong five-block with H=9 and (N−5)/3 directed triangles. There are exactly 2(N−2)/3 unlabeled types; the five-blocks have two rigid isomorphism classes. The small exceptional layer values are also exact; no exhaustive equality-type claim for them is needed.

### Proof

For a strong component of size s≥6, Busch's exact floor f(s) is at least (5/3)g(s): the ratios at s=6,7,8 are 5/3,5/3,9/5; each subsequent three-step increment multiplies this ratio by 5/3. Replace every large component by an equal-order core minimizing g(s), leaving other SCCs intact. The resulting core has count at least g(N). Thus any core with a large component costs a factor ≥5/3 relative to the global floor. This argument uses only the cited minimum, not a classification of the strong extremizers.

Now assume all components have size3,4,5. The three- and four-blocks have unique strong types and H=3,5. Every five-block costs at least9. If at least two five-blocks occur, replace two by 3+3+4 of the same total size; this decreases H by factor at least81/45=9/5. If exactly one five-block occurs:
* For N≡0, the number b of four-blocks is1 mod3; replace 5+4 by three triangles, a factor at least45/27=5/3.
* For N≡1 it is2 mod3; replace 5+4+4 by 4 plus three triangles, again factor ≥5/3.
* For N≡2 it is0 mod3. The least comes from b=0 and a five-block of count9: replacing two four-blocks by 5+3 multiplies 25 by27/25. If b≥3, exchanging three fours for four triangles lowers the extra factor by125/81. If the five-block has H>9 its factor is strictly larger. This identifies every core attaining 27/25.

With no five-block or larger component, write b=r+3j, r=N mod3. Then H/g(N)=(125/81)^j. For r≤1 the second value in that family is available exactly when N≥4(r+3). It beats every alternative above; hence the displayed classification. For r=2 the one-five-block construction beats it. In the remaining r=0,1 cases the ratio5/3 is attained by one strong block of size6 or7 with minimum f and triangles for the remaining vertices. The source guarantees existence of the strong minimizers. This proves the theorem for every feasible order≥6.

An exact enumeration of the 1,024 labelled size-five tournaments gives strong counts with frequencies {"9":240,"11":120,"13":120,"15":64}. The 240 minimum H=9 boards split into two rigid classes represented by lexicographic upper-triangle adjacency masks 8 and10. This verifies g₂(5)=11 and the second-layer multiplicity at N≡2. The proof for larger orders is independent of that finite census except the number of five-block types. The sequence of g₂ at N=5…19 is 11,15,25,27,45,75,81,125,225,243,375,625,729,1125,1875. An independent two-best component-partition DP from the strong minimum plus the size-five exact values agrees for all 145 orders6…150; the inequalities above exclude untested strong values below the claimed layer.

## Bridge and limitation

The second-layer defect is not a continuous score displacement: it comes from one named SCC replacement, a 3:4 resource exchange (125/81), or the 4+4 ↔ 5+3 exchange (27/25). [The peer's orbit-module prime-count bound](https://github.com/eliottcassidy2000/each-problem/commit/dd14e2500d55bd1b8a1055b740c18e0c5a62af82) uses the same distinction between actual SCC inflation and a scalar lower floor. [TRAP determinant factors](https://github.com/eliottcassidy2000/math/blob/6e3ac8f6630914846d468973a347fc09cbb6993c/01-canon/theorems/THM-1320-trap-stratum-druzkowski-det-factorization.md), [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4), and [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) give useful analogues for separating a product, the first discrete gap, and the actual realizing stratum. This is not a spectrum completeness theorem or a result on every strong-core order separately.
