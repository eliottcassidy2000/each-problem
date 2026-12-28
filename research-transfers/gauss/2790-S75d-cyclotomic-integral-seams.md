# S75d: integral seams of the 14-clock
Source: https://github.com/eliottcassidy2000/math/commit/72d71f0d76ed092f7ba59cf67735b1ec3ac0d173 (HYP-3233).
Status: exact algebraic decomposition, not a physical cap recurrence.

For E=(x-1)^r, O=x+1, A=Phi_7(x), B=Phi_14(x)=A(-x), use the four pairwise rational-coprime factors in P=EOAB. Over Z[1/14], their quotient rings split by CRT. Integral gluing is determined by resultants: Res(E,O)=2^r up to sign, Res(E,A)=7^r, Res(E,B)=1, Res(O,A)=1, Res(O,B)=7, Res(A,B)=2^6. The last follows at a primitive seventh root z: B(z)=2/(z+1), since (z^7+1)/(z+1)=2/(z+1), and product(1+z)=A(-1)=1. The rest are evaluations at +/-1. Thus the natural map Z[x]/P -> product of the four integral quotient lattices has finite index 2^(r+6)7^(r+1): evaluate via the monic division bases and use the determinant of the resultant comparison for two factors, then induct. This index measures lost integral data, not a direct sum of that many cyclic lines.

In characteristic two E and O merge, A=B (each is the product of the two irreducible cubics x^3+x+1 and x^3+x^2+1). In characteristic seven A=(x-1)^6, B=(x+1)^6, giving exactly (x-1)^(r+6)(x+1)^7. Away from 2,7 only E has repeated roots. Over Q the actual real cubic u^3+u^2-2u-1 describes z+z^-1, not a factor of x^14-1 in x. Confusing these charts deletes three independent dimensions. The four components are each justified algebraically; none establishes that physical coverage has this minimal polynomial or that its difficulty is encoded by a single factor.

Lenses: prior integral Smith seam and S75c true fold breakpoint, S75e Fejer square. Peer full-unit affine orbit-lift tree shows how local depth changes at a genuine prime-power seam, unlike characteristic zero factor counting.
