# S248: random binary observers have a Gaussian residual hierarchy symmetry

Source [S248 module proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session248_recursive_symmetry_20261110/modules/PROOF.md), Theorem3 already gives the exact stabilizer-type polynomial and two rigid binary types. We use that recursion, not claim it anew. New: all-depth central limit theorem and density of the residual log-symmetry for a uniformly random binary root neighborhood.

Let n=3^d, G_d the marked ternary hierarchy wreath group, M_d=(n-1)/2, and X_d=log_3 |Stab_Gd(color)| for independent fair binary leaf colors. In the tree recursion
```
X_(d+1)=X_d^(1)+X_d^(2)+X_d^(3)+I_d
```
the children are independent copies and I_d indicates that their three orbit types are identical. I_d is generally NOT independent of the X's. Put p_d=P(I_d=1). If P_d(z)=sum_t z^e(t) over orbit types (source polynomial), orbit probability is 3^(M_d-e(t))/2^n, so
```
p_d=3^(3 M_d)/2^(3n) * P_d(1/27)
    <= (3/4)^n / 3.
```
The inequality uses sum of cubed type probabilities <= maximum probability squared, which is bounded by maximal orbit-size squared. This doubly exponential decay in depth is the reason high-level dependence is harmless.

## Limit and CLT
Set c=sum_(j>=0) p_j/3^(j+1). Then E X_d/3^d -> c (indeed exact partial sums). Let s_d=sqrt(Var(X_d)/3^d). By Minkowski for centered random variables, |s_(d+1)-s_d|<=sqrt(p_d/3^(d+1)), summable. Hence s_d->sigma. The limit is strictly positive: s_1=1/4, and the bound above gives corrections at j=1 at most1/8, j=2 <.031, and sum j>=3 <.004 (first <.002, subsequent ratios<1/2). Thus sigma>.09. This is a proof of nondegeneracy, not reliance on the numerical variance.

As d grows choose a block depth h such that C ln n<=3^h<3C ln n, with constant C>2/ln(4/3). The n/3^h depth-h blocks have independent colors. The probability any higher node has I=1 is bounded by n sum_(j>=h) p_j/3^(j+1)=o(1), by the displayed exponential bound. With probability tending to1, X_d equals the sum of independent X_h on those blocks. Its total variance is n s_h^2~sigma^2 n. Each centered summand is bounded by 3^h=O(ln n)=o(sqrt n), so the triangular-array Lindeberg CLT applies. The difference between centering by the block sum's expectation and c*n is n sum_(j>=h)p_j/3^(j+1)=o(1). By Slutsky,
```
(X_d - c n)/(sigma sqrt(n))  -> Normal(0,1).
```
In particular the surviving marked hierarchy group is typically of order 3^(c n+o_P(n)), even though a deliberately chosen binary observer can make it trivial. Its logarithmic fluctuations have order sqrt(n). Do not infer full automorphism group of the unmarked enlarged tournament.

## Exact arithmetic controls
Generate P_(d+1)(z)=(P_d(z)^3-P_d(z^3))/3+zP_d(z^3), P_0=2, as integer coefficient arrays. For each exponent e weight its coefficient by 3^(M_d-e), obtain exact labelled counts. Check total=2^n, calculate raw moments S1,S2 and cube-probability numerator sum_e coeff_e*3^(3(M_d-e)), all BigInt through d=5.
```
d  E X_d/n          Var X_d/n          p_d
1  .0833333333      .0625              .109375
2  .0954861111      .0576985677083     .00942945480347
3  .0958353502      .0565892314696     .00000655225204
4  .0958354310699   .0565883420947     2.45629e-15
5  .0958354310699   .0565883420947     1.33345e-43
```
Decimals are illustrative evaluations; convergence and nonzero variance proved separately. Explicit tail bounds above permit certified further precision without any Monte Carlo.

## Dictionary
S248's two rigid observer types show exceptional entropy, now contrasted with typical residual charge. S243 reverse-bit physical margin and S61 equivariant-triangle Laplacian populations similarly require named sampling measures. S217 run defect and S245 run entropy distinguish sparse marked constraints from typical operation. Weil S426's Gaussian saddle prefactor and Neményi S149's three-coordinate renewal are distinct asymptotic mechanisms; here independent lower blocks and rare higher meetings yield the Gaussian. Cauchy's S85 sheafification loses relative signs despite preserving local orbit data; here higher mergers have vanishing probability but nonzero small-depth contributions. No Chan-Pak, Rule30 or full tournament rigidity proof.
