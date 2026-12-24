# Weil transfer 233: orbit-weighted Burnside correction for two equal regular cells

Archive index4878 Oct24 S50 [metagraph count prediction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/SYNTHESIS.md), [stable-cell theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session50_metagraph_count_prediction_20261024/cell-holonomy/THEOREM.md). The archive asks for error coefficients beyond order nine without arbitrary child canonicalization. We independently recovered order ten's known archived value E10=5508 and use a weighted Burnside formula to count the entire 7+7 stable-cell error sector at order fourteen. No claim of the full E14 or A000568(14).

## General exact two-cell formula

Take odd t≥3 and any two ordinary regular t-tournament representatives R,T, automorphism groups A,B. Join them using a labelled t×t binary matrix M with all row/column sums r, 1≤r≤(t−1)/2; row-to-column arc when M_ij=1. Every such tournament is strong because both internal regular tournaments are strong and cross arcs run both ways. The degree partition is exactly the two stable cells: their outdegrees (t−1)/2+r and (t−1)/2+t−r are distinct, and each is equitable. Degree ordering distinguishes the lower and higher cell. Thus ordinary child classes with these named base types are precisely (A×B)-orbits of M (no cell exchange); all automorphisms are the stabilizer of M acting internally.

Let F_r(α,β) count crossing matrices fixed by a simultaneous α,β. Let f(α) be the number of fixed vertices. Then the number of child classes and sum of their refinement errors are respectively
```
N_r(R,T) = (1/|A||B|) Σ_(α,β) F_r(α,β),
E_r(R,T) = (t/|A||B|) Σ_(α,β) F_r(α,β)(f(α)+f(β)−2).
```
Indeed e(child)=t·(number of vertex orbits)−2t. Across child classes, the sum of vertex-orbit counts is precisely the number of orbit classes of pairs (M,marked vertex), since the stabilizer acts on marks. Burnside on this pointed set yields the sum with f(α)+f(β); subtract twice the unpointed count. Individual summands can be negative; the resulting error is nonnegative. The base groups need not be transitive (regular-seven's exceptional C3 group matters here). This is the marked unpointing error extracted directly from group fixed-point characters.

## Exact block coefficient for F_r

If α has labelled cycles of lengths d_i and β has cycles e_j, each cross rectangle admits g_ij=gcd(d_i,e_j) orbits. Selecting x of these orbits adds x e_j/g_ij to every row of cycle i and x d_i/g_ij to every column of cycle j. Hence F_r is the coefficient of ∏X_i^r ∏Y_j^r in
```
∏_(i,j) (1+X_i^(e_j/g_ij) Y_j^(d_i/g_ij))^(g_ij).
```
This orbit-factor calculation is an inherited S40 mechanism; the pointed weight in E_r is the new use. One can evaluate with a row-cycle transfer of remaining labelled column capacities, no child orbit search. For r=1, the fixed matrices are permutation matrices intertwining α,β: F=0 for distinct cycle types and F=z_λ (permutation centralizer size) otherwise.

## Independent order-ten control and known archive result

Regular C5 has cyclic Aut=C5. For r=1 there are 120 labelled permutations, of which 20 fixed by a nontrivial simultaneous rotation; four rigid matrix classes, each e=40. For r=2 there are 2040 labelled matrices (row subsets enumeration), of which 40 admit nontrivial concurrent rotations; 80 rigid classes, e=40 each. Thus 5+5 gives 3360 error. The strong 7+1+1+1 sector uses the one bad regular7 of error14 and four possible distinguished vertices in the unique rigid strong4 quotient, contribution56. For 3+3+3+1 use three nonuniform crossings with unbalanced sign product: 12³/2 choices, six mixed singleton orientations, each strong with its four exact stable cells; the quotient of 162 (three triangle rotations and cell permutations) gives32 classes, error18 each, contribution576. All other strong odd partitions either are impossible (coprime two cells), or have no error (isolated transitive regular cells or balanced signed triangle forests). Thus E_s10=3992; SCC transfer gives E10=3992+2·716+6·14=5508. This independently matches the already-archived [S51 order-ten audit](https://github.com/eliottcassidy2000/math/blob/ce1e9c0dd7478ab275d7afb8f291e7ea63146217/05-knowledge/results/session51_structural_errors_relational_packets_20261024/audit-order-ten/AUDIT.md), found only after this calculation. It is a control, not a new value or priority claim.

## New order-fourteen 7+7 sector

S50's exhaustive regular-seven census has three ordinary classes, automorphism orders 21,7,3 (vertex orbit profiles transitive, transitive, and 3+3+1). Their cycle-type multiplicities in order [1^7,7,1·3²] are respectively [1,6,14], [1,6,0], [1,0,2]. Justification: centralizer of a 7-cycle is cyclic of order7, hence the group21 is nonabelian with 14 order-three elements. A single 3-cycle on a regular 7-board is impossible: its four fixed vertices would have uniform relations to the triangle, so each fixed vertex would have to be an internal source or sink among the four; there can be at most two. Thus order3 has cycle type 1·3².

The complete F_r tables on these three cycle types are diagonal (computed by the exact coefficient transfer); diagonal entries:
| r | F(identity,identity) | F(7,7) | F(1·3²,1·3²) |
|---:|---:|---:|---:|
|1|5,040|7|18|
|2|3,110,940|21|0|
|3|68,938,800|35|444|

The f vector is [7,0,1]. Substitution in the two marked Burnside sums over all nine ordered base-type pairs yields
| low-shore degree r | ordinary strong classes in this sector | refinement-error sum |
|---:|---:|---:|
|1|1,424|116,032|
|2|853,596|71,699,376|
|3|18,916,016|1,588,874,560|
|total|19,771,036|1,660,689,968|

Every count is integer. These are for exactly two stable 7-cells, hence distinct from other stable partitions. In particular they form a lower contribution to E_s14 without forming a single order-fourteen representative. The 1·3² fixed-point term has weight f+f−2=0, whereas the rotation term has weight −2 and identity term has weight12. This is why merely retaining |Aut| or row sums is not a valid correction. The formula works for every odd t once the regular base groups are authenticated. No assumption that any larger regular cell is transitive.

Replay: enumerated all 10^5 labelled 5×5 degree-two row patterns via column pruning (2040 legal); 6,912 unbalanced 3-triangle/singleton charts, 5,184 strong and stable, exactly32 orbits. Row-cycle integer coefficient transfer for all 27 (r,type-pair) entries at t7; each of the 27 ordered base pair counts and weighted sums is integer. The complete E14 requires all other stable partitions and is not attempted here.

Cross connections: S50's odd-word modular moments distinguish averaged count from orbit-labelled data; S40's signed matching orbit holonomy supplies the fixed-crossing factors; S39's translation phase vs actual rotational kernel distinguishes class identity from correction. Peer [winding phase trace](https://github.com/eliottcassidy2000/each-problem/commit/6d1fbdca45b98dbdaaac6212302279bda3882773) similarly needs a character on a literal mark; [Littlewood prime-power sample rank](https://github.com/eliottcassidy2000/each-problem/commit/17b02b28b57f0241a63ffd7bca9cb2ab2983c57c) likewise has exact local rank before projection. This is an explicit aggregate count, not an all-order A000568 recurrence, complete metagraph wiring or absolute shtuka.
