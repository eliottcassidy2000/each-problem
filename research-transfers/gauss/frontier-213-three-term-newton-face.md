# Exactly three nonlinear monomials on an exposed Newton two-cycle face
Following the exposed-face reduction and https://github.com/eliottcassidy2000/proven-conjectures/commit/2c230c0c257bcbbe62ea702b998f018bf2b847d0.

Theorem. A normalized characteristic-zero Keller map on such a face with exactly two extreme nonlinear terms forming a directed two-cycle and exactly ONE additional interior nonlinear term is a composition of two polynomial shears. More exactly the interior exponent must be the sum of the two shifted extreme exponents and its output must be one of the two cycle vertices; the extreme term in that same output must have degree one in the other cycle variable.

Proof. Permute so cycle variables are x,y with remaining variables Z. Extreme shifted exponents r=(-1,p,A), s=(q,-1,B) with p,q positive integers and A,B nonnegative integer vectors. Corresponding terms in rows 1,2 have nonzero coefficients c,d. Their single determinant contributions vanish. Their two-row contribution is -pq cd x^(r+s), from principal determinant [[0,p],[q,0]]. All shifted exponents are measured in Laurent multiplier coordinates, so the identity determinant is one. Let the interior term have nonzero coefficient e, shift w, output k. Since r,s are independent extreme rays and w is a strictly positive real combination of them, the only way to cancel shift r+s is w=r+s from a single interior term: r+w=r+s and s+w=r+s would force w on an extreme ray, while r+s+w=r+s forces w=0. Thus w=(q-1,p-1,A+B), entirely nonnegative, and (1+w_k)e=pq cd.

If k=1, the r,w pair is in the same row. The s,w contribution has determinant -q(p-1), at shift s+w distinct from all others, forcing p=1. Then e=cd and the two outputs are
Y=y+d x^q Z^B,
X=x+c Z^A Y.
All Z unchanged. This is exactly two shears. If k=2, symmetrically q=1, e=cd and the reverse order of shears applies.

If k is a third row, set a=A_k,b=B_k. Vanishing r,w and s,w coefficients requires a(q-1)=0,b(p-1)=0. The three-row determinant is
-pq(1+a+b)+p b(q-1)+q a(p-1) = -pq-pb-qa,
strictly negative as an integer independently of the pair constraints. It occurs at r+s+w=2r+2s, which is distinct from every lower sum, impossible in characteristic zero. (In fact the three-row obstruction does not require the pair constraints.) This exhausts outputs.

Conversely these shear compositions satisfy all conditions and their three shifted exponent terms have the indicated two-ray cone, whenever degrees ensure normalization. Thus the exact one-interior-monomial face has no counterexample. The linked higher-dimensional purported cubic construction has more interior terms; the general case and extension of face-level shear elimination to the entire polynomial are open. No planar Jacobian resolution is claimed.
