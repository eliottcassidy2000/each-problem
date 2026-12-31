# An integer floor on the rate of the square signed mean

This is a necessary condition on any successful parameter calibration, not a solution of either signed limit.

Let r(n)=r_3(n). For fixed d,B write f(n)=log(n/r(n))+d log log n−B, E(n)=f(n⁴)−f(n²)²/f(n), and M(n)=n⁻¹Σ_{j=n0}^n E(j) on the positive tail. Suppose the proposed equivalent holds, so f(n)∼C(log n)^t and e(n)=f(n)−C(log n)^t→0. Equivalently, one can suppose both signed means vanish and apply the [dossier's implication](https://github.com/0thernes/erdos-142-frontier-dossier/tree/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion).

**Theorem.** Under that premise,
   
    limsup_{n→∞} n r(n)|M(n)| ≥ 2^(2t−2).

In particular the two signed means cannot both converge to zero with the square mean O(n⁻²). The lower bound is on a limsup and does not obstruct mere convergence.

## 1. Read the curvature down a square tower

Put a=2^t>1 and q(n)=f(n²)/f(n). The identity q(n²)−q(n)=E(n)/f(n²) is exact. Write K=limsup n r(n)|M(n)|; only finite K needs proof. Since r is unbounded and 0≤r(n)−r(n−1)≤1, prefix subtraction gives

    limsup r(n)|E(n)| ≤ 2K.

Now put D(n)=f(n²)−a f(n). Telescoping q along n,n²,n⁴,…, using q→a, gives

    D(n) = −f(n) Σ_{j≥0} E(n^(2^j)) / f(n^(2^(j+1))).

The ratios f(n)/f(n^(2^(j+1))) are O(a^(−j−1)), uniformly for all j≥0 and sufficiently large n, by f(x)∼C(log x)^t. The sum is therefore absolutely convergent and D(n)=O(1/r(n)), using monotonicity of r. The tail j≥1 is O(1/r(n²)). As e(n²)−a e(n)=D(n), a second telescope yields

    e(n) = −Σ_{j≥0} a^(−j−1) D(n^(2^j))
         = E(n)/a² + o(1/r(n)).

Here the terminal term tends to zero and r(n²)/r(n)→∞. The last fact follows, for example, from the [carry-free product inequality](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Product.lean) r(n)^2≤2r(n²).

## 2. The integer count cannot track the smooth model to o(1)

Let G(x)=x(log x)^d exp(−C(log x)^t−B), so e(n)=log(G(n)/r(n)). The [Behrend lower bound (as strengthened by Elkin)](https://arxiv.org/abs/0801.4310) and f(n)∼C(log n)^t give t≤1/2. Consequently G diverges, G(x)/x→0, and G'(x)=(G(x)/x)(1+d/log x−Ct(log x)^(t−1)) is eventually positive and tends to zero. Each large half-integer is crossed between neighboring integer arguments whose G-values differ by o(1). Along an infinite sequence of integer arguments, the distance of G(n) from every integer is therefore at least 1/2−o(1).

Because the previous step gives e(n)=O(1/r(n)), we have G(n)−r(n)=r(n)e(n)+O(1/r(n)). The integer constraint proves limsup r(n)|e(n)|≥1/2. Combining the two steps yields a²/2≤limsup r(n)|E(n)|≤2K, as asserted. If M(n)=O(n⁻²), the same premise gives n r(n)|M(n)|=O(r(n)/n)→0, a contradiction.

The argument concerns the actual integer interval maximum. It does not show that either calibrated mean fails to vanish, nor that the constant in this lower bound is sharp for r_3.
