# The graft observer needs only one extra integral read

Sources: [math Session 226](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/README.md), and [S225's scalar observer](archive-s225-graft-observation-smith.md). Keep the four scalar Hamilton reads W from S225. We seek a fixed additional integral linear read of the original state x=(D,E,U,d), good in every odd characteristic.

**Use E+d.** For the bank consisting of W together with the row (0,1,0,1), the four determinants obtained by replacing a single W row by the new row, in order, are

    85816, −144540, −56080, 2164.

With det W of magnitude 160032, their gcd is 4. These values are obtained by adding the determinants with replacement rows (0,1,0,0) and (0,0,0,1), since a determinant is linear in the replaced row. The new bank therefore has full column rank over every odd field. Zero extra rows cannot work at either 3 or 1667 by S225. Thus a single marked sum read repairs both odd directions simultaneously, and is minimal for odd-characteristic recovery.

**Why one cannot also solve characteristic two.** W has rank two modulo 2, by its Smith factors (1,1,4,40008); one extra scalar adds at most one rank. Two extra rows suffice over every modulus: read E and d separately. The resulting 6-by-4 matrix has maximal minors of magnitude 27 and 79: use the two new rows with a suitable pair of original rows (the first and second original rows give 27; the second and third give 79). Their gcd is 1, so the bank is primitive in the integral sense and recovers the integer coordinates by integer linear combinations. This proves an exact two-read minimum for a fixed bank required to recover over every field.

The marked sum is the sum of the count of paths ending at the source root and the count on the root deletion. It is not asserted to be a single unmarked tournament count. The marked and unmarked models remain distinct, as does linear state recovery from recovery of the actual underlying tournament.
