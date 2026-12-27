# S225 harmonic binary nilpotent Hessian exact moment cutoff

Frozen [S225](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2737-from-boxeph-2026-07-21-boxeph-s225-working-jc2.md) is historical/corrected. Its binary symmetric nilpotent case is sound but not the general JC(2). Work over C with u=x+iy,v=x−iy. Then Delta=4 partial_u partial_v.

Every harmonic polynomial P is F(u)+G(v), because mixed monomials are killed only if their coefficients vanish. Its Hessian has trace zero and determinant −4F''G''. Consequently Hessian nilpotence is equivalent to F''G''=0, i.e. one of the two summands is affine. There is an exact single test: Delta²(P²)=32 F''G'', so this second moment is enough in the harmonic binary carrier. In the nilpotent case, after exchanging u and v if needed, write P=F(u)+a v. For all m>=1,
Delta^m(P^m)=0, and Delta^m(P^(m+1))=4^m (m+1)! a^m F^(m)(u).
To see it, expand in powers of v: the only surviving term of P^(m+1) has v-degree m (the v^(m+1) term is independent of u), with coefficient (m+1)a^m F(u). For P^m the sole possible v-degree m term is independent of u. Thus when a≠0 and F has degree d>=1, the last nonzero rung is exactly m=d, while a=0 makes all positive rungs vanish. This is sharp including arbitrary lower terms, not just homogeneous P.

The gradient Keller map (x,y)->(x,y)−grad P has u'=u−2a, v'=v−2F'(u), so inverse u=u'+2a, v=v'+2F'(u'+2a). Constants absorbed in F. This explicit inverse and the moment cutoff are independent of any Newton polygon descent or DvdK claim, and do not establish the general JC(2) or VC(4).
