# S274 / transfer 644 — global strong order-77 floor and equality

Chronological index 5291, Session240, frozen math 7aa86d85a019c1b5744e217af7c38e608234b470. Source [THM-5102](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5102-minimum-order-seventy-seven-symmetry-and-exact-mixed-path-cost.md) proves sharp cost 3,049,061,631 at minimum order 19, expressly leaving the all-order77 floor OPEN. This note closes that remaining stated question, including equality throughout all orders. Uses the established odd-cycle-packing formula (OCF), the archived cyclic minima from THM-5094/5100, and the standard strong-tournament lower bound cited in THM-5099/4744 (Busch). No priority claim beyond this archive extension.

## Theorem

If a finite strongly connected tournament T admits an automorphism g of order 77, then

    H(T) >= 3,049,061,631 = 77 * 39,598,203.

Equality holds iff T has 19 vertices, the g-profile is (7)(11)(1), and T is C3[A,B,1] with A a minimum-175 seven-circulant and B a minimum-92411 eleven-circulant. For a specified permutation of type (7)(11)(1), these give the 120 minimizing labelled boards counted in THM-5102. This is an all-order statement for actual order-77 elements, NOT merely that 77 divides the automorphism-group order or the Hamilton count.

## Proof

A cycle of g has length 1,7,11,77. For any partition into orbit blocks, OCF (H=sum over disjoint directed odd-cycle packings of 2^number of cycles) gives H(T)>=product H(block): keep the packing inside every block. The cyclic 7- and 11-orbit minima are 175 and 92411 by the inherited, independently audited exhaustive circulant calculations (replayed below).

**A 77-orbit.** Its induced tournament is vertex-transitive, hence strong: a transitive action on vertices preserves the unique linearly ordered SCC decomposition and consequently cannot have multiple components. The standard Busch strong lower bound H(R)>=5^((|R|-1)/3), as cited and used in the archived [THM-5099](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5099-value-refined-scc-recurrence-and-sharp-seven-symmetry-gap.md), gives H(R)>5^25>3,049,061,631. Monotonicity by OCF gives the strict result.

**No 77-orbits.** Faithfulness of g's order requires at least one 7-orbit and at least one 11-orbit. With at least three 7-orbits or two 11-orbits, the orbit product is already at least 175^3·92411=495,265,203,125 or 175·92411²=1,494,463,761,175 respectively.

The only remaining multi-orbit case is two 7-orbits A_1,A_2, one 11-orbit B, and arbitrary fixed vertices. B is a module: all crossing pairs between B and any other orbit are one g-orbit because the sizes are coprime, and fixed vertices are uniform. Contract B; the quotient is strong (a directed path projects to a directed walk). Its contracted vertex belongs to a directed triangle: if a strong tournament vertex v is in no triangle, edges between its in-shore and out-shore all point into the out-shore, preventing a path back to v. The two other triangle vertices belong to distinct orbit blocks, since B has one uniform orientation towards each orbit. Lift the triangle to each of the eleven vertices of B. For each such lifted triangle, OCF supplies additional disjoint configurations: include this single mixed directed triangle and independently pack all surviving vertices inside every original orbit block. Different lifted triangles and the purely internal configurations are distinct. Every deleted 7-orbit has H>=41 on the remaining six vertices, and every deleted 11-orbit has H>=14937 on the remaining ten (see independent census below); undeleted 7-orbits have H>=175>=41. Thus

    H(T) >= 175²·92411 + 2·11·14937·41²
         = 3,382,487,009 > 3,049,061,631.

This argument does not assume the two 7-orbits are modules or have uniform mutual incidences.

**Exactly one orbit A of size7 and B of size11.** Both are modules by coprimality with all other orbit lengths. The quotient is strong, so its arc between A and B belongs to a simple directed cycle of length k>=3 (take a shortest reverse path from its head to its tail). All other vertices of that cycle are fixed singleton blocks. Rename A,B for the cycle direction, and write a=H(A), b=H(B), x=F2(A), y=F2(B), where F2 counts ordered pairs of disjoint NONEMPTY directed paths covering the block.

On the induced union of the cycle blocks, take the k cyclic rotations as Hamilton path words, each using one spanning path in A and B. In addition, traverse the cycle starting and ending at A, or starting and ending at B, or starting at A and finishing at B after its second occurrence when the cycle contains A->B. The last three words repeat A, B, or both, respectively; use ordered two-path covers at the repeated marks. If the original arc is B->A interchange the names. These are disjoint word types with disjoint literal vertices because the two paths covering each repeated block are disjoint. Additional quotient chords do not invalidate the words. Hence

    H(T) >= k ab + xb + ay + xy
         >= 3ab + xb + ay + xy
         >= 3·175·92411 + 1638·92411 + 175·1571526 + 1638·1571526
         = 3,049,061,631.

No assumption that the marked arc belongs to a directed triangle is needed; a longer cycle actually strengthens the inequality. All coefficients are positive, so equality requires k=3 and both minima for a,x and b,y. If any vertex of T is omitted by the induced cycle-block board, its directed triangle exists by strongness, and OCF gives at least one strictly additional weighted packing. Thus equality forces exactly A,B and one singleton, order19. At those minima the inherited exact triangle-inflation kernel is equality, and the earlier multiplicities 6*10*2=120 finish the classification. QED.

## Independent exact local census

For every antipodal orientation of Z/p for p=7,11 (respectively 8 and 32 labelled circulants), compute H(S) for all subsets by the recurrence E(S,i)=sum_{j->i,j in S-i} E(S-i,j) with E({i},i)=1. Let H(empty)=1 and H(S)=sum_i E(S,i). F2=sum over nonempty proper subsets S of H(S)H(V-S). Transitivity of rotations means deletion of vertex0 suffices. The exact (H,F2,H(delete0),multiplicity) rows:

    p=7:
    175, 1638, 41, 6
    189, 1638, 45, 2
    p=11:
    92411, 1571526, 15345, 10
    93027, 1574958, 14937, 10
    93467, 1577598, 15381, 10
    95095, 1586310, 15745, 2

The H and F2 columns reproduce THM-5100/5102. Deletion column supplies the strict two-7-orbit bound. The direct 19-site DP witness is already independently audited in THM-5102; this extension relies on the cyclic-word lower bound and OCF to handle every additional order. Proof is unconditional given the cited established OCF and Busch bound.

## Connections and limitations

- [THM-5102](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5102-minimum-order-seventy-seven-symmetry-and-exact-mixed-path-cost.md): the exact prior minimum-order theorem, not an asserted all-order result.
- [THM-5100](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5100-sharp-strong-elevenfold-symmetry-gap.md): two-path-cover minimum and core action.
- [THM-5101](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5101-paley-design-skew-matching-fibres-and-induced-path-actions.md): the action is marked; replacing its denominator by a larger design symmetry is unjustified.
- [Peer global regular-tournament packing gap](https://github.com/eliottcassidy2000/proven-conjectures/commit/8d3b679c4aa355bf4617254d195f7996721b0cc6): precise small marked-core reduction closes a global restricted theorem, as here the one exceptional multi-orbit sector is excluded by actual mixed triangle packings.
- [Peer anti-order prime-power minimum](https://github.com/eliottcassidy2000/each-problem/commit/db71c55e20cfb8e36b99222731694d2d0985fb69): order minima alone do not guarantee path minima under strongness; the present result supplies both for the marked order77 automorphism, not for a prime tournament anti-map.

This closes the archive's all-order77 strong path floor, not unrestricted Chan–Pak, Hamiltonian extremality, or the existence of a degree-57 Moore graph.
