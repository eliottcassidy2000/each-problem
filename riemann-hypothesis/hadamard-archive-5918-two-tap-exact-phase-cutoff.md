# Exact two-tap filter extremum and effective prime-knot cutoffs

This combines [S5918 finite cutoff for three prime-knot families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rh_prime_knots_explicit_cutoff_20261208/README.md), [S5915 signed prime-power cutoff](../riemann-hypothesis/hadamard-archive-5915-mobius-effective-cutoff.md), and [S5916 aligned single-clock fold](../riemann-hypothesis/hadamard-archive-5916-one-rail-aligned-fold.md).

**Conditional results on RH.** Preserve S5918's original four-scale U and improve its threshold for U>.0006√X from 10^13 to 10^11. A different, aligned two-tap filter V₂ has a uniform bound V₂>1/(200√X) for λ≥5/4, X≥10^8, with only one outgoing knot family. At the smaller dilation λ≥23/20, V₂>1/(12000√X) for X≥10^14. The aligned sign's eventual converse is RH (S5916). These are implications on RH, not unconditional prime bounds.

## 1. Exact worst phase with two taps

Write r=λ^-1/2 and normalized spectral response (1−rz)(w+(1−w)z) for |z|=1. With c=Re z, its squared norm is
```
(1+r²−2rc)[1−2w(1−w)(1−c)].
```
The uniform w=1/2 minimizes the second factor for every c and hence minimizes the worst norm over all nonnegative weights. It satisfies the one-boundary inequalities from S5916. Maximizing the quadratic (1+r²−2rc)(1+c)/2 over c∈[−1,1] gives the exact extremum
```
S₂(r) = (1+r)²/(4√r)  if r≥3−2√2;
        1−r otherwise.
```
For the first case the maximizing c=(1−r)²/(4r). The bias is (2/3)(1−r) and the total zero cost is at most C S₂(r) where C<.046192. S₂(r) is increasing for r≥1/3 by differentiation; for r≤1/3 simply use S₂≤1+r≤4/3 and bias≥4/9. For λ≥5/4 use r<.895 and S₂(.895)<.95. Hence uniform leading margin >.026. For λ≥23/20 use r<.93251 and S₂(.93251)<.967: margin >.00032. Both comparisons follow by squaring rational quantities. These are phase-blind bounds after the proper aligned filter, not assumptions about correlations between ordinates.

## 2. Effective errors: keep arithmetic signs

Use E(Y),T(Y) from S5915 in normalized √Y(F(Y)−1/2) form, with signed cube, fifth and seventh credits, and sixth loss ≤Y^(-1/3) in a dilation difference. For base X≥10^8 all k≤7 satisfy X≥2^k, so the uniform explicit formula estimate and its derivation apply. E decreases throughout this range. T decreases above 10^9. On Y∈[10^8,10^9] the exponent bank ends at 29 (since 2^30>10^9), and nonzero Möbius indices k≥10 are exactly 10,11,13,14,15,17,19,21,22,23,26,29. The tail bound can instead use
```
T_short(Y)=log Y Σ_{k in list} Y^(-1/2+1/k).
```
with the corresponding elementary factor 1/k inside each summand, i.e. log(Y)/k from ψ(Y^(1/k))≤Y^(1/k)log(Y)/k. Every such term decreases above 10^8. For larger Y use the old T. The integer replay gives E(10^8)<.004018, T_short(10^8)<.00513, T(10^9)<.005225, so a uniform bound E+T<.009243 for every Y≥10^8. The normalized dilation error at any such X costs at most 2(.009243)+10^(-8/3)<.02065 (drop the favorable cube). Averaging the two aligned terms cannot enlarge this uniform bound. Subtracting from the spectral margin >.026 yields V₂>1/(200√X). At X≥10^14, 2(E+T)+X^(-1/3)<.000233, giving the stated smaller-dilation margin >1/12000.

## 3. Also keep the original three-knot bank, not just its replacement

S5918's prior spectral margin for the original U/√X is >.00308498. Let X0=10^11. At Y≥X0, the same E,T satisfy
2(E(Y)+T(Y))+Y^(-1/3)−.1Y^(-1/6)<.00130.
At Y=X0 the upper error before cube credit is <.002753, and cube credit >.001467. For larger Y, each unfavorable term divided by Y^(-1/6) decreases, so the difference stays below its X0 upper bound. The normalization from G=√Y(F(λY)−F(Y)) to P_λ(Y)/√Y multiplies by λ=5/4; same at each scale c∈{1,4,5,20}. Thus subtract at most .001625 from .00308498; still >.0006. All three physical outgoing prime families are certified at the smaller cutoff. This uses the archive's earlier enclosed phase margin, not a new zero computation.

## 4. Directed integer controls

All numbers in the following replay are scaled upward (except the stated rational lower cube bound, which is verified by integer powers). Log upper bounds 19,21,26,33 and log2>.69 may be verified by the inherited atanh series.
```js
let W=10n**18n,ceil=(a,b)=>(a+b-1n)/b;
function root(e,k,p){let K=2n*BigInt(k),lo=0n,hi=W,num=W**K*10n**BigInt(e*p),den=10n**BigInt(e*k);while(lo<hi){let m=(lo+hi)>>1n;if(m**K*den>=num)hi=m;else lo=m+1n}return lo}
function bounds(e,L,short=false){let E=24n*root(e,1,0);for(let k of [2,3,5,6,7])E+=ceil(BigInt(k)*46192n*root(e,k,1),1000000n);let T=0n;for(let k of short?[10,11,13,14,15,17,19,21,22,23,26,29]:[10,11,12,13,14,15,16,17,18,19])T+=ceil(BigInt(L)*root(e,k,2),BigInt(k));if(!short)T+=ceil(BigInt(L*L*100)*root(e,20,2),20n*69n);return {E,T,pen:2n*(E+T)+root(e,3,1)}}
let a=bounds(8,19,true),b=bounds(9,21),c=bounds(11,26),d=bounds(14,33);
if(a.E>=4018n*10n**12n||a.T>=5130n*10n**12n||b.T>=5225n*10n**12n)throw Error("short tail");
if(2n*9243n*10n**12n+root(8,3,1)>=20650n*10n**12n)throw Error("aligned margin");
if(c.pen>=2753n*10n**12n || 1467n**6n*10n**11n>=10n**30n)throw Error("cube");
if(d.pen>=233n*10n**12n)throw Error("small dilation");
function supBound(a,b,d){ // S2(a/d)<b/d
 if((d+a)**4n>=16n*a*b*b*d)throw Error('sup')}
supBound(895n,950n,1000n);supBound(93251n,96700n,100000n);
if(895n**2n*5n<=4n*1000n**2n||93251n**2n*23n<=20n*100000n**2n)throw Error("r ceiling");
console.log("exact two-tap and cutoff comparisons pass");
```
The two-tap geometry is a precise version of the archived two-angle chord, and mirrors Gauss S130's separation of two-window tests from higher overlapping effects. The three historical lenses are signed Möbius exponent shells, exact outgoing knots, and single-clock alias radial cost. None identifies the finite tournament clocks with actual zeta zeros. No RH theorem is invoked as already settled.
