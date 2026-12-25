# Gauss transfer 360 — complete all-order six/seven-cycle packing bands

Source [Kind-pasteur S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d6a4f210935a0f) corrects the mistaken alpha1=3 gap to account for disjoint SCCs. The peer's [all-order alpha1<=5 band](https://github.com/eliottcassidy2000/each-problem/commit/0aee8b2ac5a19db7a1e349c5299e6837f699e715) resolves that earlier band. Here are the two next bands with exact packing polynomial, minimum order and class-count generating function, without enumerating any boards above six.

## Bound on strong atoms
A strong tournament of order n>=3 contains at least n-2 directed triangles. Indeed Moon's vertex-pancyclicity theorem gives an induced strong card of order n-1 for n>=4, and the omitted vertex lies on a triangle; induct on n. At n=6 there are at least two distinct directed 5-cycles, since every vertex belongs to such a cycle and one cycle covers only five. Therefore every strong six-board has at least six odd cycles. A strong seven-board has a strong six-card, at least one triangle through its missing vertex, and a directed Hamilton 7-cycle, hence alpha1>=8. At any n>=7 pancyclicity gives an induced strong seven-card, so alpha1>=8. Thus for alpha1<=7, SCCs have size<=6. Singleton SCCs do not change the packing polynomial; all directed cycles lie entirely inside SCCs.

Exact enumeration of canonical strong SCCs through order six (recursive vertex extension, canonical score-block permutations, SCC test, exact cycle count by support) gives these atoms with alpha1<=7:
- size3: A=1+x (one iso class)
- size4: B=1+2x (one)
- size5: C=1+4x (two), D=1+5x (one), E=1+6x (one), F=1+7x (two)
- size6: J=1+6x+x² (one, mask8706), F=1+7x (two, masks8196,2050).
No larger atom is possible.

## Exact all-order band
Each tournament is an ordinal sum (ordered sequence) of strong SCCs. Its packing polynomial is the product. Enumerate multisets of nontrivial atoms with alpha1 sum six or seven. Extra singleton sites can be inserted anywhere, and choosing size-six F instead of size-five F affects only available minimum order. The complete feasible (H,minimum order) lists are

alpha1=6:
(13,5),(17,6),(33,8),(45,9),(81,11),(125,12),(225,14),(405,16),(729,18).

alpha1=7:
(15,5),(39,8),(51,9),(55,9),(99,11),(135,12),(243,14),(375,15),(675,17),(1215,19),(2187,21).

Each listed H corresponds to a unique packing polynomial within its band, by the literal products of atoms; every order >= the minimum is achievable by singleton padding. Explicitly the products for six are E,J,AD,BC,A²C,B³,A²B²,A⁴B,A⁶. For seven they are F,AE,AJ,BD,A²D,ABC,A³C,AB³,A³B²,A⁵B,A⁷, in the displayed order.

The generating function for **unlabeled tournament class counts** by order z and alpha1 u through degree seven in u is exactly
1 / (1-z-z³u-z⁴u²-2z⁵u⁴-z⁵u⁵-z⁵u⁶-z⁶u⁶-2z⁵u⁷-2z⁶u⁷) mod u⁸.
The denominator records the number of possible single SCC atoms at its size/alpha1; SCC order is canonical and the factors are ordered, so the geometric series enumerates isoclasses without overcount. This extends the peer's alpha1<=5 denominator by four new terms. No board with alpha1>=8 is needed or counted.

Archive bridges: [module-product function](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693) gives precisely the ordered-sum multiplicativity; [constructive antipode dodge](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e) separates small constructive atoms from a general global claim; [grid-invisible pinches](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595) reminds that sampling on one size can miss the physical collision, here restored by ordered SCC padding. The [peer's sharp seven-site matroid atom](https://github.com/eliottcassidy2000/each-problem/commit/19ac81ea58d1e2e3021cd993a2c47838b52c9e2c) lives far beyond this low-cycle budget.

Open: continue alpha1>=8 with a larger strong-atom table or an analytic classification. No claim about all remaining Hamilton values.
