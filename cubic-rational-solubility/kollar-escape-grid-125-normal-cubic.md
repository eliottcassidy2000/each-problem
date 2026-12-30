# A uniform 0..125 conjugate-secant grid on the normal cubic branch

After [Littlewood's fixed-recipe argument](https://github.com/eliottcassidy2000/each-problem/commit/2e3a4167c58d0c3bb3a02db89869881b3db025fe), make the escape from a forbidden hyperplane explicit when a smooth rational seed P is supplied on a geometrically integral normal noncone cubic F over Q. Let the hyperplane be L=0. The result supplies a bounded construction from P, not a least-zero theorem in low dimension and not an IΣ₁ proof. The dominance input is [Kollár §§10, 12, 14–15](https://arxiv.org/pdf/math/0005146); the coordinates and degree accounting below use no ACF oracle.

Use direction parameters Y and write
```
F(P+tY)=t(a+bt+ct²),  a=∂_Y F(P), b=∂_P F(Y), c=F(Y).
D=b²−4ac;   ζ²=D.
Q=2cP+(ζ−b)Y;   Q'=σQ,   σζ=−ζ.
```
For a generic chord, cD≠0 and the two residual points are smooth with integral double-point tangent sections, mutually transverse, by Kollár. For an index k, with g=grad F(Q), put
```
W=W₀+ζW₁;   V=g_k W−(g·W)e_k;
U=F(V) Q−(∂_Q F(V)) V;   U'=σU.
```
When g_k and σg_k are nonzero, the two tangent direction parameters are independent after geometric splitting of the quadratic algebra, and each tangent projection is dominant onto its tangent section. A common k exists generically: the two residual-point projections each dominate X and some partial derivative is nonzero on X. Try every k; there is no need to identify a good one in advance.

**Literal secant check.** Set A=∂_(U')F(U), B=∂_U F(U'). Then
```
F(λ U+μ U')=λμ(Aλ+Bμ).
R=B U−A U'.
```
In particular the coefficient of λ²μ is the derivative **at U in direction U'**. Interchanging those two coefficients in the output generally gives a vector off X. By conjugation, R=ζ R₁ with R₁ rational integral in the input polynomials. For cD≠0 the two components of ζ in the split algebra are nonzero, so R₁ is the wanted third point whenever L(R₁)≠0. The dominant third-point map in Kollár's Lemma 15 ensures that this is a nonempty open condition, because L is not identically zero on X.

**Degree.** Give Y,W₀,W₁ weight one and ζ weight two. Reduction by ζ²=D never raises weight. Q has weight at most 3, g at most 6, V at most 9, U at most 30, R at most 120, and the ζ-coefficient R₁ ordinary total degree at most 118. The polynomial cD L(R₁) has degree at most 125 and is nonzero for at least one k. Thus one succeeds by trying every k and the grid {0,…,125} for all coordinates of Y,W₀,W₁, and testing cD≠0, L(R₁)≠0 and F(R₁)=0 over the integers. The same grid bound works for all arities. It applies to nonsplit and split étale quadratic algebras without adjoining an actual real or complex root. Coefficient heights follow by evaluating the displayed fixed-degree arithmetic in pairs (x,y) for x+yζ, with product (xx'+Dyy',xy'+yx'); alternatively a primitive-recursive arithmetic step bound over the n-variable cubic monomial bank gives a literal integer height majorant.

If the supplied P is singular with L(P)=0 and F is nonconical, q(Y)=∂_P F(Y) is nonzero; choose q(Y)L(Y)≠0 on the degree-three grid, giving q(Y)Y−F(Y)P directly. This does not need the smooth-seed compiler. The note makes no new claim about extracting the initial seed, geometrically reducible inputs, or the nonnormal reduction.

Archive connections: [two-cone overlap](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf) keeps the two direction registers independent before rejoining; [marked 8–9 square-sum clock](https://github.com/eliottcassidy2000/math/commit/5c7c02f80604e60d0145f623c6cc757cc2cddd8a) keeps endpoint order through a lift; [rooted perspective fibers](https://github.com/eliottcassidy2000/math/commit/a1e827f618dd6850052af16d097fe3044eed9bb3) separate the unmarked object from a chosen chart. The atlas's two-cone distinction A15 is the closest analogue, not a source of the cubic dominance theorem.
