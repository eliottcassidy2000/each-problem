# A fixed-cost smooth offshoot at a supplied cubic double point, and the degree-ten scope distinction

The [supplied degree-ten Voisin compiler](https://github.com/eliottcassidy2000/each-problem/commit/b2800c5fc620d8dc3912402667baf96c1fc21544) uses smooth cubic **surfaces** and their Hilbert schemes of points. The [uniform supplied-coprime-degree proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/0957c4d6f3e884143cf1735a3c842f4a48b77ac6) explicitly does not claim a higher-dimensional descent. [Browning's primary paper §2](https://arxiv.org/pdf/0808.0125) cites Coray 1987 Proposition 3.6 for cubic threefolds and double-point cycles, not for cubic fourfolds. Consequently one cannot apply these specific results directly to an arbitrary ten-node cubic fourfold.

One potential obstruction is actually absent: we can move from a supplied singular point to a supplied **smooth** point over exactly the same coefficient field using a degree-two finite test, in any arity. This is not the missing dimension reduction.

Let F be a cubic over any characteristic-zero field K and T its symmetric polarization, F(x)=T(x,x,x). Given nonzero p with all first derivatives zero, T(p,p,v)=0 for all v. Assume p has multiplicity two, i.e. q(v)=3T(p,v,v) is not identically zero (if q vanishes, the point is a cone vertex). Choose v using the fixed list of standard unit vectors and their pairwise sums: if all evaluations of q were zero, diagonal and off-diagonal coefficients would vanish, contradiction. This list has N(N+1)/2 elements for N coordinates. In particular v is not proportional to p and q(v)≠0.

On the line a p+b v the cubic is
   F(a p+b v)=b²(a q(v)+b F(v)).
The third point is the actual vector
   R=q(v)v−F(v)p.
It is nonzero and F(R)=0. Its directional first derivative along p is
   dF_R(p)=3T(R,R,p)=q(v)³≠0,
since the cross and p² terms vanish. Thus R is smooth. This even certifies smoothness using a single exact derivative; no auxiliary root extraction, field extension, or unbounded generic choice is required. In a supplied finite étale field presentation the formula is primitive recursive in dimensions and input heights. If p lies in a field of degree d, R is defined over that field (its residue field may shrink and therefore divides d). An initial prime-to-three degree remains prime-to-three.

For ten conjugate ordinary nodes on a geometrically integral cubic fourfold, apply the construction to one node over its ten-degree field. It produces a smooth point of prime-to-three degree, but one on the **fourfold**, not on a rational cubic surface. The ten marks generically span P5, and restricting to an arbitrary rational P3 cannot carry that zero-cycle. A dimension-four applicable effective descent theorem or a separate rational-surface/zero-cycle transfer is still needed; the surface Voisin decoder alone does not give it. In particular we do not claim a proof that this branch is solved by Coray's threefold proposition.

Three archive lenses: [actual determinant factors](https://github.com/eliottcassidy2000/math/commit/6e3ac8f6630914846d468973a347fc09cbb6993c) keeps the residual linear term, [marked Hensel support](https://github.com/eliottcassidy2000/math/commit/9a8d21d4cff3a310451bf7569162a58587b08519) keeps the nonzero derivative, [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) preserves the actual field. The peer's [ten-site Petersen/Plücker route](https://github.com/eliottcassidy2000/each-problem/commit/742f84a57d0f6825de0a917128f47ae8d2d4b3df) does obtain a rational singleton in its stated geometric branch, which is stronger than this supplied offshoot.
