# Joint IID anchor and deficiency clump mark: one quadratic and the mixed moment

In [the IID linear-budget compound law](https://github.com/eliottcassidy2000/each-problem/blob/dfa82c9e54dad1c6dbdfd272465a88736f73acdb/gilbreath/iid-linear-erasure-anchor-compound-poisson-law.md), let N_k Pr(anchor)→μ. Set δ=p−α, u=α(1−p), v=(1−α)p, r=u/v, a=(1−α)(1−p), b=αp. The clump rate is Λ=μδ²/(pv). [Ramanujan's joint declumping](https://github.com/eliottcassidy2000/math/blob/c1b3f1ca47852f50e0a1cff7de050c4596dae829/research/ramanujan_gilbreath_iid_linear_erasure_declumping.md) gives the joint walk law of deficient windows and the old anchored windows. Here is its joint PGF and an exact mixed moment.

Let (D,A) be the deficient-window count and old-anchor count in one limiting clump. For 0<x,z<1, let λ(x,z) be the smaller root of
`x u λ² − [1−x(a+b z)] λ + x v z = 0.`
Then
`E[x^D z^A] = (1−r) λ(x,z)/(1−r λ(x,z)).`
The PGF of the joint total is exp(Λ(E[x^D z^A]−1)). These formulas extend to the closed unit square by continuity.

Use the last unanchored deficient window to orient a typical clump. Looking backwards from this endpoint the slack starts at zero. At each nonnegative slack add weight x, and add z as well if the incoming backward bit is 1. That bit is the predecessor of the **current** old anchor, not of the next backward state. Conditional on the endpoint, the backward process and the forward nonreturn requirement become independent given zero initial slack. At negative slack no mark is paid. The recursion on the nonnegative half-line is therefore
`G_j=x[uG_(j+1)+(a+bz)G_j+vzG_(j−1)]`
with G_(-1)=1−r+rG_0. The polynomial is positive at zero and negative at one in the open unit square, so boundedness forces G_j=G_0 λ^j and G_0=λG_(-1). The independent-block proof for the univariate mark works verbatim: truncating either mark at a fixed backward horizon makes an error O(γ^h) by the uniform deficient-window pair bound. Thus both coordinates use one clump process, not two independent compound Poisson variables.

At (x,z)=(1,1) the smaller root is 1. Implicit differentiation gives λ_x=1/δ, λ_z=p/δ and
`λ_xz = 2up/δ³ + p(1+α)/δ².`
Thus E[D]=v/δ², E[A]=pv/δ², and E[DA] is
`(2r/(1−r)²)·p/δ² + (2up/δ³+p(1+α)/δ²)/(1−r).`
For p=1/2 and α=1/4 the three values are 6, 3 and **39**. The covariance of the limiting *totals* is therefore **13μ** (the compound-Poisson covariance uses the raw clump mixed moment, not the covariance 21 within a clump). The same covariance limit holds before passing to the limiting distribution: the geometric pair bound gives uniform third moments for the deficient count by the same triple-gap split used in [Hardy's scalar calculation](https://github.com/eliottcassidy2000/math/blob/df4162a88674a04d777879f9d1cb575b7f3ffa20/research/gilbreath-iid-linear-erasures-nonpoisson-anchored-count.md), and the anchor count is bounded by the deficient count.

A simple cell in the joint table is P(D=1,A=1)=v(1−r)=δ: from zero slack, the backward walk must immediately go down, paying both marks, and never return. In the fair example this is 1/4, while the anchor-size-one marginal is 2/5. Thus an anchor-size-one clump need not be a one-window clump.

This is an exact IID result, not a claim about prime gaps or an all-depth Gilbreath wall.
