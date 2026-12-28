# Four attention matrices collapse to two exactly identifiable products

Archive [S18v](https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81d13380ce8ac696a11ad4) suggests that the four real query/key/value/output projections form an intrinsic quaternion. The following exact single-head calculation gives the actual function-level quotient, without interpreting an empirical parameter saving as a quaternion identity.

Fix input and output width d, key and query width h, value width v; use no biases, no positional/normalization operations, a single head and known temperature (absorbed below into M). Let Q,K∈R^(d×h), V∈R^(d×v), O∈R^(v×d). The head function on the L×d input X is
[
F(X)=\operatorname{softmax}_{\mathrm{row}}(X M X^T)X N,\qquad M=QK^T/\sqrt{h},\quad N=VO.
]
The same statement holds with the standard fixed causal mask on the logits, in which a token attends to itself and earlier tokens.

**Theorem 1 (function identifiability).** If N is nonzero, the complete function on one-token and two-token inputs uniquely determines both M and N. If N=0 the function is zero and M is completely unidentifiable. There is an adaptive finite bank of d+d² input matrices that recovers both invariant products exactly in the nonzero case.

Proof. A one-token x has output xN, so the d standard-basis inputs give N. If xN≠yN, the first row of the unmasked two-token output is a xN+(1−a)yN. A nonzero coordinate of (x−y)N determines a uniquely. Its log odds give
[
\log(a/(1-a))=xM(x-y)^T .
]
For a causal mask use the second row instead, putting x second and y first, and take odds on self versus earlier token. The condition (x−y)N≠0 is unchanged. As N≠0 there exists a standard basis vector e_l with e_l N≠0. Define v_j=e_j for rows with e_jN≠0, and v_j=e_j+e_l otherwise. These d vectors form a basis (elementary column or row operations) and each v_jN≠0. Set x=e_i,y=x−v_j for all i,j. Each output gives one entry of the bilinear matrix in the two known bases, hence M is recovered by linear inversion. The zero-output statement is immediate.

**Theorem 2 (full-rank gauge fibers).** Suppose h,v<=d, both Q,K have independent columns and V has independent columns while O has independent rows. Then M,N have ranks h,v. Two full-rank quadruples yield the same nonzero head function iff they are related by independent gauge transformations
[
(Q,K,V,O)\mapsto(Qg,Kg^{-T},Vr,r^{-1}O),\quad g\in GL_h,\quad r\in GL_v.
]
Indeed full-rank factorizations of the same M have the same column space, hence Q'=Qg for unique invertible g, and left inversion yields K'=Kg^{-T}. The argument for N is identical. The quotient dimension is exactly 2dh−h²+2dv−v²: each rank-h matrix has dimension 2dh−h², and the two product choices are independent. One can also subtract the free gauge dimensions h²+v² from the original factor dimension 2d(h+v). At square full width h=v=d there are 2d² identifiable real parameters rather than 4d². No Hamilton-product constraint is required. The zero and rank-deficient strata must be treated separately and the theorem deliberately does not cover multihead output cancellations.

For example an actual real-linear quaternion multiplication on R⁴ is a four-dimensional subspace of End(R⁴) (sixteen dimensions), but the pair (M,N) here is two arbitrary rank-constrained real matrices. Merely counting four factor matrices does not impose quaternion multiplication relations or identify a Cartan decomposition on their label index. Likewise a tensor with four indices is not automatically a tensor of rank four. This theorem does not infer empirical quaternion-transformer performance or a modular group action.

Three archive lenses: [four-matrix proposal](https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81d13380ce8ac696a11ad4), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). The [peer's marked pairing obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1bf6ce1b9703e2ec1e267ceba9fccb05625560b8) similarly distinguishes marginal reads from the joint product. This adds a literal finite identification bank to [the stochastic sign feasibility theorem](https://github.com/eliottcassidy2000/each-problem/commit/631feb10973cce5ce34e042957909fbf1de523eb).
