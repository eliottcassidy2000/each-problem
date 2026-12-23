# S163 revisited: exact endpoint transport and a finite entropy budget

**Status:** proved for the moving-guard attachment, not an eventual or complete Chan–Pak spectrum theorem. Rotation position 112 (zero-based), source [S163](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S163.md), pinned source snapshot 7aa86d85a019c1b5744e217af7c38e608234b470.

## Source and target

The [moving guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/MOVING_GUARD.md) repeats the scalar multiplication 3 and preserves strong connectivity. The [first-step formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/FIRST_STEP.md) gives H'=3H+2G. The open problem is source-closed physical construction of the three ternary branches, not scalar arithmetic.

## Exact endpoint transfer

Write M_{sv} for the number of Hamilton paths in X beginning at s and ending at v, C_v=Σ_s M_{sv}, and G_v for the number of Hamilton paths of X−q starting at r and ending at v, where r is the unique in-neighbor of q. Extend G_q=0. Attach q→a→b→q with a,b beating all remaining old vertices. The nonzero-eligible blocks of the new endpoint matrix are precisely:

* M'_{a,v}=C_v for every old v.
* M'_{b,v}=C_v+G_v for old v≠q; M'_{b,a}=C_q.
* M'_{s,v}=M_{s,v}+[s=q]G_v for old s,v with v≠q.
* M'_{s,b}=M_{s,q} for every old s.
* Every other entry is zero.

Proof: partition Hamilton paths by first vertex a, b, or old s. In the first class a,b are the initial block; delete it. In the second, b is first and a immediately follows q; delete those two, with end a exactly when the old path ends q. In the third q,a,b is consecutive, with end b exactly when the old path ends q. The sole possible invalid new adjacency after deletion is q→r; then q must be first old vertex because its only in-neighbor is r, now its successor. Exactly the G_v deficient tails repair it in each of the last two cases. The inverses insert the indicated ordered blocks, so no multiplicities are lost. This gives the full named endpoint matrix, not just a marginal. Exhaustively compared against direct path enumeration for all 1,390 labeled tournament/guard pairs of orders 2–5.

## Ternary endpoint comb and its entropy

After the initial attachment, the new guard a satisfies the no-start hypothesis. For any zero-defect rung, old endpoints other than q retain their normalized mass C_v/H, and q's mass p=C_q/H is split into three masses p/3 at q,a,b. Exactly a continues as the guard. After k zero-defect steps there are two frozen endpoint copies of p/3^j for each j=1,…,k, and the active guard p/3^k; all other original endpoint probabilities are unchanged. Thus the endpoint Shannon entropy in natural units increases by

    ΔS_k = (3p/2)(1−3^(−k)) log 3.

Proof: each ternary split of total current mass p/3^j increases entropy by (p/3^j)log 3, so sum the geometric series. This is exact even if p=0 (with 0 log 0=0). Although H grows exponentially, the named endpoint entropy increment is uniformly bounded; the endpoint mass of every non-guard original vertex survives forever. The construction cannot mix the endpoint distribution to uniform on its growing vertex set. In particular, the strongest scalar multiplication can coexist with large permanent endpoint bias. A physical return that changes the guard shore, not just a scalar offset, is needed to eliminate that bias.

## Three cross-theme source mechanisms

1. [Odd Collatz inverse exponent strands and the Pell family](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strands/NOTE.md): a residue selects a legal inverse digit class; the tournament comb instead preserves a named continuing guard and pays an exact geometric branching weight. A scalar digit identity is not an orbit or a guard transition.
2. [Squarefree path addresses and p²qr divisor balance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/triple_codec/NOTE.md): the complement quotient F₂³/<111> has three nonzero directions; the endpoint comb splits into three *named* children. The distinction is that only one is recursively active, so treating the three as interchangeable would incorrectly predict logarithmically increasing endpoint entropy.
3. [S163 meta-ledger's one-hole module obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/survey/META_LEDGER.md): a modular obstruction can survive every uniform context. Here the endpoint probability at non-guard old vertices is an exact invariant under all repeated uniform guarded attachments. A nonuniform multiport gadget is the next falsifiable escape.

Peer connection: the [priced terminal-distance tree](https://github.com/eliottcassidy2000/each-problem/commit/2cfd5ab153feabbb18b95fdd464bb8d004df113f) distinguishes locally dominant leaf prices from balanced ones. Our comb provides an explicitly weighted nonuniform leaf law; if applied to a cut budget, the individual p/3^j weights must be retained, not averaged as if all leaves were exchangeable. This is a structural analogy, not a claim about the same optimization target.

Supporting lookups: [Chan–Pak docket](https://github.com/eliottcassidy2000/each-problem/tree/main/chan-pak), [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [translations](https://github.com/eliottcassidy2000/translations), [numerology/3](https://github.com/eliottcassidy2000/numerology/tree/main/3). No independent numerical inference is used.

**Next test.** Find a two-guard attachment whose endpoint matrix moves mass between original endpoint shores and supplies the full signed observer increments for +2/+4. This note proves no global exclusion of such a gadget.
