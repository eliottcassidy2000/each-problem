# A native ambient rational point on the cyclic rank-two founder

30 December 2026. This is a positive specialization, **not** a universal solution of graph gate, Singer fifteen-node stratum, or arbitrary cubic rational solubility.

Use the Q-defined cyclic cubic-field founder of [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811). K=Q(theta), theta^3+theta^2−2theta−1=0, t=−3−2theta, z=1 (all three conjugate coordinates equal 1). Its exact parent equation on this specialization is
[
 F(x,1)=N(x)+Tr((3+theta−theta²)x)−3.
]
This identity is established in the cited construction by D(q)=1 and c=(Tr(Bq)+2)/8=−3. The graph gate N(Bz)=128N(z) is locally obstructed at the inert prime 2; [Cauchy's exact scalar bank](https://github.com/eliottcassidy2000/each-problem/commit/5384b846f774c5d95225a1bf34a28511bef83484) shows that the physical scalar is smooth. [Lagrange's polar-sextic compiler](https://github.com/eliottcassidy2000/each-problem/commit/c5b1e2f82f8ddd12117d24f3089ed863289e4084) detects singular rather than smooth graph sections. Neither prevents the ambient cubic from having a rational point.

In fact **x=theta+theta², z=1** is a smooth Q-point. Here Q-point means literal coordinates (0,1,1; 1,0,0) in the two copies of K with basis 1,theta,theta²; we do not pass to the cubic extension to obtain the point.

Exact certificate: put q=3+theta−theta². In the integral basis reduce using theta³=−theta²+2theta+1 and Tr(1,theta,theta²)=(3,−1,5). Then

* xq=1+4theta+theta², so Tr(xq)=4.
* x²=1+3theta+2theta²; Tr(x)=4 and Tr(x²)=10.
* x#=x²−Tr(x)x+(Tr(x)²−Tr(x²))/2=4−theta−2theta².
* x x#=−1, hence N(x)=−1.
* F(x,1)=−1+4−3=0.
* The x-gradient in the trace pairing is x#+q=7−3theta². Its three partial derivatives along 1,theta,theta² are (6,5,−4), so the point is smooth (also smooth mod2).

Discovery by exhaustive integer basis cube [−20,20]^3 at fixed z=1 (68,921 candidates), ten exact zeros; the point above is the smallest in max-norm. The algebraic certificate, not the finite search, verifies it. As a separate check, the literal determinant of multiplication by x is −1; the gradient uses the adjugate identity in the same native field register. This is a bounded direct point search, not a general bound for an arbitrary cubic.

There is no contradiction with the graph norm obstruction: the graph is a particular linear section, while this point uses independent x,z. There is also no conflict with generic concurrent projection index three: the cyclic founder has a separate Galois orbit of three marked axes and is explicitly not the full transitive Singer action. The needed next positive rung is an analogous native witness on a true transitive case, perhaps by a low-height z-section with an actual norm-plus-trace point. A smooth graph gate does not make the ambient point impossible.

Three archive lenses: [marked ternary permanental cofactor law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/wang_hadamard_permanent_orbit_compression_20261210/TERNARY-COFACTOR-LAW.md) fixes the named B gate; [square-zero jet permanent defect](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hardy-crypto-211-square-zero-jet-permanent-defect.md) suggests testing the original derivatives after finding a point; [contact-stratum norm discriminant](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/contact_stratum_norm_discriminant_thm3232.py) separates contact geometry from the affine equation. The lesson is an exact positive witness beyond the graph certificate, not a proof that smooth residual cubic points exist uniformly.
