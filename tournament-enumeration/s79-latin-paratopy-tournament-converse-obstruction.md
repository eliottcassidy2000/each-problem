# S79 twelve Latin squares versus twelve tournament types: no paratopy involution matches converse

Source [f10_bridge.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/f10_bridge.py), 19,549 characters read in full. It asks for a natural bijection between the 12 labelled Latin squares of order3 and 12 five-vertex tournament isomorphism classes. This gives an exact obstruction: **no involution in the full Latin-square paratopy group can be transported to tournament converse**, not just the obvious transpose.

The 12 reduced-via-labeling affine operations are precisely the planes
    a x+b y+c z=d  over F3,
where a,b,c are nonzero, (a,b,c) identified up to common nonzero scaling (also scale d), so four projective sign types and three constants each. Indeed each such equation defines a Latin square, and any Latin square of order3 is obtained by permuting the rows, columns and symbols of the addition table (there is one reduced square); each S3 label permutation is affine over F3. The twelve planes are distinct.

The full paratopy group is F3^3 semidirect the signed coordinate permutation group B3, of order 27*48=1296. It acts on the four projective coefficient lines by signed permutations modulo the common negation. Its linear part induces S4 on them: any three of the four lines form a basis, the fourth has all coordinates nonzero therein, so a linear transformation fixing all four is scalar; thus the kernel is +/-I and the image order24.

For an order-two affine map (M,t), M^2=I and (I+M)t=0. The involution fixed-square census is exact:
- M diagonal with one or two negative signs: action on lines is a double transposition, 0 fixed squares. There are 3*3+3*9=36.
- M swaps two axes with equal signs on the swapped entries and leaves the third positive: fixes two projective lines, each with coefficient eigenvalue +1; on their constants the affine involution must be the identity. Six fixed squares, for 3*2*3=18 elements.
- Same swap but third sign negative: the two fixed lines have eigenvalue -1, so on each line the constants are reflected and one is fixed. Two fixed squares, for 3*2*9=54 elements.
- M=-I: fixes all four lines and reflects their constants, one fixed square per line. Four fixed for each of the 27 translations.
- M=I gives the identity only, fixed12.

Thus the 135 nontrivial paratopy involutions have fixed-count histogram {0:36,2:54,4:27,6:18}; none fixes8. Direct replay of all 1296 affine/coordinate maps confirms this.

On the tournament side canonical relabeling of all 1024 oriented K5 boards under S5, using lexicographic edge bits (0..4 in order), gives representatives
    0,2,4,5,8,9,10,11,12,40,41,76.
Canonicalizing each reversed board gives eight self-converse classes
    0,5,8,10,12,40,41,76.
Consequently no bijection can intertwine tournament converse with any paratopy involution. This also exposes the source's confusion between reduced and labelled Latin squares: there is one reduced order-three square and twelve labelled. Its claimed equality 12 is numerically right, but a full natural involution dictionary is impossible.

The finite tournament computation is elementary: for each 10-bit mask take min over all 120 permutations, reversing an edge bit when its permuted endpoints change order; then compare to the canonical complement. The affine census follows from the explicit semidirect product and has an all-involution proof without enumeration. No claim about a non-equivariant set bijection or Chan–Pak is made.

S79 partial: four of ten original scripts fully read; cursor not advanced.
