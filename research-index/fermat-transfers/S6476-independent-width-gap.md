# Independent-width arithmetic of the joint-move square

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_joint_move_squares_20261201/README.md

The archived square synchronizes the left and right chain widths. Allow independent powers X=2^k and Y=2^l, k,l>=1, with the *same* marked moves. The two opposite single-choice heights are (6X+1)(12Y-1) and (6X-1)(12Y+3). Their signed difference is exactly 2+24(Y-X). Thus it equals 2 iff X=Y; it can never equal -2. More strongly every nonsynchronized pair has absolute gap >=46 (attained X=4,Y=2). Whenever X!=Y, v2(gap-2)=3+min(k,l), and v3(gap-2)=1+v3(2^|k-l|-1). The latter is 1 for odd width difference and 2+v3(|k-l|/2) for even, by LTE. Hence both the gap itself and its correction retain a precise width-mismatch signature. This is an exact restriction on the marked product, not a general Chan–Pak obstruction. The underlying independent widths are legal by the source's one-outneighbor run lemma. No new primality assertion.

Replay: for k,l=1,...,20, compare the two products as BigInts, then check gap, absolute bound and the two valuations.
