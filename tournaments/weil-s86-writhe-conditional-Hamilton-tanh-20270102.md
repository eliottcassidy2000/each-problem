# Writhe-conditioned Hamilton count: exact Fibonacci-type run compiler and the quadratic limit

AI-assisted continuation of [S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e), actual program, failed final output and broadcast read. The archival Fibonacci reflection signs are reversed: F_{-2k}=-F_{2k}, F_{-(2k+1)}=F_{2k+1}. Writhe is anti-invariant and Hamilton count invariant, but two scalar functions do not span both eigenspaces. The archive's final writhe test also failed from the missing permutations import. The exact conditional mean below is a different, all-order result and quantifies how much this anti-invariant strand reveals about H.

For uniform labeled T on n sites, m=binom(n,2), let X_e=+1 for ascending arc and -1 otherwise, W=sum X_e, D=(m-W)/2. Let h=H/EH, with EH=n!/2^(n-1). For e>=0 let beta_(n,e)=sum_(|F|=e) Fourier coefficients of h(F). Define K_e(d;m)=[v^e](1+v)^(m-d)(1-v)^d (binary Krawtchouk polynomial). Then
```
E[h | D=d] = sum_e beta_(n,e) K_e(d;m)/binom(m,e)
sum_(T:D=d) H(T) = 2^(-(n-1)) sum_e n! beta_(n,e) K_d(e;m).
```
The latter equality follows from binom(m,d)K_e(d;m)=binom(m,e)K_d(e;m), which counts signed pairs of subsets in either order. A literal label-dependent writhe observation is used, not an isomorphism invariant.

## Exact run generating function
Put B_n(x)=sum_e beta_(n,e)x^e. Then as formal power series
```
sum_(n>=0) B_n(x) u^n = 1/(1-tanh(xu)/x).
```
Proof: for each Hamilton permutation weight every consecutive arc by 1+x times its signed orientation, more precisely 1+x*sign(p_(i+1)-p_i). Averaging the product over all permutations equals B_n(x) by the indicator expansion. For a selected subset of consecutive edges, the maximal runs use disjoint vertex sets. Their relative orders are independent and uniform. Their signed expected products are a_l= integral over [0,1]^(l+1) of prod sign(t_(i+1)-t_i). Write Kf(t)=integral_0^1 sign(y-t) f(y)dy. The formal series g(t)=sum_(l>=0)x^l K^l1(t) obeys g=1+xKg, hence g'=-2xg and g(0)+g(1)=2. Thus g(t)=2 exp(-2xt)/(1+exp(-2x)), and sum a_l x^l=integral g=tanh(x)/x. Each maximal selected run of l edges plus its l+1 vertices is one block in an ordered composition of n; singleton blocks have l=0. Unselected edges separate consecutive blocks. The block series is tanh(xu)/x, proving the composition formula. This also yields a_l=0 for odd l and a_(2h)=(-1)^h E_(2h+1)/(2h+1)! (Euler zigzag numbers from the tanh expansion).

First coefficients: beta_(n,0)=1; beta_(n,2)=-(n-2)/3 for n>=3. The sign of beta_(n,2a) is (-1)^a. Exact coefficients n!B_n for n=3,4,5,6: [6,-2], [24,-16], [120,-120,16], [720,-960,272]. For n5 the total H in descending-count groups d=0..10 is [1,32,237,832,1682,2112,1682,832,237,32,1].

## Quantitative asymptotic loss
As n→∞,
```
E[h|W] - 1 =
 -(n-2)/3 * (W^2-m)/(m(m-1)) + O_L2(n^-2).
Var(E[h|W]) = 8/(9n^2) + O(n^-3).
n(E[h|W]-1) -> -(2/3)(chi-square_1-1) in distribution.
```
Proof: K_e(D;m) is the sum of all size-e Walsh monomials. Orthogonal projection onto functions of W averages named Walsh coefficients at each level, so its squared variance at level e equals beta_(n,e)^2/binom(m,e). For e=2a, selected even runs tile uniquely into a disjoint dimers of consecutive edge positions. Each run average has magnitude <=1. Hence |beta_(n,2a)|<=binom(n-1-a,a)<=n^a/a!. For a>=2 and 2a<=n-1,
 beta^2/binom(m,2a) <= ((4n^2)/(m-n+1)^2)^a <= (16/(n-3)^2)^a
using binom(2a,a)<=4^a and m-n+1>=n(n-3)/2. Sum for a>=2 is O(n^-4), giving L2 residual O(n^-2). K_2=(W^2-m)/2, so the leading variance is (n-2)^2/(9 binom(m,2)) and the normalized limit follows from CLT for m independent unbiased signs. This is much smaller than the total H fluctuation variance ~2/n from the exact even-block formula: the coarse marked writhe predicts only a centered-square fluctuation at the next scale. It does not reconstruct a tournament or prove count-realization.

## Independent exact replay
The following JavaScript used BigInt for the group totals; 33867 labeled boards n1..6 and 41 exact writhe-group comparisons:
```js
function fac(n){let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a}
function choose(n,k){if(k<0||k>n)return 0n;return fac(n)/fac(k)/fac(n-k)}
function K(m,d,e){let s=0n;for(let j=0;j<=e;j++)s+=(j%2?-1n:1n)*choose(d,j)*choose(m-d,e-j);return s}
let B=[[1n]],E=[1n,2n,16n,272n,7936n];
for(let n=1;n<=8;n++){
 B[n]=Array(Math.floor((n-1)/2)+1).fill(0n);
 for(let a=0;a<B[n].length;a++)for(let h=0;h<=a;h++){
  let q=n-2*h-1;if(q<0||a-h>=B[q].length)continue;
  B[n][a]+=(h%2?-1n:1n)*E[h]*choose(n,2*h+1)*B[q][a-h]
 }
}
let checks=0,groupchecks=0;
for(let n=1;n<=6;n++){
 let m=n*(n-1)/2,groups=Array(m+1).fill(0n),N=1<<m;
 for(let b=0;b<N;b++){
  let A=Array.from({length:n},()=>Array(n).fill(0)),i0=0,d=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=(b>>i0++)&1;A[i][j]=1-v;A[j][i]=v;d+=v}
  let p=Array.from({length:1<<n},()=>Array(n).fill(0));
  for(let i=0;i<n;i++)p[1<<i][i]=1;
  for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(p[s][i])for(let j=0;j<n;j++)
   if(!(s>>j&1)&&A[i][j])p[s|1<<j][j]+=p[s][i];
  groups[d]+=BigInt(p.at(-1).reduce((x,y)=>x+y,0));checks++
 }
 for(let d=0;d<=m;d++){
  let S=0n;for(let a=0;a<B[n].length;a++)S+=B[n][a]*K(m,2*a,d);
  if(S!==groups[d]*(1n<<BigInt(n-1)))throw Error("group mismatch");groupchecks++
 }
}
if(checks!==33867||groupchecks!==41)throw Error("count");
```
Archive bridges: [even path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [shifted independent basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The peer numerical-succession factorial composition and earlier [all-fugacity Fourier](https://github.com/eliottcassidy2000/each-problem/commit/12eea8c549adb90508c2f8bb6bb65b9268fb58d3) inspired this projection. 
