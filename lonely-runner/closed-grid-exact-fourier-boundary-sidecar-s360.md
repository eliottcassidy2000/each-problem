# S360 transfer: exact Fourier boundary correction for the closed safe array

30 December 2026. **Proved marked quadrature/certificate identity; not an LRC proof.** Source [S360 endpoint formalization](https://github.com/eliottcassidy2000/math/commit/2af4100f3d3982931feb0bfe2ec5dfa558b63932) asks for a nonnegative Fourier/Fejér pressure criterion distinguishing a boundary-only tight board from an all-protected cover. The obstacle is not just Fourier resolution: the ordinary continuous safe indicator vanishes a.e. in both boundary-only and counterexample regimes. This note identifies exactly the missing atomic term in every discrete Fourier coefficient.

Let q=k+1, V positive integer speeds, Q=q·lcm(V). Let S be the closed set where ||v t||≥1/q for all v∈V. Every endpoint is on the Q-grid and 0 is forbidden. Define two literal arrays on Z/Q:

    U_j = 1_S(j/Q),        closed vertex read;
    I_j = 1_S((j+1/2)/Q),  open cell read.

The latter is constant throughout the open cell j and represents continuous S up to measure zero. Since S is closed, I_j=1 implies both U_j=U_(j+1)=1. The exact boundary mark is

    B_j=U_j − (I_(j−1)+I_j)/2 ∈ {0,1/2,1}.

It is 1 on each isolated witness, 1/2 on either end of each nontrivial safe connected interval, and 0 on all other vertices. In particular all marks are nonnegative, and Σ B_j equals the number c of connected components of S, counting isolated points. A grid point which is an endpoint of one forbidden set yet strictly protected has B_j=0, as required.

## 1. Exact integer dilation/shift law

Write μ=|S|=(Σ I_j)/Q. On any refinement grid of size hQ (h≥1 integer), the number of safe sites is

    h Q μ + c.

Indeed an aligned closed interval of length l/Q has h·l+1 points, and an isolated point has one. For a fixed nonzero fractional cell shift α∈(0,1) on that refinement, there are precisely hQμ safe sites: no endpoint atom can be hit, each fully safe open refined cell contributes one. This includes full cover (μ=c=0), boundary-only (μ=0,c>0), positive gap (μ>0). Thus even infinitely many off-grid shifts all report zero in the tight boundary case. Any Lebesgue-integrable kernel tested against the a.e. safe indicator alone must be blind to the same distinction.

## 2. Exact cotangent sidecar on every Fourier mode

Use the positive exponential convention. Define

    D_Q(k) = (1/Q)Σ U_j exp(2π i k j/Q),
    F(k) = ∫_0^1 1_S(t) exp(2π i k t) dt,
    R_Q(k) = Σ B_j exp(2π i k j/Q).

For k not divisible by Q (integer k),

    D_Q(k) = [(πk/Q) cot(πk/Q)] F(k) + R_Q(k)/Q.

At zero use multiplier 1; D_Q(0)=μ+c/Q. At nonzero multiples of Q, D_Q(k)=D_Q(0) by aliasing, whereas F(k)=0 (every open safe cell integrates over an integer number of periods).

Proof: the trapezoid weights T_j=(I_(j−1)+I_j)/2 are exactly the sum of half-weights from each safe open cell incident to j. On one open cell [a,a+1/Q], with θ=2π k/Q, the average of the two endpoint exponentials is the midpoint exponential times cos(θ/2), while Q times the exact integral is the midpoint exponential times sin(θ/2)/(θ/2). Summing cells yields the multiplier. Adding U−T gives the displayed sidecar. In particular the inverse DFT of Q(D_Q(k)−multiplier·F(k)), k=0,...,Q−1, recovers the **entire marked boundary distribution** B, not just its mass. When Q is even the Nyquist mode k=Q/2 is purely boundary, because the cotangent is zero. This is an exact statement but that particular signed mode can cancel and is not a positivity test.

For a shifted grid α∈(0,1) the normalized sample coefficient is

    D_Q^α(k)=exp(2π i k(α−1/2)/Q) · [(πk/Q)/sin(πk/Q)] F(k)

for k not divisible by Q. Thus the two one-sided grid limits, averaged, give precisely the trapezoid term; the closed-grid surplus is R_Q/Q. The boundary read can alternatively be recovered pointwise by subtracting the mean of the two adjacent open-cell reads; no continuous kernel, no matter how narrow, recovers an isolated atom from the a.e. indicator without this sidecar.

This is the finite pressure obstruction requested by S360: a proof using continuous safe mass alone cannot rule out full open cover by distinguishing it from an already known tight skeleton. One needs a closed-endpoint weight, an equivalent one-sided threshold perturbation, or genuinely new inequalities forcing positive mass in the non-tight case.

## 3. Replay

All 720 primitive sets of k=2..4 distinct positive speeds up to 12, totaling 1,092,745 base cells. Exact integer replay of h=2,3 refined counts and B_j; four tight boards and 716 positive-gap boards. Fourier identities were checked numerically at five nonzero sample modes per board, 3,600 comparisons; the identity itself is the algebraic cell proof above. No floating inference about LRC.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function comb(n,k,s=1,a=[]){if(!k)return[a];let r=[];for(let j=s;j<=n-k+1;j++)r.push(...comb(n,k-1,j+1,[...a,j]));return r}
let sets=0,cells=0,fourier=0,tight=0,pos=0;
for(let k=2;k<=4;k++)for(let V of comb(12,k)){
 if(V.reduce(gcd)!==1)continue;
 let q=k+1,Q=q*V.reduce(lcm),U=Array(Q),I=Array(Q),B2=Array(Q);
 function safe(j,D){return V.every(v=>{let r=j*v%D;return q*Math.min(r,D-r)>=D})}
 for(let j=0;j<Q;j++){U[j]=+safe(j,Q);I[j]=+safe(2*j+1,2*Q)}
 for(let j=0;j<Q;j++){B2[j]=2*U[j]-I[j]-I[(j+Q-1)%Q];if(B2[j]<0||B2[j]>2)throw Error("B")}
 let C=I.reduce((a,b)=>a+b,0),c=B2.reduce((a,b)=>a+b,0)/2;
 for(let h of [2,3]){let count=0;for(let j=0;j<h*Q;j++)count+=safe(j,h*Q);if(count!==h*C+c)throw Error("dilation")}
 for(let k of [1,2,3,Math.floor(Q/2),Q-1]){
  if(!k||k>=Q)continue;
  let ur=0,ui=0,br=0,bi=0,fr=0,fi=0,t=2*Math.PI*k/Q;
  for(let j=0;j<Q;j++){let a=Math.cos(t*j),b=Math.sin(t*j);
   ur+=U[j]*a;ui+=U[j]*b;br+=B2[j]*a/2;bi+=B2[j]*b/2;
   if(I[j]){fr+=(Math.sin(t*(j+1))-b)/t;fi+=(a-Math.cos(t*(j+1)))/t}}
  let z=t/2/Math.tan(t/2);
  if(Math.abs(ur-z*fr-br)>1e-6||Math.abs(ui-z*fi-bi)>1e-6)throw Error("Fourier");
  fourier++;
 }
 sets++;cells+=Q;if(C)pos++;else if(c)tight++;
}
if(JSON.stringify([sets,cells,fourier,tight,pos])!==JSON.stringify([720,1092745,3600,4,716]))throw Error("census");
```

Three archive lenses: [critical-carry cubic upper bound](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euclid-principia-critical-carry-cubic-upper-15.md) separates trapezoid correction from bulk integral (here correction exact, not a smoothness error); [Buffon projection inversion](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/buffon_deep_s199.py) shows why an orientation/phase register must be retained; [Pell joint phase collisions](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-erdos367-pell-joint-limit-and-phase-collisions.md) separates lattice Riemann sum from boundary multiplicities. Littlewood's recent [covering-depth entropy counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/7d8572242a1cb7ccf6abc75ca180a03f2e13eab5) is a complementary warning: a global bulk entropy cannot replace physical zero-cell or boundary marks. No claim that nonzero pressure follows for all speed sets.
