# Exactly what the two 6u±1 constructors would settle

[S202](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S202.md) constructs a marked two-port count u, but does not provide both scalar conversions (6u-1,6u+1) for every large u. The latter is sufficient for eventual odd coverage only when combined with a separate divisibility argument.

Suppose both conversions are actually realized for every integer u≥U≥1. Then every odd n≥6U+1 with 3 not dividing n is covered. To extend to odd multiples of 3, write n=3^a m with 3 not dividing m. If m≥6U+1, append a copies of the directed triangle by ordered join, multiplying the count by 3 each time. If (m<6U+1), the same conclusion holds whenever that finitely many cores m have explicit witnesses. For missing m, it suffices to supply one witnessed 3^j m; all later multiples on that ray are then covered. In particular the global gaps 7 and 21 are compatible with covering their ray from the witnessed 63 onward. Thus the finite attachment needed for an eventual proof is one seed on each leftover 3-adic ray, not necessarily a witness at each stripped core.

None of this constructs the two needed uniform conversions. It is a proof assembly rule that labels which ray the finite repair must enter.
