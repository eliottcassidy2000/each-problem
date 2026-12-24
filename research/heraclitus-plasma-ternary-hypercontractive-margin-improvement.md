# A small explicit improvement to Plasma's ternary convolution exponent from its existing certificate

Status: exact perturbation of the published numerical certificate, conditional on its stated correlation sums and the unchanged analytical machinery (not a rerun of the 43-million-state mass arrays). Source [stopping_times_rates.tex L221–1047](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/stopping_times_rates.tex#L221-L1047) read continuously.

In the source ternary digit law hypercontractivity proof r0=71/59 and its convolution exponent e0=2/r0−1=47/71. We can increase e0 by exactly 1/30000 **without recomputing a single correlation coefficient**, using the slack between the centered norm estimate and the three-point inequality. This improves the admissible high-cell fraction d*=47/142 to d'=47/142+1/60000, and the conditional literal orbit packing exponent from 0.92519668274466 to 0.9251948191769999. The improvement is numerically small but proves the certificate isn't at its exponent limit.

## 1. Three-point stability with an explicit debit

Normalize nonnegative f on three equal points to mean 1 (zero case trivial). Write Z_p=E f^p, V=E(f−1)^2, and G(p)=Z_p^(2/p), with 0<=f<=3. For p∈[6/5,121/100], Jensen gives 1<=Z_p<=3^(p−1). On t≥0 define g(t)=t^p log t, continuously at zero. For t>0,
```
g''(t)=t^(p−2)[p(p−1)log t+2p−1].
```
On 0<t<=1 put y=−log t. Where g'' is positive it is at most exp(0.8y)(1.42−0.24y). The maximum of this latter nonnegative portion is (3/10)exp(56/15)<13. On 1<=t<=3 the second derivative is at most 1.42+1.21*0.21*log3<2. Therefore Taylor's upper remainder at t=1 gives E g(f) <= (13/2)V (the linear term averages to zero); pass to the endpoint zero by continuity.

Differentiate G:
```
G'(p) = -2 Z_p^(2/p) log(Z_p)/p²
       + (2/p) Z_p^(2/p−1) E g(f).
```
The first term is nonpositive, and Z_p^(2/p−1)<=3^0.14<1.17, since p−1<=.21 and 2/p−1<=2/3. Hence G'(p)<=13 V (indeed <=12.675 V). By homogeneity the source inequality G(r0)>=1+0.1925 V implies
```
G(r') >= 1 + [0.1925−13(r0-r')] V,
r'=2/(1+e0+1/30000)=4260000/3540071.
```
The bracket exceeds 0.19215 by exact rational comparison. This argument avoids finding roots of a new huge-degree polynomial.

## 2. Reuse the published centered correlation norm

Use D=3^14, O_h as in the source, q0=71/24, q'=1/(1−e0−1/30000). Let
```
F(e)=D^e ||O||_(1/(1-e))  (counting norm).
```
Since q'>q0, monotonicity of counting norms gives F(e0+1/30000)<=D^(1/30000)F(e0). The published rounded correlation certificate gives F(e0)<0.192001, including the mass correction. The two advertised aggregate integer inequalities are independently verified below. Because log D<16, D^(1/30000)<1.00054 (use e^x<=1/(1−x)), so F(e')<0.19215. The same constant 0.19215 consequently works in the centered estimate AND three-point inequality.

The induction over digit length uses these two inequalities and reverse Minkowski with r' in place of r0 and C*=3^(15(1/r'−1/2)); no other numerical dependence is needed. Young's counting convolution inequality uses 2/r'+1/q'=2. Thus replacement exponent a3'=e0+1/30000.

## 3. Effect on the high-cell bound and on actual orbit packing

In the upper high-cell proof, the adjacent-block budget requires e0/2 in the full-width case. Replace it by e'/2. The partial-width binary case still has the margin log_2(4/3)>e'/2, binary exponent >=4/5>e', and 4 log_2(3)/5−1>0. The group norm, splitting the weight gain equally, remains valid with the new exponent. The same argument consequently provides upper high-cell mass 2^(-ell+o(m)) for ell<=d'M (M=N for literal path packing). This uses the same Subspace-Theorem separation and the other unchanged source lemmas. The numerical claim is not a verification of them or the huge underlying mass arrays.

Apply the [high-residue to orbit packing transfer](https://github.com/eliottcassidy2000/each-problem/commit/0786130c588c0bd3acd8707c16b44dafc619c1e2) with N=floor(m/(1-d')). The affine remainder still has exponent <1. The resulting upper power for distinct states <=Y is
```
1 - (1-H_2(log_3 2))/(1-d') = 0.9251948191769999...
```
The new range is only for the upper bound; the source's lower matching proof has not been extended. The independent two-ended ballot theorem remains distinct.

## Integer checks
```js
const D=3n**14n,S=3506920748531835337849468335n,
      B2=73042271030916448094045n,delta=2947907304n;
if(!(D**47n*S**24n*1000n**71n <192n**71n*2n**(142n*24n)))throw Error("certificate");
if(!((4n*delta*1000000n)**71n*D**47n < B2**71n))throw Error("deficit");
const n=4260000n,d=3540071n;
if(!(5n*n>6n*d && 100n*n<121n*d))throw Error("interval");
if(!(13n*(71n*d-59n*n)*100000n<35n*59n*d))throw Error("debit");
if(!(192001n*100054n<192150n*100000n))throw Error("new norm");
```
All five comparisons passed. They certify the arithmetic from the printed aggregates, not the correctness of the arrays that produced S and delta.

## Scope correction after reading further related work and sparse-values proof
Plasma itself already states the **stronger** distinct-image / orbit-count exponent 0.9082961851... in [Theorem G(1), sparse_values.tex L790–1055](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/sparse_values.tex#L790-L1055), using a twelfth correlation moment and the Subspace Theorem. Thus the high-cell route is a genuine alternative transfer but not an improvement on the full Plasma orbit-count theorem. The strict ternary certificate perturbation improves its distinct high-cell / finite-survival upper exponent. The stronger G proof uses another moment problem and requires a separate optimization. No independent full audit of G has yet been completed.

## Further audit: the lower matching proof also has strict margin
Read the remaining actual source stopping_times_rates.tex L1048–1254, L1453–1516 and L1583–EOF (all chapter text now read). The two lower matches use only the binary replacement estimate (a2>6/7), not the altered ternary exponent. At u=d'/(1-d')=0.4947740803367382..., the two forward margins in the source remain (3/7)(49/50)-u/2=0.1726129598... and (3/7)(49/50+u/2)-u=0.03124893687... >0. The backwards continuation margins are (3/7)(1-4d'/3)-d'/2=0.07392580482... and (3-9d')/7=0.00299668008... >0. The conditions used for cell widths and base lengths remain true since d'<1/3. The same ordered tolerances and binary digit matching proof therefore extend the original *two-sided logarithmic exponent* ranges for the fixed-count continuation and barrier counts to d', and 1/(1-d') respectively, conditional on the unchanged source analytic lemmas. The previous statement that only the upper bound had been extended is superseded by this explicit margin audit. No claim of relative asymptotic error or effective threshold.
