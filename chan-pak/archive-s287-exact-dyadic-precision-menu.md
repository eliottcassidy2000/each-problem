# S287: how many module sizes are needed to see the entire dyadic image?

[Pinned five-core inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session287_padic_cores_20261112/SYNTHESIS.md).

For m≥1 the actual count is H_m=−5+7·2^m+2·3^m. At precision 2^k, k≥5, its attainable residues consist of two full balls and the image of the three transient values 15,41,105. The two remaining balls each give 2^(k−4) residues. Moreover a single consecutive block of 2^(k−3) module sizes starting at any m≥k sees every nontransient residue exactly once. No smaller bank of module sizes can see all residues, regardless of how its sizes are chosen.

To verify the physical block assertion, take m≥k, so the 7·2^m term vanishes modulo 2^k. For fixed m parity, raising m by 2 multiplies 3^m by 9. The identity v₂(9^a−1)=3+v₂(a) follows by repeated squaring of 9 and the odd-exponent geometric sum. Thus 9 has exact order 2^(k−4) modulo 2^(k−1), and in each parity rail the count runs bijectively through its ball (13 mod 16 for even m, 1 mod 16 for odd). For 4≤m<k the term 7·2^m is zero modulo16, so these intermediate sizes add no new residues; the first three are outside the two balls. The values 41 and 105 differ by 64, so they coincide at k=5 and k=6 and separate at k≥7; 15 is already distinct modulo16. The exact total is therefore **2^(k−3)+2 at k=5,6 and 2^(k−3)+3 at k≥7**; a minimal bank takes the complete stable block and one size per distinct transient residue.

This prices an actual finite residue menu before any height question. The number of physical sizes scales exponentially in the precision, and none of these congruences alone promises a particular absolute count.
