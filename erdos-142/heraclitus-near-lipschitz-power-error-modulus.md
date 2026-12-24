# Erdős #142: near-Lipschitz modulus of actual power errors and quantitative signed-to-pointwise recovery

24 Dec 2026. Follows [Parmenides's bounded shell variation](https://github.com/eliottcassidy2000/each-problem/commit/9e4839d48d27954832c6bbe091b194d620741611). **Credit:** qualitative multiplicative uniform continuity and signed-to-pointwise equivalence are already proof-checked in Donahue's [Oscillation.lean](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/power_residual/Oscillation.lean) and [Smooth.lean](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean). The former uses two separated copies across a ternary scale. This note obtains an explicit **almost-Lipschitz** modulus using arbitrary product packing and dimension-variable no-carry spheres, and a much sharper quantitative prefix-mean-to-sup estimate. It concerns actual maxima r_k for every fixed k>=3; no d,B with vanishing defects is established.

## 1. Exact arbitrary-length product packing

Write r=r_k, k>=3. For every positive n,m with 2m<=n, put K=floor(n/(2m)). Then
```
r(n) >= r(m) r(K).
```
Take extremal A⊂[0,m), B⊂[0,K) and form {2m b+a}. Every k-term AP in this set must have low digits forming an ordinary AP: for each consecutive triple the low-digit second difference is a multiple of 2m of magnitude at most 2(m−1)<2m, so it vanishes. Absence of nonconstant k-term APs forces these digits all equal. The high digits then form a k-term AP, also constant. Every packed point lies in [0,n). This is the unequal-block extension of the padded digit construction.

Interval partition and monotonicity give r(n+h)−r(n)<=r(h). Combining,
```
0 <= ln r(n+h)−ln r(n) <= ln(1+1/r(floor(n/(2h)))) <= 1/r(floor(n/(2h)))
```
for 1<=h<=n/2. The right-hand side depends only on fractional increment h/n, not on n. Taking the explicit ternary {0,1} digit family gives the old geometric power. We strengthen it below.

## 2. A self-contained dimension-variable sphere bound

For K>=exp(16), let L=ln K, D=ceil sqrt L and m=floor(K^(1/D)/2). In the D-dimensional box [0,m)^D integer points choose a largest sphere of constant sum of squared coordinates. There are at most D(m−1)^2+1<=2Dm² shells, hence a chosen sphere has at least m^(D−2)/(2D) points. A nonconstant vector AP of length three cannot lie on a sphere, because the parallelogram identity makes the midpoint squared norm strictly smaller. Base 2m encoding has no carries in any midpoint equation and embeds this sphere in [0,(2m)^D)⊂[0,K). It is thus 3-AP-free and k-AP-free for k>=3.

For L>=16, K^(1/D)>=4 and m>=K^(1/D)/4. Consequently log of the size is at least
```
L − 2L/D − (D−2) ln4 − ln(2D) >= L−5 sqrt L.
```
(The three subtractions are bounded by 2sqrt L, sqrt L ln4 and sqrt L respectively.) Hence r_k(K)>=K exp(−5sqrt(ln K)). This is a deliberately elementary, non-optimal Behrend-type constant, adequate for explicit modulus; using a sharper known lower bound can further improve it.

For δ=h/n sufficiently small that K=floor(1/(2δ))>=exp(16), we have K>=1/(4δ). Therefore
```
ln r(n+h)−ln r(n) <= 4δ exp(5sqrt(ln(1/δ))).
```
Let f(n)=ln(n/r(n))+d ln ln n−B as in the dossier. The explicit ln terms change by at most (1+d/ln2)δ for n>=2. Thus, uniformly in integer n and 1<=h<=δ n, for sufficiently small δ,
```
|f(n+h)−f(n)| <= C_d δ exp(5sqrt(ln(1/δ))).
```
In particular for every β<1 there is a fixed C_(d,β) giving a Hölder modulus C δ^β. This strengthens the earlier fixed exponent ln2/ln3 from repeated two-copy ternary separation.

## 3. Nonlinear errors and prefix-mean rate

Fix p>=2, fixed d>=0,B. On a sufficiently large tail f>0 and f(n^p)<=M f(n) by the dossier's checked no-carry power bound or Parmenides's direct proof. The derivative of b²/a on 0<=b<=Ma is bounded by M² in a and 2M in b. For δ≤1, ((n+h)/n)^j−1 <= (2^j−1)δ for j=1,p,p². Applying the modulus at those powers and the quotient gradient gives
```
|E_p(n+h)−E_p(n)| <= C_(p,d,B) δ exp(5sqrt(ln(1/δ)))
```
for all sufficiently large n and small δ (absorbing the fixed power multiplier in C). For each β<1, the weaker bound C_(p,d,B,β) δ^β holds.

Define η_N=max absolute signed prefix within [N,2N) divided by N, as in Parmenides. For n in this shell and 1/N<=δ<=δ0≤1/4, choose a consecutive interval of floor(δN) or more points in the shell touching n at one end (one of the two directions always has room; endpoint issue costs at most one site). Every point in this interval differs from n by relative at most δ. The signed interval sum has absolute value <=2Nη_N. Dividing by interval length and comparing every summand with E_p(n) yields
```
sup_(N<=n<2N)|E_p(n)|
 <= 4η_N/δ + C δ exp(5sqrt(ln(1/δ))).
```
The same holds with the full absolute-shell mean A_N in place of η_N (use nonnegative sums). Unlike the partition-and-variation argument, no square-root loss from signed to absolute precedes the sup estimate.

Choosing δ=max(1/N, sqrt(η_N)) when small, with δ0 cap, gives for η_N→0
```
sup |E_p| <= C'[ sqrt(η_N) exp(5sqrt(ln(1/sqrt(η_N))))
                  + N^(-1) exp(5sqrt(ln N)) ],
```
where the first term is set to zero at η=0. In the Hölder formulation choose δ≈η_N^(1/(1+β)) with the same lower/upper caps to give O(η_N^(β/(1+β))+N^(-β)) on the vanishing tail. The nearly square-root recovery rate follows without any absolute-average assumption. This quantitative refinement of the original slow_shift/Cesàro criterion also shows that no relative-scale shrinking spike can hide in a density-zero exceptional set. Ordinary signed means, absolute means, or convergence in density to zero upgrade to pointwise (the qualitative signed theorem is credited above; the stronger quantitative modulus is new). Prime-sampling equivalence from Parmenides then gives pointwise as well.

No assertion about the actual sign or convergence of E_p follows. In particular the fixed d,B needed by [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) remain unknown. The proof does not assume RH or any asymptotic equivalent for r_k.

## Crosswalk

- [S20bd fractional-memory obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4c3e0f858f89f4b5abea681e2d8ae0cd226a32af) distinguishes finite rank from a power tail; here adaptive dimension preserves a nearly linear cardinality rather than a fixed ternary dimension.
- [Sharp T4 prefix tilt](https://github.com/eliottcassidy2000/each-problem/commit/0044253457194020d9e9946c448de91faf7bac06) shows count-balanced strings need named order; here no-carry disallows false progression matches across two differently sized blocks.
- [Plasma explicit separation-box dimension](https://github.com/eliottcassidy2000/each-problem/commit/a7454d74e9a4b57dfd11ff7d302161eecaee2866) varies an actual basis dimension to optimize a finite cost. In this proof D≈sqrt ln K is a free construction parameter; neither use supplies a missing asymptotic by itself.
- [Donahue order_criterion README](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/README.md) explicitly credits its Lean signed mean criterion. No new Lean verification is claimed.
