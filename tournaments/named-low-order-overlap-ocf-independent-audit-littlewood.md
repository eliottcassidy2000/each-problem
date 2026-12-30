# Independent S604 audit: named low-order overlap and real OCF collisions

The [S604 all-order theorem](https://github.com/eliottcassidy2000/each-problem/commit/b9c1a9b48a5174818f96edb339d26716b785e39f) passes.

For m≥2 and 1≤h≤m−1, parity-conditioned binomial on h+1 trials gives even and odd moment equality through h via the (h+1)-st finite difference. The common μ=(h+1)/2 lies in [1,m); λ=2m/(m+1) lies strictly between1 and2. If λ≤μ mix toward atom1 (unless equal), otherwise toward m; mixing coefficient a is rational and strictly positive. Both target means λ, even p0=a2^(−h)>0, odd p0=0, odd p1>0. Partition into cells for each subset with p_depth/binom(m,depth) gives exact named j-overlap by hypergeometric counting. Half-open cells can give literal whole-circle coverage in the odd system, or open cells give coverage a.e.; removal of any one named event exposes a positive-measure singleton cell. These sets are abstract unions of intervals, not constrained integer-speed danger sets.

Block B_i=C3[1,1,TT_(i+1)] has 2^i odd cycles. All cycles pass through both singleton vertices; the transitive part is visited in its unique increasing order, selecting an odd nonempty subset. Distinct cycles all conflict, so the OCF factor is 1+2^i x. The Hamilton formula H=1+2^(i+1) follows from the classical odd-cycle collection identity: [Irving–Omar 2412.10572v1, Corollary 19](https://arxiv.org/html/2412.10572v1), attributed there to Grinberg–Stanley theorem1.39/lemma6.5 (the archive cites Cor20, likely a different version).

**Elementary independent block Hamilton count.** Label the singleton vertices a,b, with a→b→TT_s→a. Unless a is last its only possible successor is b; unless b is first its only possible predecessor is a. Thus there are precisely the three unsplit paths starting in each cyclic segment, plus paths consisting of a nonempty increasing subset of TT_s, then a,b, then the complementary nonempty increasing subset. Both transitive runs determined by their subset. Count 3+(2^s−2)=1+2^s. This also directly proves the construction without invoking general OCF for H. Ordered sums preserve multiplicative Hamilton counts and conflict polynomial products; singletons add no cycles and factor1.

The signed polynomial annihilates powers k=0,...,h, forcing equal first h coefficients by Newton identities. The nonzero signed vector is a positive multiple of the standard divided-difference weight vector at x_i=2^i (leading c_(h+1)=1 and weight positive there). The divided difference of f(x)=log(1+2x) is f^(h+1)(ξ)/(h+1)!; strict sign (-1)^h, hence no equality. Equal vertex order obtained by source/sink singleton padding; not a claim about strong or regular boards.

Independent actual adjacency Hamilton subset DP and directed simple odd-cycle DFS for blocks s=1,...,8 gives:
H=3,5,9,17,33,65,129,257; odd cycle counts=1,2,4,8,16,32,64,128.
Independent BigInt coefficient multiplication (h1...5) agrees exactly:
|h|shared prefix|orders before padding|
|--:|--|--|
|1|1,6|11,12|
|2|1,36,588|62,59|
|3|1,360,64080,7519680|549,570|
|4|1,6480,20980800,45256389120,73164623950080|9804,9489|
|5|1,220320,24269932800,1782307725004800,98163219183509975040,4325094551028262576029696|315747,325512|

Exact Hamilton product signs independently tested through h=3, including h1 H81 versus125 and h2 H17·5^14 versus3^22.

```js
let block=[];for(let s=1;s<=8;s++){let n=s+2,A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:i===0?+(j===1):i===1?+(j>=2):j===0?1:j===1?0:+(i<j))),dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let M=1;M<1<<n;M++)for(let v=0;v<n;v++)if(dp[M][v])for(let u=0;u<n;u++)if(!(M>>u&1)&&A[v][u])dp[M|1<<u][u]+=dp[M][v];let H=dp[(1<<n)-1].reduce((s,x)=>s+x,0),cycles=0;function dfs(root,last,mask,len){if(len>=3&&len%2===1&&A[last][root])cycles++;for(let v=root+1;v<n;v++)if(!(mask>>v&1)&&A[last][v])dfs(root,v,mask|1<<v,len+1)}for(let r=0;r<n;r++)dfs(r,r,1<<r,1);if(H!==1+2**s||cycles!==2**(s-1))throw Error('count');block.push({s,H,cycles})}
let pairs=[];for(let h=1;h<=5;h++){let c=[1n];for(let k=0;k<=h;k++){let d=Array(c.length+1).fill(0n);for(let i=0;i<c.length;i++){d[i]-=(1n<<BigInt(k))*c[i];d[i+1]+=c[i]}c=d}let N=[0n,0n],P=[Array(h+1).fill(0n),Array(h+1).fill(0n)],H=[1n,1n];P[0][0]=P[1][0]=1n;for(let i=0;i<c.length;i++){let s=c[i]>0n?0:1,m=c[i]>0n?c[i]:-c[i],x=1n<<BigInt(i),coef=[1n];for(let j=1;j<=h;j++)coef.push(coef[j-1]*(m-BigInt(j)+1n)*x/BigInt(j));let old=P[s];P[s]=old.map((_,j)=>coef.slice(0,j+1).reduce((z,v,k)=>z+v*old[j-k],0n));N[s]+=m*BigInt(i+3);if(h<=3)H[s]*=(1n+2n*x)**m}if(String(P[0])!==String(P[1]))throw Error("coef");if(h<=3&&((H[0]>H[1])!==(h%2===0)))throw Error('sign');pairs.push({h,c:c.map(String),P:P[0].map(String),N:N.map(String)})}
console.log({block,pairs});
```
