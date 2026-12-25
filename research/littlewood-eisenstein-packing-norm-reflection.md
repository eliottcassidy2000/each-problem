# Eisenstein reflection of tournament packing polynomials

Transfer 494, [Kind-Pasteur March 14 S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), index 230. Let P(x)=Σ α_j x^j be the actual odd-cycle packing polynomial, P(2)=H, ω²+ω+1=0. The archive studies CRT extraction, 2/3 duality and Eisenstein norms. H=21 was subsequently resolved all-order in [THM-4940](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md). Here we identify the reflection and first physical failure of H plus norm.

## Local valuations

Let A_j=Σ_(k≡j mod3) α_k, u=A_0−A_2, v=A_1−A_2. P(ω)=u+vω and N=u²−uv+v². For nonzero P(ω), at π=1−ω,
```
v_3(N)=v_π(P(ω))=min(2v_3(u+v),1+2v_3(v)).
```
Indeed P(ω)=(u+v)−vπ, and the nonzero terms have opposite valuation parity, preventing cancellation. Use +∞ for the valuation of zero. At inert primes p≡2 mod3, v_p(N)=2 min(v_p(u),v_p(v)); at split primes the valuations of the two p-adic ω embeddings add. For linear P=1+ax, N=a²−a+1 has no inert factors, and exactly one 3 factor iff a≡2 mod3; all other prime factors are 1 mod6 by the order-six condition. The physical six-site board with out-neighbor masks (32,9,3,5,15,30) has P=1+11x+x², P(ω)=10ω, N=100. Thus the inert-factor exclusion fails for higher packing interactions. Ordinal powers multiply these valuations.

## Exact reflection for degree two

Write P=1+ax+bx², M=(H−1)/2. Then a=M−2b, u=1−b, v=a−b. Hence
```
N=7b²+(1−5M)b+M²−M+1.
```
Any distinct coefficient pair with equal H,N must have b+b'=(5M−1)/7, so ambiguity requires H≡0 mod7. This is the complete algebraic candidate test; nonnegativity and physical realization are separate.

