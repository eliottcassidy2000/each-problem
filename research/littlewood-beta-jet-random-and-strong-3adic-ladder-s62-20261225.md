# Transfer S62: exact 2–3 beta jets, random sign reversal, and a strong tournament 3-adic ladder

Source [KPS March 13 S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), index 219/raw 220, transfer 483. Let P_T(x)=Σ α_k x^k count vertex-disjoint packs of named directed odd cycles. The established odd-cycle identity H(T)=P_T(2) motivates the archived "beta" expansion P_T(y−1)=Σ b_j y^j. Its three-term truncation works through 8 vertices, not beyond: a 3-pack needs nine. The Euler sign is reduced Euler characteristic = −P_T(−1), not P_T(−1)−1. The exact all-orders marked formula is
```
b_j = Σ_{j-cycle packs C} P_(T−V(C))(−1).
```
Both sides weight each k-pack by (−1)^(k−j) binom(k,j), so this is a complement Euler ledger extending the [exact insertion marginal](https://github.com/eliottcassidy2000/each-problem/commit/f65e1f38c45d53d3f6b2a1155674e19ba8419e63). The archive's ratio binom(n−3,3)/8 is the expected number of disjoint pairs of *triangles* divided by expected number of triangles in a uniform random tournament; it is not the ratio for all odd cycles and cannot predict sign of the full derivative.

## Exact expectation and eventual parity oscillation

For uniform independent fair orientations, write E_n(x)=E[P_T(x)]. Count an unordered pack as a permutation with odd cycles of length≥3 and with singleton fixed points as unused vertices. Every pack of total occupied size s has probability 2^(−s). The exponential formula gives
```
Σ E_n(x) z^n/n! =
  exp(z+x Σ_{l≥3 odd}(z/2)^l/l)
  = exp((1−x/2)z)*((1+z/2)/(1−z/2))^(x/2).
```
With t=z/2 and x=−1+y define Z_n(y)=2^n E_n(y−1). Differentiating the rescaled series in t gives the exact recurrence
```
Z_(n+1) = 2 Z_n + n(n−1) Z_(n−1) + n(n−1)(y−3) Z_(n−2)
Z_0=1, Z_1=2, Z_2=4.
```
In particular E_n(2)=n!/2^(n−1) for n≥1, since at x=2 the series becomes (1+t)/(1−t).

For fixed j≥0 there is the explicit asymptotic
```
E[b_j] / (n! 2^(−n)) =
 (-1)^(n+j) e^(−3) sqrt(2/π) * n^(−1/2)
       (log n)^j / (2^j j!) * [1+O_j(1/log n)]    (j≥1);
E[b_0] / (n! 2^(−n)) =
 (-1)^n e^(−3) sqrt(2/π) * n^(−1/2) * [1+O(1/n)].
```
Proof: the rescaled generating function is e^((3−y)t)(1+t)^((−1+y)/2)(1−t)^((1−y)/2). At t=−1 the leading singular term is e^(−3+y) 2^((1−y)/2)(1+t)^((−1+y)/2); at t=+1 the exponent is (1−y)/2. Uniformly for complex |y|≤1/4, binomial coefficient asymptotics and the two-singularity transfer yield
```
[t^n] F(t,y)=
 (-1)^n e^(−3+y)2^((1−y)/2) n^((−1−y)/2)/Γ((1−y)/2)
 + O(n^(−11/8)).
```
For clarity the transfer bound can be obtained by deforming the Cauchy contour into slits at ±1, to distance 1/n: subtract the leading term at −1, then both remaining local nonanalytic terms have real exponent at least 3/8. Analytic local terms extend across the cut and do not contribute a jump; along a cut at distance s the remaining bound is O(s^(3/8)), with integral O(n^(−11/8)) from |t|^(−n−1). The small arcs have the same order and the rest of the contour is exponentially small. The exact leading binomial coefficients have uniform relative O(1/n) by the gamma ratio. Extract coefficient y^j by fixed-radius Cauchy; differentiating exp(−y log n/2) gives the displayed log powers. At y=0 use the sharper 1/2 exponent instead of 3/8. Thus the expectation of the *true* first beta jet eventually alternates, positive on odd n and negative on even n, contradicting permanent sign reversal in the archived truncated expression. This is an expectation, not a typical sign or concentration assertion.

Exact integer recurrence sweep through n=2000, j=0..8: last nonmatching sign (including zero, beginning n≥3j) is respectively 106,61,37,78,123,170,219,266,315. These are finite last discrepancies in the checked range, not certified minimal eventual thresholds. For b1 the exact expectation at n=12 is −17985024/2^12, while at n=11 it is +828288/2^11. The asymptotic explains why extrapolating even this actual mean from a small window is unsafe.

## Strong physical family with exact beta sign cutoffs and arbitrary 3-adic depth

Take A to be the ordinal sum of r directed triangles and t transitive singleton blocks, r≥1,t≥0. Add two new endpoints a,b with a→A→b→a. The board is strong: each base site is on a directed cycle through a,b. Every noninternal odd cycle uses both endpoints and is a directed path through an odd-size subset of A. Such a path has a unique block order. On one triangle, if choosing zero, one, two or three vertices, its length-marked polynomial for the path and residual pack is respectively (1+x),3z,3z²,3z³. On a singleton it is 1+z. Therefore
```
P_(r,t)(x)=(1+x)^r + x/2 * [2^t(x+10)^r − 1[t=0](x−2)^r].
```
This keeps the two endpoints physically named; it is not a generic packing model. At x=2 the exact H is 3^r(1+2^(t+2r)). Hence v3(H)=r for t even, and v3(H)=r+1+v3(t+2r) for t odd (the elementary odd-exponent LTE at 3, or direct binomial lifting). In particular strong boards have arbitrarily deep exact divisibility by 3, and all depths r≥1 are realized by t=0. There is no claim of general Hamilton-count coverage.

At topology point y=0,
```
P_(r,t)(y−1)=y^r+(y−1)/2*[2^t(y+9)^r − 1[t=0](y−3)^r].
```
For t≥1 and j<r, b_j=2^(t−1)9^(r−j)[9 binom(r,j−1)−binom(r,j)], taking out-of-range binomials zero. Therefore v3(b_j)≥2(r−j), and every low jet term 3^j b_j (j<r) is divisible by 3^(r+1). This is an actual valuation filtration on a strong family, not the archive's analogy of a base-three digit system (the b_j themselves need not be nonnegative or smaller than three).
For t≥1 and r≥2, b1=2^(t−1)9^(r−1)(9−r): its sign transitions *exactly at r=9*, where it vanishes. For t=0, r≥2,
```
b1=[9^(r−1)(9−r)+(−3)^(r−1)(3+r)]/2,
```
positive through r=9, negative from r=10. The r=1 extra derivative from y^r is +1. Consequently for every n≥32 there exist strong n-vertex boards with both β1>0 and β1<0 (take r=1, or r=10 and t=n−32), and zero is realized for every n≥30 by r=9,t=n−29≥1. This disproves a universal size-only sign law. It is not a probability statement for regular or random tournaments.

## Replay

12 exact physical named-support DP tests r=1..4,t=0..2 through order16, including P_(2,0)=1+50x+13x², P_(3,0)=1+507x+147x²+19x³, P_(4,0)=1+4996x+2022x²+292x³+25x⁴.
```js
function obs(N,K){let rows=[[1n,...Array(K).fill(0n)],[2n,...Array(K).fill(0n)],[4n,...Array(K).fill(0n)]];for(let n=2;n<N;n++){let h=BigInt(n*(n-1)),r=Array.from({length:K+1},(_,j)=>2n*rows[n][j]+h*(rows[n-1][j]-3n*rows[n-2][j]+(j?rows[n-2][j-1]:0n)));rows.push(r)}return rows}
let R=obs(2000,8);let bad=[];for(let j=0;j<=8;j++){let a=[];for(let n=3*j;n<R.length;n++){let sign=(n+j)%2?-1n:1n;if(R[n][j]*sign<=0n)a.push(n)}bad.push([j,a.slice(-15),a.length])}console.log(bad);
console.log(R.slice(0,22).map((r,n)=>[n,...r.slice(0,4).map(String)]))
function packed12(n,S){let adj=S,NN=1<<n,c=new Float64Array(NN);for(let root=0;root<n-2;root++){let m=n-root-1,N=1<<m,dp=new Float64Array(N*m),shift=root+1,am=adj.map(x=>x>>shift);let pop=new Uint8Array(N);for(let a=1;a<N;a++)pop[a]=pop[a>>1]+(a&1);for(let j=0;j<m;j++)if(am[root]>>j&1)dp[(1<<j)*m+j]=1;for(let mask=1;mask<N;mask++){let row=mask*m,ends=mask;while(ends){let b=ends&-ends;ends^=b;let j=31-Math.clz32(b),x=dp[row+j];if(!x)continue;if(pop[mask]>=2&&pop[mask]%2===0&&(adj[j+shift]>>root&1))c[(mask<<shift)|(1<<root)]+=x;let cand=am[j+shift]&~mask;while(cand){let k=cand&-cand;cand^=k;let v=31-Math.clz32(k);dp[(mask|k)*m+v]+=x}}}}let z=c.slice(),a1=0,a2=0,bylen={};for(let m=0;m<NN;m++){a1+=c[m];if(c[m]){let k=0;for(let x=m;x;x&=x-1)k++;bylen[k]=(bylen[k]||0)+c[m]}}for(let j=0;j<n;j++)for(let m=0;m<NN;m++)if(m>>j&1)z[m]+=z[m^(1<<j)];for(let m=0;m<NN;m++)a2+=c[m]*z[(NN-1)^m];return {a1,a2:a2/2,bylen,c:Array.from(c)}}
function fullPack(n,S){let c=Float64Array.from(packed12(n,S).c),N=1<<n,pop=new Uint8Array(N);for(let i=1;i<N;i++)pop[i]=pop[i>>1]+(i&1);let P=c,alpha=[1,c.reduce((a,b)=>a+b,0)];for(let k=2;k<=Math.floor(n/3);k++){let Q=new Float64Array(N),ans=0;for(let U=1;U<N;U++){let size=pop[U];if(size<3*k||(size-k)%2)continue;let least=U&-U,rest=U^least,sum=0,max=size-3*(k-1);for(let s=rest;s;s=(s-1)&rest){let m=s|least,ps=pop[m];if(ps<3||ps>max||!(ps&1)||!c[m])continue;sum+=c[m]*P[U^m]}Q[U]=sum;ans+=sum}alpha.push(ans);P=Q}return alpha}

function board(r,t){let n=3*r+t+2,A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let flip=(i===0&&j===n-1)||(i>0&&i<=3*r&&j<=3*r&&Math.floor((i-1)/3)===Math.floor((j-1)/3)&&j-i===2);if(flip)A[j]|=1<<i;else A[i]|=1<<j}return A}
function build(r,t){let P=[1],f=[1],g=[1];function mul(A,B){let z=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)z[i+j]+=A[i]*B[j];return z}for(let j=0;j<r;j++){P=mul(P,[1,1]);f=mul(f,[10,1]);g=mul(g,[-2,1])}P.push(0);for(let k=0;k<=r;k++)P[k+1]+=(2**t*f[k]-(t?0:g[k]))/2;return P}
for(let r=1;r<=4;r++)for(let t=0;t<=2;t++){let n=3*r+t+2,P=fullPack(n,board(r,t)),Q=build(r,t);while(Q.at(-1)===0)Q.pop();while(P.at(-1)===0)P.pop();if(P.join()!=Q.join())throw Error([r,t,P,Q]);console.log([r,t,P])}
```

Three archive lenses: [the KPS beta basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) becomes exact complement arithmetic; [Prouhet cyclotomic norm lift depth](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/research/prouhet-cyclotomic-norms-exact-witt-lift-depth.md) separates the depth of a nonzero residue from its support count; [harmonic simplex two-depth inverse](https://github.com/eliottcassidy2000/math/blob/acceb9c0adfd18045b81919f723c6ad12694285a/05-knowledge/results/harmonic_simplex_shell_density_two_depth_inverse_20261210.md) keeps the boundary contribution before inferring density. The peer's [bounded-gap private-prime family](https://github.com/eliottcassidy2000/each-problem/commit/55846732dcaf40a16dacf3d3a7bd902ec1d76c42) has a similar exact unavoidable 3 factor but a different construction; here the endpoints make the entire tournament strong. No Chan–Pak or other global conjecture resolved.
