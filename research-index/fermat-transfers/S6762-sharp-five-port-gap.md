# Exact port-gap classification for the two octahedral forms

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_two_forms_and_32b_cover_20261203/README.md

The modulo-five singleton chart has an exact least worst-gap table. Write o(x)=(2x³+x)/3 mod5, B=2 sum o(vt), r=abc mod5. For each nonzero t and target N mod5, mark j mod5 when r(N−B−o(48tj))=±4t. The maximum cyclic gap of this mark set is precisely the worst number of steps needed from an arbitrary initial phase to a strictly positive allowed port. Empty sets are impossible. Exhaustive five-element arithmetic gives the following rows, in target order 0,1,2,3,4; each entry is the minimum over the four t values:

(57,77,97): 3,2,2,2,2.
(69,77,109): 2,2,3,3,2.
(83,91,99): 2,2,2,2,2.
(19,23,27): 3,3,2,2,3 (for 48T spacing, not the source's later 16T spacing).

Replay pseudocode: for t=1..4 and N=0..4 collect j=0..4 with [(r*(N−2sum o(vt)−o(48tj))) mod5] in {4t,−4t}; sort, append j_0+5, take max successive difference; minimize across t. The input array o(0..4)=(0,1,1,4,4). The 80 panels all use ordinary residues.

Ignoring linear terms, the scale-window positivity argument based on a uniform port cap CT has positive width only if (2/3)C³<4a³, i.e. C<6^(1/3)a for the smallest coefficient a. Here C=48 times the marked gap. Both smaller forms permit gap 2 and rule out gap 3 under this worst-phase sufficient guard. Thus the residue split in the source is not cosmetic: neither of its two smaller forms alone passes this uniform-port argument on all five residues. A 16T port chart for dyadic-only scales would relieve the obstruction, but dyadic powers alone do not guarantee the narrow scale window. This is a sharp finite local classification and a necessary separation for this specific uniform port construction, not a proof that a different physical phase selection fails.
