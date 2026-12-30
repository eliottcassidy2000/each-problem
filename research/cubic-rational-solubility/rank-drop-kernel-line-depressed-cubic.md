# The rank-drop kernel line retains a mixed coefficient

30 December 2026. In the [descended rank-two unsigned cofactor chart](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811), use a_i=1 and κ=2/det V, with E the marked field and K/E the cubic coordinate field. This is a partial substitute for the trace-cancellation plane, not an implication from the global five-triple orbit.

Take k≠0 in the E-kernel of B. Write W=V A(k)Vᵀ=diag(w). The vector w is E-equivariant and N(w)=2(det V)²N(k). The term Σ k_i B_i(q(k)) vanishes because tr(A(k) M(k))=tr(W Off(q(k)))=0, so c(k)=2κN(k). It is essential that this contraction reads the *off-diagonal* entries of W. It does NOT assert Tr_K/E(w q(k))=0.

As a result the E-line (x,z)=(s w/det V,t k) cuts out the normalized binary cubic
```
s³+A s t²+2t³,      A=Tr_K/E(w q(k))/(2N(k)).
```
This follows by dividing F restricted to the line by 2N(k)/det V, which is nonzero. In particular a root gives a point over an explicitly known extension of degree at most three. This is an ordinary line section, not an E-line contained in the fourfold. The canonical direction fixes the constant 2, not the mixed coefficient and not the extension. If A=0 it gives a point over E(cuberoot(2)); the restriction need not have this form.

## Exact evaluation on the published rank-two founder

Let u denote the generator satisfying u³+7u²+7u−7=0 (called t in the source). There D(a)=(1−u)a+u Tr(a), k=u²+7, and w=2D(k), since the diagonal of V A(k)Vᵀ is twice the diagonal-comparison map. In the basis (1,u,u²),
```
D has rows (1,0,−7),(2,−6,42),(0,−1,8).
k=(7,0,1);    w=(0,112,16);    q(k)=D⁻¹(k²)=(−245,−336,−35).
N(k)=3136;   Tr(w q(k))=−156800.
```
Use Tr(1)=3, Tr(u)=−7, Tr(u²)=35 and reduce products by the defining polynomial to replay. Thus A=−25. The cubic x³−25x+2 has no rational root (test ±1,±2), so this named line gives no Q-point. Its discriminant is 62392, nonzero; its three geometric intersections are simple.

## What rank drop says about the plane's norm character

The source's condition is [det V]=[2] in E*/N(K*). Consequently the usual ratio coefficient 2/(det V)² has class [4], since the norm quotient has exponent three. Thus wherever 2 is not a norm, *every* rank-drop chart of this normalization fails the sufficient trace-cancellation plane over that field. This implication does not require the example or any choice of kernel generator. It does not say that the physical five-triple action excludes rank drop and says nothing negative about rational points away from the two named witnesses.

Archive lenses: [marked port projection](https://github.com/eliottcassidy2000/math/commit/69648c025dd1a813368d5aaf72f640f08ebd0a8e) separates the physical probe from the projected observation; [shifted independence and cycle corrections](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) keep the residual positive terms after coarse cancellation; [residual involution norm](https://github.com/eliottcassidy2000/math/commit/c98315480734ca0f516499f7f22fb9fc2f21ac48) distinguishes invariant from discarded arithmetic sectors.