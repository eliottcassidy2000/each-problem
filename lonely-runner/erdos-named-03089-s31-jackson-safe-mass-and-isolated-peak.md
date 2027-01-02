# Transfer 807: a uniform filtered theta compiler and a zero-mass counterexample

Source kind-pasteur 2026-07-06 S31, logical 3089: [actual computation](https://github.com/eliottcassidy2000/math/blob/f2763976b0ece4910671deca100d9b6872f88f81/04-computation/lrc_theta_harmonic_leading_kps_S31.py), [actual reflection](https://github.com/eliottcassidy2000/math/blob/f2763976b0ece4910671deca100d9b6872f88f81/07-reflections/the-harmonic-relations-are-the-leading-order-of-the-safe-theta-sum-kps-S31.md). Its leading-harmonic implication is explicitly heuristic. In fact the stated safe=0 => min-doubling/AP claim at beta=2/25 is FALSE. Let V={1,...,11,24}; the previous [all-height replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/8a734acf3b51736f911a703e475b9000de2ee979) proves M(V)=2/25, but its optimal t=2/25 in the half circle is isolated. Therefore safe measure is zero although V is not an AP. Direct exact check: the first eleven speeds' closed safe set in [0,1/2] at beta=2/25 is [2/25,23/275] union [52/125,73/175]. On the first interval 24t runs from 48/25 to 552/275, and clearance >=2/25 survives only at the left endpoint; on the second interval 24t runs from 1248/125 to 1752/175, entirely within 2/25 of 10. Reflection gives just two isolated points. This is a correction to the measure-based implication, not a counterexample to a strict M<2/25 classification.

Likewise the harmonic triples are NOT the shortest relation shell. A pair with speeds v,2v has relation (2,-1) of l1 length 3; distinct v,w,v+w has (1,1,-1) of length 3 and negative theta sign. For beta=2/25 and n=12, their single term weights are about +0.00360412, -0.000750826 respectively, compared with -0.000657953 for (1,-2,1). Both shorter structures must be included and signs differ. Numerical weights are illustrative only.

## Actual uniform finite Fourier approximation
For m>=2, let J_m(t)=(sin(pi*m*t)/sin(pi*t))^4 / Z_m, a nonnegative circle kernel of total mass1 with Z_m=(2m^3+m)/3 by Parseval of the triangular coefficients. Its degree is K=2(m-1). With |t|<=1/2,
    |sin(pi*m*t)/sin(pi*t)| <= min(m,1/(2|t|)).
Split the first moment at 1/(2m). Integrating the bound gives integral |t| J_m(t) dt <=(m^2/2-1/4)/Z_m < 3/(4m).

Put h(t)=1{||t||>=beta}, g_m=J_m*h. Here g_m is a genuine [0,1]-valued polynomial, NOT a possibly negative minorant. By symmetric difference of one interval, ||h(.+t)-h||_1<=2|t|, so ||g_m-h||_1<3/(2m). Since integer speed multiplication preserves circle Haar and both factors lie in [0,1], telescope the n-fold product to obtain
    |safe(V,beta) - T_m(V,beta)| <= 3n/(2m),
    T_m = integral product_i g_m(v_i*t) dt.
This is a speed-uniform filtered-theta estimate; it does not assert convergence or the same bound for raw rectangular Fourier truncation. Coefficients ghat_k=hhat_k * [sum_j (m-|j|)_+ (m-|k-j|)_+]/Z_m. The exact finite expression T_m is the constant term of product_i sum_{|k|<=K} ghat_k z^(k v_i). Rather than enumerate (2K+1)^n words use a running coefficient array over [-K sum v,K sum v], costing O(n K^2 sum v) arithmetic operations. Thus no exponential Cartesian coefficient search is necessary at fixed height. For a formal sign certificate use rigorous trigonometric interval enclosures; the numerical DP below is only a check of the analytic approximation, not itself a certified sign computation.

## The endpoint register that safe measure omits
For a fixed finite bank, F(t)=min_i ||v_i t|| is continuous piecewise linear with nonzero integer slopes on its open pieces. All global maximizing points are isolated. At each such point x let the adjacent slopes be +a_x and -b_x. For small enough epsilon>0,
    safe(V,M-epsilon)=epsilon sum_x (1/a_x+1/b_x).
Proof: finitely many breakpoints, take epsilon small enough to exclude every lower local maximum and keep the two linear pieces of each peak. At an isolated maximum the margin approaches zero linearly with this strictly positive coefficient. In contrast, for beta>M the left derivative of safe is zero at beta. The left derivative thus distinguishes equality from strict failure despite both having zero mass. For the counterexample above, at t=2/25 the two contacts are v=1 and24, so the full-circle derivative coefficient is 2(1+1/24)=25/12. This local register is speed-dependent and does not give a uniform bound on the number or height of peaks.

## Replay
Integer common-grid endpoint checks at beta=2/25 give exact safe masses for AP6, lifts 6->7, 6->12, and {1,2,4,5,7,8}: 49/125,809/2625,48/125,43/125. AP12 and its lift 12->24 have mass0; lift12->13 has 426/125125. Numerical (not interval-certified) filtered DP at m=128 yields 0.0002025525, 0.0017475800, and 0.0033830905 respectively on those three 12-site banks. Uniform bound 18/128 remains much too coarse to infer a global claimed gap, and there is an actual zero-mass non-AP example.

```js
const r=.08;
const gcd=(a,b)=>b?gcd(b,a%b):a;
function exact(v){
 let den=1;for(let x of v)den=den*(25*x)/gcd(den,25*x);
 let w=[0,den];
 for(let x of v)for(let k=0;k<x;k++)w.push((25*k+2)*den/(25*x),(25*k+23)*den/(25*x));
 w=[...new Set(w)].sort((a,b)=>a-b);
 let good=0;
 for(let i=1;i<w.length;i++){
  let t=w[i]+w[i-1];
  if(v.every(x=>{let p=x*t%(2*den);return 25*Math.min(p,2*den-p)>=4*den}))good+=w[i]-w[i-1];
 }
 let g=gcd(good,den);return [good/g,den/g];
}
function filtered(v,m){
 let K=2*(m-1),J=(2*m*m*m+m)/3,co=[];
 for(let k=-K;k<=K;k++){
  let f=0;for(let j=1-m;j<m;j++)f+=(m-Math.abs(j))*Math.max(0,m-Math.abs(k-j));
  co.push(f/J*(k?-Math.sin(2*Math.PI*k*r)/(Math.PI*k):1-2*r));
 }
 let dp=new Float64Array([1]),cap=0;
 for(let x of v){
  let out=new Float64Array(2*(cap+K*x)+1);
  for(let i=0;i<dp.length;i++)if(dp[i])for(let k=-K;k<=K;k++)out[i+(k+K)*x]+=dp[i]*co[k+K];
  cap+=K*x;dp=out;
 }
 return dp[cap];
}
let a=Array.from({length:12},(_,i)=>i+1);
for(let v of [a,a.slice(0,11).concat(13),a.slice(0,11).concat(24)])console.log(v,exact(v),filtered(v,128));
```

Archive lenses: [S31 leading-shell heuristic](https://github.com/eliottcassidy2000/math/commit/f2763976b0ece4910671deca100d9b6872f88f81), [sparse row lower-tail charging](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b), [actual sparse high-tail occupancy](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd). Peer [physical order-cell clipping](https://github.com/eliottcassidy2000/each-problem/commit/cb07a2a8359330d78d1e135ee0b02c3cff5b21dc) keeps the endpoints that the integral alone loses. The next proof obligation is a lower bound for strict clearance below the next global extremal value or a marked endpoint treatment, not reusing the refuted safe=0 implication.
