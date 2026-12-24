# Opus S322: actual Verblunsky limit and exact quadratic termination coefficient

Archive pass196, final index3907. [THM883 wall coordinates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-883-verblunsky-wall-coordinates.md), [literal source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/verblunsky_wall_coordinates_opus_S322.py), [source output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/verblunsky_wall_coordinates_opus_S322.out), [S321 first-layer weights](https://github.com/eliottcassidy2000/each-problem/commit/a26dd477ca2d0ac0ca61d786acb959800896ef88). Source asked for exact exponent, named empirically ~3.5; actual is **2**. Roots S321 metric cyclotomic sidecar, S127 path inverse, S119 transverse relation transport. Peer Abel finite syzygy rank and KPS autocorrelation families similarly distinguish support from a metric read.

## General shrinking-arc theorem
Let z_1,…,z_m distinct unit-circle points, with disjoint shrinking arcs z_j exp(2πi ε s), s in fixed real intervals [a_j,b_j], widths L_j>0. Normalize arc measure to probability; w_j=L_j/ΣL_j. Let P(z)=∏(z−z_j), and H_k(ε) denote squared norm of the monic orthogonal polynomial of degree k for the shrinking measure. At ε=0, H_{m−1}(0)>0, and
 H_{m−1}(0)=[Σ_j 1/(w_j |P'(z_j)|²)]^{-1}.
Furthermore
 H_m(ε) = (4π²/12) ε² Σ_j w_j |P'(z_j)|² L_j² + o(ε²).
Consequently if α_{m−1}(ε) is the terminal-near Verblunsky coefficient,
 1−|α_{m−1}(ε)| = (π²/6) ε² [Σ_j L_j³ |P'(z_j)|²][Σ_j 1/(L_j |P'(z_j)|²)] + o(ε²).
The limiting modulus is1, and exponent exactly2 because all terms positive finite. If measure symmetric under reflection and limiting constant P(0)=1, terminal α→−1.

### Proof
For the discrete measure, interpolate any polynomial Q of degree≤m−1 in values Q(z_j). Its leading coefficient is Σ Q(z_j)/P'(z_j). Weighted Cauchy-Schwarz minimizes norm squared at monic constraint, giving first formula, equality attained by the corresponding interpolation values.

For ε>0 the minimizing monic degree-m polynomial is P+ε R+O(ε²) in coefficients, with deg R<m. Indeed the moment Gram matrix of degrees≤m−1 is invertible at ε=0 (positive weights on distinct atoms), moments analytic by the arc rescaling, so solving normal equations gives analytic coefficients and limit P. At z_j exp(2πi ε s), expansion is ε[2πi s z_j P'(z_j)+R(z_j)]+O(ε²) uniformly in each fixed s-interval. The leading quadratic norm coefficient is minimized over R; interpolation makes R(z_j) independent free complex choices. The minimizer subtracts the mean of s, leaving variance L_j²/12. For rigor of minimization, any fixed R yields an upper bound by the trial P+εR, while the analytic actual minimizer's R gives a lower bound by the quadratic minimum. Thus exact coefficient. The OPUC monic norm recurrence H_m/H_{m−1}=1−|α_{m−1}|² (also obtained by projecting z times the preceding polynomial against its reversal) gives final expression after dividing by 1+|α|→2. This is a genuine first-order local projection/variance computation, not a fitted log slope.

## Actual AP13 face
For λ=1/14−ε in the first layer, z_p=e^(π i p/7), p∈{1,3,5,9,11,13}; L_p=1/b+1/(14−b), b=p⁻¹ mod14. Actual limiting weights from S321 are (495,143,195,195,143,495)/1666 in increasing p order. The source's harmonic countdown corresponds to *uniform* root weights, not to actual normalized shrinking Lebesgue arcs. For x=2cos(π/7), x³−x²−2x+1=0, the first actual limiting coefficient is exactly
 α_0=(-52x²+352x+247)/1666 ≈.42763454,
since 2cos3π/7=x²−x−1 and 2cos5π/7=2−x². This agrees with the source's *flow* output approaching .4276, not with uniform α_0=1/6. Numerically the actual limiting vector is
 (.42763454,−.02341004,.21361785,−.52966617,.29039510,−1).
All but the terminal coordinate differ; support polynomial is still Φ14. The vector can be obtained exactly in Q(x) from moments and the monic Szegő recurrence.

Here P=Φ14=(z^7+1)/(z+1), so |P'(z_p)|²=49/(2+2cos(πp/7)). Define K as the exact algebraic-times-π² product coefficient in the general theorem with these L and derivative squares. K≈38.304844290809. Thus 1−|α5|~38.30484429 ε². Exact finite moment integrals with double recurrence give coefficient (1+α5)/ε² ≈38.11447,38.24793,38.28603 at ε=.001,.0003,.0001 respectively. The source's own output explicitly has 3.828587e−7 at ε=1e−4 and 3.860057e−9 at ε=1e−5, consistent with quadratic. Its headline conflates the two epsilons and across-regime slope is not the asymptotic exponent.

### Reproducible arithmetic (illustration)
```js
const N=14,ps=[1,3,5,9,11,13];let z=ps.map(p=>{let b=1;while(p*b%N!==1)b++;
 let L=1/b+1/(N-b),G=49/(2+2*Math.cos(Math.PI*p/7));return {p,b,L,G}});
let A=z.reduce((s,q)=>s+q.L**3*q.G,0),B=z.reduce((s,q)=>s+1/(q.L*q.G),0),K=Math.PI**2/6*A*B;
let sum=z.reduce((s,q)=>s+q.L,0),mom=Array.from({length:7},(_,k)=>z.reduce((s,q)=>s+q.L*Math.cos(2*Math.PI*q.p*k/N),0)/sum);
function alphas(m){let P=[1],h=1,as=[];for(let k=0;k<6;k++){
 let a=P.reduce((s,p,i)=>s+p*m[i+1],0)/h;as.push(a);let Qp=[0,...P];for(let j=0;j<=k;j++)Qp[j]-=a*P[k-j];P=Qp;h*=1-a*a
 }return as}
function moments(e){return Array.from({length:7},(_,k)=>!k?1:z.reduce((s,q)=>{let l=q.p/N-e/q.b,r=q.p/N+e/(N-q.b);return s+(Math.sin(2*Math.PI*k*r)-Math.sin(2*Math.PI*k*l))/(2*Math.PI*k)},0)/(e*sum))}
console.log(K,alphas(mom),[.001,.0003,.0001].map(e=>(1+alphas(moments(e))[5])/e**2))
```
The asymptotic theorem is exact and does not depend on the floating checks. This is AP first-layer termination; finite support for a general set or classification of its maximizing locus needs independent proof. No LRC or Blaschke-loop equivalence claimed.