In Eisenstein coordinates the second candidate is
```
u'=(8u−5v)/7, v'=(3u−8v)/7.
```
Let D=1+3ω with norm 7. With Z=P(ω), the map is Z'=−(D/bar D) bar Z, a norm-preserving reflection fixing the linear read H=7+2v−6u. D is associated to 2−ω; integrality holds exactly when D|Z, equivalent to H≡0 mod7. For nonzero Z the valuations transform as v_D(Z')=1+v_(bar D)(Z), v_(bar D)(Z')=v_D(Z)−1. The ambiguity is a named split-prime transfer rather than an arbitrary complex rotation.

### Two-factor rigidity

A degree-one polynomial cannot collide with a distinct nonnegative quadratic at the same H,N: b=0 would force b'=(5M−1)/7>M/2 for every M≥1. The constant case is trivial.

Suppose both polynomials factor as two positive intercyclic linear factors, with H factors s_i≤t_i, s_i t_i=H, odd ≥3. Then their b values are (H−s_i−t_i+1)/4 and the reflection requires
```
s_0+s_1+H(1/s_0+1/s_1)=4H/7+4.
```
Assume s_0<s_1, else the factorizations coincide. If s_0≥5 then s_1≥7 and H≥s_1². The equality would require (4/7−1/5−1/s_1)s_1²≤2s_1−4, false at 7 and with increasing excess thereafter. If s_0=3 then H=21s_1(s_1−1)/(5s_1−21). The condition H≥s_1² implies s_1≤7, leaving s_1=5 (H=105 with factorization 5·21) or s_1=7 (H=63 with factor 7). The all-order 7 and 21 gap theorem excludes both. Thus the pair (H,N) separates all different P in this two-intercyclic-factor regime. We have not excluded a collision involving genuinely nonfactorable quadratic packing polynomials at larger orders.

## First physical failure, order nine

The complete color-refinement canonical census through order8 gives:

| n | classes | distinct (H,N) | different P sharing pair |
|---|---:|---:|---:|
|2|1|1|0|
|3|2|2|0|
|4|4|3|0|
|5|12|7|0|
|6|56|27|0|
|7|456|166|0|
|8|6880|1988|0|

At order9 two strong witnesses (out-neighbor masks, bit 0 names vertex 0) give:
```
A: 84,505,106,209,228,201,128,5,253
P_A=1+119x+24x²+x³
B: 502,272,466,23,320,478,10,90,200
P_B=1+119x+26x²
H_A=H_B=343, N_A=N_B=11599
P_A(ω)=−22+95ω, P_B(ω)=−25+93ω
P_A(3)=601, P_B(3)=592
```
Literal cycle enumeration and Hamilton words verify both. The degree changes even though α1 is tied. This sharp first-order failure concerns recovery of P itself, stronger than the obvious failure to recover an isomorphism class. In contrast the **oriented algebraic value** P(ω), together with H, determines P through degree3: any difference must be divisible by x(x−2)Φ3(x), of degree4. The norm forgets a directional register.

## Cubic reflection with both 2 and 3 retained

From the [previous physical collision transfer](https://github.com/eliottcassidy2000/each-problem/commit/3759771fc15b1f7f05ac4c128955df49dca6f097), at degree≤3 differences at fixed H,P(3) have the form q x(x−2)(x−3). Evaluation at ω gives qD_*, D_*=6+11ω, of norm 91=7·13. Then
```
N(Z+qD_*)−N(Z)=q(u+16v)+91q².
```
The distinct candidate q=−(u+16v)/91 is integral exactly when H≡u+2v≡0 mod7 and P(3)≡u+3v≡0 mod13. This follows from evaluation of the minimal polynomial Φ3 at 2 and 3 and 16≡2 mod7, 16≡3 mod13. This is a precise arithmetic exceptional lane; its physical realization is open. All five prior primitive two-read collision pairs are separated by the norm because none has H divisible by 7. More generally at degree≤d with d−1 distinct fixed integer fugacities b_i, write D_b=ω∏(ω−b_i). The single possible norm reflection displacement is q=−Tr(Z bar D_b)/N(D_b), where N(D_b)=∏(b_i²+b_i+1). The candidate need not be integral or physically realizable.

## Exact replay

Canonical census: attach one new vertex with all orientations to each smaller representative. Refine vertex colors by previous color and outgoing counts in each color class; canonical sorted colors and minimizing over all permutations inside each final class gives exact equivalence. The resulting counts match the standard small tournament census. Subset cycle DP and zeta transform compute the coefficients, not merely supports.
```js
function poly(A,n){let N=1<<n,C=new Int32Array(N),dp=new Int32Array(N*n);
for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low){let rem=mask;while(rem){let b=rem&-rem;rem-=b;let v=31-Math.clz32(b),q=dp[mask*n+v];if(!q)continue;if(v!==s&&(A[v]&low))C[mask]+=q;let a=A[v]&~mask&~(low-1);while(a){let d=a&-a;a-=d;let w=31-Math.clz32(d);dp[(mask|d)*n+w]+=q}}}}
let pc=new Uint8Array(N),tri=[],a1=0;for(let x=1;x<N;x++){pc[x]=pc[x>>1]+(x&1);if(!(pc[x]&1)||pc[x]<3){C[x]=0;continue}a1+=C[x];if(pc[x]===3&&C[x])tri.push(x)}
let z=Int32Array.from(C);for(let j=0;j<n;j++)for(let x=0;x<N;x++)if(x>>j&1)z[x]+=z[x^(1<<j)];
let a2=0;for(let x=1;x<N;x++)if(C[x])a2+=C[x]*z[N-1-x];a2/=2;
let a3=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++){let a=tri[i],b=tri[j];if(a&b)continue;for(let k=j+1;k<tri.length;k++)if(!(tri[k]&(a|b)))a3++}
return [a1,a2,a3]}

function canon(A,n){let col=Array(n).fill(0);for(let v=0;v<n;v++)col[v]=A[v].toString(2).replace(/0/g,"").length;for(;;){let keys=col.map((x,i)=>{let t=Array(n).fill(0);for(let j=0;j<n;j++)if(A[i]>>j&1)t[col[j]]++;return [x,...t].join(",")});let uniq=[...new Set(keys)].sort(),map=new Map(uniq.map((x,i)=>[x,i])),next=keys.map(x=>map.get(x));let oldN=new Set(col).size;col=next;if(uniq.length===oldN)break}let groups=[];for(let i=0;i<n;i++)(groups[col[i]]??=[]).push(i);let order=[],best=Infinity;function go(g){if(g===groups.length){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code+=(A[order[i]]>>order[j]&1)*2**k++;if(code<best)best=code;return}let a=groups[g];function perm(i){if(i===a.length){order.push(...a);go(g+1);order.length-=a.length;return}for(let j=i;j<a.length;j++){[a[i],a[j]]=[a[j],a[i]];perm(i+1);[a[i],a[j]]=[a[j],a[i]]}}perm(0)}go(0);return best}
let rep=[[0]],stats=[];
for(let n=2;n<=8;n++){let next=new Map;for(let A of rep)for(let w=0;w<1<<(n-1);w++){let B=A.map((x,i)=>x|((w>>i&1)?0:1<<(n-1)));B.push(w);let k=canon(B,n);if(!next.has(k))next.set(k,B)}rep=[...next.values()];let groups=new Map,collisions=[];for(let A of rep){let [a,b]=poly(A,n),H=1+2*a+4*b,U=1-b,V=a-b,N=U*U-U*V+V*V,k=H+","+N,old=groups.get(k);if(old&&(old.a!==a||old.b!==b))collisions.push({old,new:{A,a,b,H,N}});else if(!old)groups.set(k,{A,a,b,H,N})}stats.push({n,classes:rep.length,groups:groups.size,collisions})}
console.log(stats);
```

The cubic witnesses were independently verified via literal paths and cycle enumeration:
```js
function verify(A){let n=A.length,L=[],C=[],by=Array(n+1).fill(0);function dfs(s,v,m,d){if(d>=3&&d%2&&(A[v]>>s&1)){C.push(m);by[d]++}for(let x=s+1;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))dfs(s,x,m|(1<<x),d+1)}for(let s=0;s<n;s++)dfs(s,s,1<<s,1);
let a2=0,a3=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)if(!(C[i]&C[j])){a2++;for(let k=j+1;k<C.length;k++)if(!(C[k]&(C[i]|C[j])))a3++}
let scores=A.map(x=>x.toString(2).replace(/0/g,"").length).sort((a,b)=>a-b),hist=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=A[i]>>j&1,t=0;for(let k=0;k<n;k++)if(k!==i&&k!==j&&(a?(A[j]>>k&1)&&(A[k]>>i&1):(A[i]>>k&1)&&(A[k]>>j&1)))t++;hist[t]++}let reach=Array.from({length:n},(_,i)=>{let r=1<<i;for(let j=0;j<n;j++)for(let k=0;k<n;k++)if(r>>k&1)r|=A[k];return r});let H=0;function path(v,m){if(m===(1<<n)-1){H++;return}for(let x=0;x<n;x++)if(!(m>>x&1)&&(A[v]>>x&1))path(x,m|(1<<x))}for(let i=0;i<n;i++)path(i,1<<i);return {A,scores,hist,by,a:[C.length,a2,a3],H,strong:reach.every(x=>x===(1<<n)-1)}}
console.log([[84,505,106,209,228,201,128,5,253],[502,272,466,23,320,478,10,90,200]].map(verify));
```

Archive lenses:
- [Eisenstein scissors observer](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/scissors_deep_s92g.py) asks whether the algebraic evaluation retains packing data. The degree-three divisibility argument answers it when H is also known.
- [Intercyclic feedback rays](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/feedback_word_hamilton_spectrum_20261020/intercyclic_rays.md) give the physical linear factor alphabet rather than arbitrary positive odd integers.
- [Simplex cuboid cyclotomic gap](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/simplex_cuboid_cyclotomic.md) associates Φ3 with 7/21; here the split prime of norm7 actually controls a packing ambiguity and the forbidden counts exclude the two-component case.
- [Gauss reciprocal norm-one theorem](https://github.com/eliottcassidy2000/each-problem/commit/e77835b800e1062e105b3c8944039a7fd43b9e02) concerns a different spectral norm; this note is a packing evaluation. The [peer multi-place width nerve](https://github.com/eliottcassidy2000/absolute-shtuka/commit/a1bcad34816fff4057dc3915fe4501615652a3e1) likewise needs named local residues, not a consequence of our reflection.
