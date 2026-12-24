# Old coordinates can detect a parent class without lifting it from the card

[March 9 S58](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) proves the equivalence between old-coordinate codimension and the through-v-only cycle property. Its closing implication from that to injection is not valid for regular GLMY homology. The same five literal witnesses from the [S57 replay](archive-mar09-opus-s57-regular-deletion-inclusion.md) separate the two properties.

## Two different projected quotients

Work over Q. Write Z and B for parent cycles and boundaries in degree j, Z_U for card cycles, and P for coordinate projection to allowed j-words that avoid v. In homology the kernel of H_j(T) → PZ/PB is (Z ∩ ker P)/(B ∩ ker P). This follows by subtracting a boundary with the same old coordinates. Hence no surviving through-v-only cycle implies the parent is detected by old coordinates.

But card inclusion has image (Z_U+B)/B. Even when projection detects every parent class, this image corresponds only to (PZ_U+PB)/PB, not necessarily all of PZ/PB. The defect is precisely

    PZ / (PB + Z_U).

Here Z_U is identified with its old-coordinate image. A projected parent cycle need not itself be a card cycle. This gives a separate, exact obstruction to recovering a coarser old-coordinate read by a genuinely valid card cycle.

## Exact replay

Let A_j be all allowed regular length-j words, D_j the full boundary matrix, and D_(j+1) its higher analogue. Let D_old stack the forbidden target rows of D_(j+1) and the allowed target rows avoiding v. Let D_j^v restrict the **columns** of D_j to paths using v. Exact formula:

    surviving through-v rank
      = (# allowed j-words using v) − rank D_j^v
        − rank D_(j+1) + rank D_old.

The first two terms count cycles wholly supported on words using v. The next two subtract the dimension of the boundaries with that support by the same projection-rank proof as S57. Using fraction-free integer column reduction, this gives zero on *all 40* marked cards from the five literal S57 boards. Yet deletion 2, 4, 0, 1, 6 respectively has card β₃=1 and zero map into the parent. At those five labels, the parent has β₃=1, the old-coordinate codimension is one, and the separate projected-cycle defect also has dimension one. Neither the codimension criterion alone nor a histogram of degrees proves inclusion. This does not dispute the S58 equivalence itself, or determine whether all order-seven positive cards inject.

Connection dictionary: S44 forbidden-face rows remain mandatory, S52's relative map detects the killed class, and S57's cut test prices support in the opposite projection. The two cuts read different failures; combining them preserves exactly the distinction between detection and liftability.