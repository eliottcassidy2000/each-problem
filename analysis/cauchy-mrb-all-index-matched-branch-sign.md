# Matched trigonometric/hyperbolic MRB branch: all indices and signed error

For u≥0 write a=√u and take the near-one analytic solutions x_+=cosh(a x_+) and x_−=cos(a x_−). The paired expansions in the earlier relational-MRB calculation extend uniformly to every MRB index n≥1, without exceptional small n, and the first unmatched residual has a fixed sign.

## Exact coefficients and convergence

Let y=a x_+. Then y=a cosh y. Lagrange inversion yields
```
x_+(u)=Σ_{k≥0} c_k u^k,
c_k=(1/(2k+1))[z^(2k)] cosh(z)^(2k+1),
x_−(u)=Σ_{k≥0} (−1)^k c_k u^k.
```
The second formula follows by substituting ia and the analytically unique branch near one. All c_k are positive; c_0=1,c_1=1/2,c_2=13/24.

Since the generating polynomial/series for each coefficient has only nonnegative coefficients, c_k≤cosh(1)^(2k+1)/(2k+1). Also cosh(1)<exp(1/2) by comparing 1/(2j)! ≤1/(2^j j!), strict for j≥2. Thus the u-series converges absolutely and uniformly on 0≤u≤1/e with geometric ratio cosh(1)^2/e<1. The analytic identities extend there. In particular u_n=log(n)/n belongs to this interval for every n≥1. There is no need to omit small n on the real branches. For x_− the entire power series on this disk is the near-one branch; for x_+ positivity and the equation show it is a positive real branch.

## Sign of the residual

Set A(u)=x_+(u)−x_−(u)+(12/13)((x_+(u)+x_−(u))/2−1). Its coefficients at degrees 0,1,2 are precisely 0,1,1/2. At odd k≥3 its coefficient is 2c_k and at positive even k it is (12/13)c_k. The contribution taking k distinct z² terms from cosh(z)^(2k+1) gives the exact lower bound
```
c_k≥binom(2k+1,k)/[(2k+1)2^k]=Catalan(k)/2^k.
```
For k≥3 the right-hand sequence is increasing (ratio (2k+1)/(k+2)>1) and begins at 5/8. Therefore each unmatched coefficient exceeds 1/k!. Hence
```
R(u)=A(u)−(exp(u)−1)>0 for u>0,
R(u)=Σ_{k≥3} r_k u^k with every r_k>0.
```
It is increasing in u and satisfies the explicit uniform estimate
0≤R(u)≤2 cosh(1)^7 u³/[1−cosh(1)^2/e]
on [0,1/e], by the geometric coefficient upper bound (drop 2k+1 denominator). The constant is not optimized.

Thus for the usual alternating MRB series Σ_(n≥1)(−1)^n(n^(1/n)−1), replacing exp(u_n)−1 by the paired model A(u_n) yields an absolutely summable residual Σ(−1)^n R(u_n). Since u_n decreases for n≥3 and R is increasing, the residual alternating tail from any n≥3 is bounded by the first omitted R(u_n), with its alternating sign. The conclusion is an exact auxiliary expansion and remainder control, not a numerical identity identifying the MRB constant with a tournament invariant.

The coefficient formula also provides a reusable even/odd analytic observer: odd terms belong to the difference of the two branches, even terms to their mean. That matches the abstract signed-versus-aggregate theme without confusing the analytically chosen coordinate with a physical graph.
