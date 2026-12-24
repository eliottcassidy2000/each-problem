# S191 extension: exact overlap cubic law and logarithmic-time OU limit of Hamilton-path growth

**Status: proved for the nested independent fair-orientation tournament model.** Uses S191 [random growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/random_growth/PROOF.md) and its inherited even-forest Walsh decomposition and telescoping tail. The external standard martingale functional CLT is credited to [Whitt's proof survey](https://arxiv.org/abs/0712.1929). No new one-order CLT priority claim, no deterministic Chan–Pak, and no claim of independent nested sizes. Source S191 also gives the 17-dimensional two-apex continuation bank, interval-chain deletion minima and count-neutral SCC extension. Here we study the full random-size process rather than those exceptional deterministic families.

## 1. Exact two-view overlap

Let an infinite set of named vertices have independent fair signs on unordered pairs. For any finite A, let kappa_A=H(T[A])/(|A|!/2^(|A|-1)). Write (n)_s=n(n-1)...(n-s+1). S191 decomposes kappa_A=1+sum_j F_(A,j)/(n)_(2j), where F_(A,j) sums the signed Walsh monomials of even path forests with 2j edges and coefficient 2^r for r components, independent of the ambient order. Orientations use one common named edge basis. The variance of layer j is

    T_(n,j) = 1/(n)_(2j) sum_r 2^r C(j-1,r-1) C(n-2j,r).

For two sets A,B of sizes m,n and intersection k,

    Cov(kappa_A,kappa_B)
      = sum_(1<=j<k/2) T_(k,j) (k)_(2j)^2 / ((m)_(2j)(n)_(2j)).

(The upper bound 2j<k ensures room for at least one component.) Proof: only identical Walsh supports in the intersection survive; all others are orthogonal even when edges of the two boards overlap. Thus this is exact for arbitrary set shape and overlap and nonnegative. If k<3 the covariance is zero. The leading term is 2k(k-1)(k-2)/(m(m-1)n(n-1)). When m,n,k all grow proportionally to N, the other terms are O(N^-2) by the S191 telescoping bound applied to the intersection. Hence covariance of sqrt(m)(kappa_A-1), sqrt(n)(kappa_B-1) tends to 2*(k/sqrt(mn))^3 in proportional regimes. Not merely overlap of vertices or edges: the first visible statistic is a two-edge wedge on three vertices.

For A subset B, conditional expectation given the named smaller board is obtained by retaining precisely its old Walsh supports:

    E[kappa_B|T[A]] = 1+sum_j (m)_(2j)/(n)_(2j) * layer_j(kappa_A).

This is an optimal mean-square predictor, not an arbitrary extrapolating decoder. Its explained variance is sum_j T_(m,j)*((m)_(2j)/(n)_(2j))². At fixed m/n -> t in (0,1], the explained fraction tends to t³; the remaining fraction is 1-t³. The exact layer multipliers are different, so the scalar kappa_A is not asserted sufficient. Under a uniformly random m-subset A of fixed B, the reverse conditional mean has each forest component-r contribution attenuated by (m-2j)_r/(n-2j)_r (zero if too few positions). Proof: forest support occupies exactly 2j+r vertices; its inclusion probability is (m)_(2j+r)/(n)_(2j+r), which is multiplied by (n)_(2j)/(m)_(2j). This gives the two distinct physical transport directions.

## 2. Martingale score register

For the nested boards on [n], write d_i their signed scores, and define

    M_n=n(n-1)-sum_i d_i² = (n)_2 Q_n,

with Q_n the S191 degree-two layer. Add vertex n+1. Let Y_i=sign(i -> n+1) be fresh independent fair signs. Then new scores are d_i+Y_i, and at n+1 the score is -sum_i Y_i. Algebra gives

    D_n=M_(n+1)-M_n=-2 sum_i d_i Y_i -2 sum_(i<j) Y_i Y_j,
    E[D_n | F_n]=0,
    E[D_n² | F_n]=4 sum_i d_i² +4 C(n,2)
                  =6n(n-1)-4 M_n.

Here F_n is the named old-arc filtration. Thus M_n is a real martingale, not merely an asymptotic approximation. E M_n²=2n(n-1)(n-2) follows either from the source variance or summing the conditional variances. For T fixed, N^-3 sum_(n<NT) E[D_n²|F_n] -> 2T³ uniformly on compact T intervals in L1: deterministic sum is a Riemann sum, error bounded by 4N^-3 sum_(n<NT) E|M_n|=O_T(N^-1/2).

For the Lindeberg condition, split D into linear and quadratic parts. The conditional fourth moment of the linear part is at most 48(sum_i d_i²)^2, and the quadratic part has fourth moment at most 15 times its squared variance by S191's Gaussian replacement lemma. E(sum d_i²)^2=O(n⁴) because sum d_i²=n(n-1)-M_n and E M_n²=O(n³). Using (x+y)^4<=8(x^4+y^4) in absolute values gives E D_n^4=O(n⁴). Consequently sum_(n<NT) E[(D_n/N^(3/2))² 1_{|D_n|>eps N^(3/2)}] <= eps^-2 N^-6 sum E D_n⁴=O_T,eps(N^-1). This also bounds the conditional Lindeberg sum in probability.

Apply the standard martingale invariance principle with deterministic continuous limiting predictable variance 2t³ (equivalently time-change t to t^(1/3) to obtain a linear bracket). In Skorokhod J1 on every compact interval,

    M_floor(Nt)/N^(3/2) => sqrt(2) B(t³),

where B is standard Brownian motion. All covariance entries and clock exponent derive from actual vertex arrivals, not independent random redraws.

## 3. Uniform control of the entire Hamilton count, not just its quadratic proxy

Fix 0<a<b. The higher layers are uniformly negligible after sqrt(N) on [aN,bN]. For j=2, F_(n,2) is a martingale: newly introduced monomials all contain a fresh edge and have conditional mean zero. Its variance at floor(bN) is (n)_4² T_(n,2)=O_b(N⁶). Doob L2 maximal inequality gives

    E[max_(aN<=n<=bN) |sqrt(N) F_(n,2)/(n)_4|²]=O_(a,b)(1/N).

For j>=3 their total at each n has variance <=2³/(3!(n)_3)=O_a(N^-3) by the S191 tail. A union bound over O(N) sizes and Chebyshev at eps/sqrt(N) is O_(a,b,eps)(1/N). Thus the entire higher layer is uniformly o_P(N^-1/2). The same two estimates sum over dyadic windows N=2^l, so Borel–Cantelli even gives sqrt(n) R_n->0 almost surely under the nested coupling. This last assertion uses nestedness only for the fourth-degree maximal inequality; it is stronger than the original marginal-only almost-sure rate for this remainder.

Dividing by (n)_2 and using the continuous mapping theorem now yields the whole-process limit:

    sqrt(floor(Nt)) (kappa_floor(Nt)-1)
       => sqrt(2) B(t³)/t^(3/2)      on [a,b].

Taking t=e^s gives a stationary centered Gaussian Ornstein–Uhlenbeck process on every finite logarithmic-size window, with covariance 2 exp(-3|s-r|/2). Equivalently its SDE is dY=-(3/2)Y ds+sqrt(6)dW_s. The variance 2 agrees with S191, but the new correlation and time scale are intrinsic to one infinite random tournament. Independent uniform boards across sizes would not share this process. A doubling of the order retains only 1/8 of the predicted variance and correlation 2^(-3/2), linking the prior 1/8-wedge information motif quantitatively, not by a claimed number-theoretic implication.

## 4. Crosswalk and finite checks

- S105 named r-star refresh eigenfunctions: time-resampling and growing-size OU have different clocks; the latter is a triple-support law.
- S130 exact overlapping blue-window correlation: here overlap is actual common vertex subset and the leading shared support is a three-vertex wedge, rather than a reflected arc bank.
- S165 n^(2/3) Plancherel rank transition: the finite-rank observer and asymptotic regime should be distinguished; here explicit L2 truncation justifies an actual process limit.
- Hadamard S6007, commit fb066e4aad04101156ca2c9c9810912ec691adbd, critical angular blur has a related Gaussian comparison scale but different process. The OU law can price sequential versus independent reads; no arithmetic RH transfer is asserted.
- S191 two-apex transfer and neutral extension demonstrate why such uniform random growth gives no cofinite Hamilton-count construction: the special low-height arithmetic targets are highly atypical.

All 35027 checks below use literal labeled orientation enumeration, subset DP Hamilton counts on overlapping induced boards and exact conditional increment means/variances through order six. Covariance numerical comparison uses tolerance 1e-10 on rational values; identities are proved above. No simulation is used as proof.
```json
[
 {
  "N": 3,
  "boards": 8,
  "overlapCases": 4,
  "conditionalRows": 2,
  "examples": [
   {
    "m": 2,
    "n": 3,
    "k": 2,
    "cov": 0
   }
  ]
 },
 {
  "N": 4,
  "boards": 64,
  "overlapCases": 10,
  "conditionalRows": 8,
  "examples": [
   {
    "m": 3,
    "n": 4,
    "k": 3,
    "cov": 0.16666666666666666
   }
  ]
 },
 {
  "N": 5,
  "boards": 1024,
  "overlapCases": 19,
  "conditionalRows": 64,
  "examples": [
   {
    "m": 4,
    "n": 5,
    "k": 4,
    "cov": 0.2
   }
  ]
 },
 {
  "N": 6,
  "boards": 32768,
  "overlapCases": 32,
  "conditionalRows": 1024,
  "examples": [
   {
    "m": 5,
    "n": 6,
    "k": 5,
    "cov": 0.20555555555555557
   }
  ]
 }
]
```
Standalone JS replay wrapped in a function:
```js
const fac=n=>n<=1?1:n*fac(n-1),fall=(n,r)=>r>n?0:fac(n)/fac(n-r),C=(n,r)=>r<0||r>n?0:fall(n,r)/fac(r);
function layer(n,j){let z=0;for(let r=1;r<=Math.min(j,n-2*j);r++)z+=2**r*C(j-1,r-1)*C(n-2*j,r);return z/fall(n,2*j)}
function pred(m,n,k){let s=0;for(let j=1;2*j<k;j++)s+=layer(k,j)*fall(k,2*j)**2/(fall(m,2*j)*fall(n,2*j));return s}
function stats(A,v){const n=v.length,L=1<<n,dp=Array.from({length:L},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<L;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[v[i]][v[j]]===1)dp[s|1<<j][j]+=dp[s][i];let H=dp[L-1].reduce((a,b)=>a+b,0);let d=v.map(i=>v.reduce((s,j)=>s+A[i][j],0));return {H,M:n*(n-1)-d.reduce((s,x)=>s+x*x,0),d}}
let receipts=[],checks=0;for(let N=3;N<=6;N++){let E=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)E.push([i,j]);let cases=[];for(let m=2;m<=N;m++)for(let n=m;n<=N;n++)for(let k=Math.max(0,m+n-N);k<=m;k++)cases.push({m,n,k,A:Array.from({length:m},(_,i)=>i),B:[...Array.from({length:k},(_,i)=>i),...Array.from({length:n-k},(_,i)=>m+i)],sum:0});
let full=Array.from({length:N},(_,i)=>i),old=full.slice(0,-1),V=Array.from({length:1<<((N-1)*(N-2)/2)},()=>[0,0,0,0]);for(let mask=0;mask<1<<E.length;mask++){let A=Array.from({length:N},()=>Array(N).fill(0));let oldMask=0,at=0;for(let e=0;e<E.length;e++){let [i,j]=E[e],s=(mask>>e&1)?1:-1;A[i][j]=s;A[j][i]=-s;if(j<N-1){if(s===1)oldMask|=1<<at;at++}}let cache=new Map();function get(v){let a=v.join(",");if(!cache.has(a))cache.set(a,stats(A,v));return cache.get(a)}
for(let c of cases)c.sum+=get(c.A).H*get(c.B).H;let x=get(old),y=get(full),D=y.M-x.M,Y=old.map(i=>A[i][N-1]);let calc=-2*x.d.reduce((s,d,i)=>s+d*Y[i],0);for(let i=0;i<Y.length;i++)for(let j=i+1;j<Y.length;j++)calc-=2*Y[i]*Y[j];if(calc!==D)throw Error("increment");let row=V[oldMask];row[0]+=D;row[1]+=D*D;row[2]++;row[3]=6*(N-1)*(N-2)-4*x.M;checks++}
for(let z of V){if(z[0]||z[1]!==z[2]*z[3])throw Error("conditional variance");checks++}for(let c of cases){let got=c.sum/(2**E.length*(fac(c.m)/2**(c.m-1))*(fac(c.n)/2**(c.n-1)))-1;if(Math.abs(got-pred(c.m,c.n,c.k))>1e-10)throw Error("covariance");checks++}receipts.push({N,boards:2**E.length,overlapCases:cases.length,conditionalRows:V.length,examples:cases.filter(c=>c.m===N-1&&c.n===N).map(c=>({m:c.m,n:c.n,k:c.k,cov:pred(c.m,c.n,c.k)}))})}
return {checks,receipts}
```
