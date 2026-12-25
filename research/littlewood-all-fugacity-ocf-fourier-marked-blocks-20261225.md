# All-order joint OCF–Fourier bridge: marked odd blocks and coherent covariances

Pass 505/5413, pinned index 241, [Kind-Pasteur March 14 S73](https://github.com/eliottcassidy2000/math/commit/d5f8d899ae21d0f4ee1fbfec9eb2925e386386c9). The archive calls the order-five equality Hhat=2·alpha1hat its bridge. That case is linear because alpha2 vanishes; the all-order result has a richer exact joint coefficient kernel.

Notation: independent uniform arc signs S_e in {−1,+1}; P_T(x)=Σ_j alpha_j(T)x^j is the odd-cycle packing polynomial, with cycles counted once up to cyclic rotation and actual multiplicities retained. H=P_T(2). The odd-cycle identity is credited to the classical result and [Irving–Omar Corollary 20](https://arxiv.org/abs/2412.10572). Write `P̂_F(x)=E[P_T(x)∏_(e∈F)S_e]` for the actual Walsh coefficient polynomial at a named edge set F.

## 1. Exact two-mark generating function

Unless F is an even-path forest (every nontrivial connected component is a path of even edge length), the coefficient polynomial is identically zero. If F is such a forest with k edges and c nontrivial path components, let
```
N=n−k,  u=N−c,  σ=product of reference-direction signs along the paths.
```
Since their lengths are even, σ is unchanged by reversing any component. Then the exact formula is
```
P̂_F(x) = σ · 2^(c−k) c!u! [a^c b^u] 
          exp((1−x/2)b) ((1+(a+b)/2)/(1−(a+b)/2))^(x/2).
```
All power series are formal, about a=b=0. Equivalently the expression inside the coefficient is
```
exp(b + x a/2 + x Σ_(odd l≥3) (a+b)^l/(l·2^l)),
```
which exhibits nonnegative coefficients in a,b,x. The empty F case is included with c=k=0.

**Proof.** For a directed cycle collection C in the complete bidirected graph, the indicator that all of its arcs are realized by a tournament is a product of (1±S_e)/2. Its F coefficient vanishes unless all named edges of F occur in C. A vertex of F has degree at most two. If a component is a cycle, it must be one of the full odd cycles, and reversing it cancels the sign. If a component is a path with odd edge length, reverse that whole consecutive marked run in its containing directed cycle while leaving the other outside vertices in the same circular order. All arcs at the run ends remain formally legal in the complete bidirected graph; the reversal preserves the directed-cycle pack weight and changes exactly the sign product on the chosen odd run. This is a fixed-point-free cancellation in the coefficient sum. Thus only even paths survive.

Contract each selected even path to a named marked object and leave each other vertex as an unmarked object. Both have odd original order (an even-edge path has odd vertex count). Each directed old odd cycle becomes an oriented odd cycle on the objects. Its order can be one only for a marked object: then the original path is closed by its missing end-to-start arc. Ordinary objects alone cannot be loops. Cycles on three or more objects may be any odd length. Every marked object is required to lie in one of the contracted cycles; every unused unmarked object is free. Each marked run admits two internal orientations with the same sign. The selected k arcs contribute 2^(-k), hence the common factor σ2^(c−k). Each cycle of l objects supplies l more, distinct unselected arcs, giving 2^(-l); there are (l−1)! directed cyclic orders, including the singleton marked case. These are precisely the labelled exponential assembly factors above, with free objects exp(b). The contraction is bijective after orientations are specified, so no support count is confused with actual cycle multiplicity. This proves the formula.

At x=2, the exponential factor cancels and the ratio is (1+(a+b)/2)/(1−(a+b)/2), whose positive-degree coefficient of t^N is 2^(1−N). This gives σ2^(c−n+1)(n−k)!, the Hamilton even-path Walsh formula. Thus the earlier Hamilton formula is a special evaluation of a genuinely larger marked partition function.

## 2. Exact support staircase for the individual coefficient alpha_j

The signed coefficient has magnitude a polynomial in x with nonnegative coefficients. Its alpha_j coefficient is nonzero iff the contracted objects can be grouped into j odd cycles as above (all c marked used). In terms of c,u, for j≥1:

* if c≤j, exactly the condition u≥3(j−c) is necessary and sufficient: use each marked as a singleton cycle and three unmarked sites for each remaining cycle. Necessity holds because at least j−c cycles have no marked object.
* if c>j and c−j is even, partition all c marked objects into j odd groups, no unmarked objects needed;
* if c>j and c−j is odd, the same is possible exactly when u≥1, adding one unmarked object to make the total parity agree. All groups are odd; a singleton contains a marked object.

Thus there is a literal support window in both the number of marked runs and total selected degree, and no cancellation between different packing fugacities on a surviving named support. In particular for 1≤j≤floor(n/3),

```
degree(alpha_j) = 2 floor((n−j)/2).
```

No packing of j odd cycles can contribute more than total occupied size minus j selected edges (each selected cycle is proper). The largest permissible occupied size is n or n−1 according as it has parity j. Achieve the bound by taking j disjoint odd cycles of total that size (possible because n≥3j, and the minimal total 3j has parity j), and deleting one edge per cycle from the Fourier support to leave j even paths. Then c=j and the test above ensures a nonzero coefficient. This degree staircase refines the total H finite type and counts the physical atoms, not the number of formal power-series terms.

## 3. Cross-fugacity covariance kernel

For k=2l≥2 and c≥1, the number of named even-path forests with these parameters is
```
N_(n,l,c) = (n)_(2l+c)/(2^c c!) · binom(l−1,c−1)
```
when 2l+c≤n. Choose an ordered composition of l into positive half-lengths, a list of distinct vertices of total size 2l+c, then divide by permutations of components and reversal of each path. Write B_(n,l,c)(x) for the coefficient magnitude in §1. Orthogonality gives exact joint identity
```
Cov(P_T(x),P_T(y)) = Σ_(l,c) N_(n,l,c) B_(n,l,c)(x) B_(n,l,c)(y).
```
For formal x,y this is a bivariate polynomial identity; its coefficients are the actual covariances Cov(alpha_i,alpha_j). All terms are nonnegative, so every degree-separated covariance is nonnegative as well. For any two feasible positive packing counts, the one-wedge support (k=2,c=1) has both coefficient magnitudes strictly positive (u=n−3≥3(j−1)); hence Cov(alpha_i,alpha_j)>0. The cross-fugacity energy is not a sum of independent coefficient energies: all surviving same-support signs agree and their cross terms add. This clarifies which aspect of the archive's OCF–Fourier analogy truly persists at large order.

The covariance matrix of the nonconstant alpha_j is in fact positive definite: a constant linear combination of them would vanish on the transitive tournament, then evaluating ordinal sums of 1,2,... disjoint triangles in turn gives a triangular system with diagonal 1. This is linear independence, not a claim of statistical independence.

## 4. Independent exact finite replay

For n=3..6 enumerate every labelled tournament, compute odd cycles by least-vertex-rooted subset DP and actual disjoint pack counts, apply integer Walsh transforms, and compare every coefficient to the independent contracted-object assembly recursion. Every computation is dyadic rational exactly represented at these sizes. Total 100,496 coefficient checks, by order [{"n":3,"c":16},{"n":4,"c":128},{"n":5,"c":2048},{"n":6,"c":98304}]. The recursion uses a free unmarked singleton or a marked singleton-closure of weight x/2, plus nontrivial odd-cycle blocks of length l with tariff (l−1)!/2^l, which is precisely the formal EGF.

```js
function poly(A,n){let N=1<<n,C=new Int32Array(N),dp=new Int32Array(N*n);
for(let s=0;s<n;s++){dp.fill(0);let low=1<<s;dp[low*n+s]=1;for(let mask=low;mask<N;mask+=2*low){let rem=mask;while(rem){let b=rem&-rem;rem-=b;let v=31-Math.clz32(b),q=dp[mask*n+v];if(!q)continue;if(v!==s&&(A[v]&low))C[mask]+=q;let a=A[v]&~mask&~(low-1);while(a){let d=a&-a;a-=d;let w=31-Math.clz32(d);dp[(mask|d)*n+w]+=q}}}}
let pc=new Uint8Array(N),tri=[],a1=0;for(let x=1;x<N;x++){pc[x]=pc[x>>1]+(x&1);if(!(pc[x]&1)||pc[x]<3){C[x]=0;continue}a1+=C[x];if(pc[x]===3&&C[x])tri.push(x)}
let z=Int32Array.from(C);for(let j=0;j<n;j++)for(let x=0;x<N;x++)if(x>>j&1)z[x]+=z[x^(1<<j)];
let a2=0;for(let x=1;x<N;x++)if(C[x])a2+=C[x]*z[N-1-x];a2/=2;
let a3=0;for(let i=0;i<tri.length;i++)for(let j=i+1;j<tri.length;j++){let a=tri[i],b=tri[j];if(a&b)continue;for(let k=j+1;k<tri.length;k++)if(!(tri[k]&(a|b)))a3++}
return [a1,a2,a3]}


function coeff(N,c){let z=new Map,F=Array(N+1).fill(1);for(let i=1;i<=N;i++)F[i]=F[i-1]*i;let memo=new Map;function f(M){if(M===0)return [1];if(memo.has(M))return memo.get(M);let b=M&-M,rem=M^b,r=Array(N+1).fill(0);if((b&((1<<c)-1))===0){let q=f(rem);for(let i=0;i<q.length;i++)r[i]+=q[i]}else{let q=f(rem);for(let i=0;i<q.length&&i+1<r.length;i++)r[i+1]+=q[i]/2}for(let S=rem;S;S=(S-1)&rem){let l=1+pc(S);if(l<3||!(l&1))continue;let q=f(rem^S),w=F[l-1]/2**l;for(let i=0;i<q.length&&i+1<r.length;i++)r[i+1]+=q[i]*w}memo.set(M,r);return r}return f((1<<N)-1)}
function pc(x){let k=0;for(;x;x&=x-1)k++;return k}
function sig(n,edges,F){let A=Array(n).fill(0);for(let i=0;i<edges.length;i++)if(F>>i&1){let [u,v]=edges[i];A[u]|=1<<v;A[v]|=1<<u}if(A.some(x=>pc(x)>2))return null;let seen=0,c=0,sgn=1,k=0;for(let i=0;i<n;i++)if(pc(A[i])===1&&!(seen>>i&1)){let v=i,last=-1,l=0;while(true){seen|=1<<v;let s=A[v]&~(last<0?0:1<<last);if(!s)break;let w=31-Math.clz32(s&-s);if(v>w)sgn=-sgn;l++;last=v;v=w}if(l&1)return null;c++;k+=l}if(A.some((x,i)=>x&&!(seen>>i&1)))return null;return {c,k,sgn}}
let checks=0,out=[];for(let n=3;n<=6;n++){let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);let N=1<<E.length,V=Array.from({length:1+Math.floor(n/3)},()=>new Float64Array(N));for(let m=0;m<N;m++){let A=Array(n).fill(0);for(let i=0;i<E.length;i++){let [u,v]=E[i];if(m>>i&1)A[v]|=1<<u;else A[u]|=1<<v}let p=poly(A,n);V[0][m]=1;for(let k=1;k<V.length;k++)V[k][m]=p[k-1]}for(let v of V){for(let b=1;b<N;b*=2)for(let m=0;m<N;m+=2*b)for(let j=0;j<b;j++){let x=v[m+j],y=v[m+j+b];v[m+j]=x+y;v[m+j+b]=x-y}for(let m=0;m<N;m++)v[m]/=N}
let cache=new Map,c=0;for(let F=0;F<N;F++){let s=sig(n,E,F),b=[];if(s){let key=[s.k,s.c].join();if(!cache.has(key))cache.set(key,coeff(n-s.k,s.c));b=cache.get(key).map(x=>x*s.sgn*2**(s.c-s.k))}for(let k=0;k<V.length;k++){if(V[k][F]!==(b[k]??0))throw Error([n,F,k,V[k][F],b,s]);c++}}checks+=c;out.push({n,c})}console.log(JSON.stringify({checks,out}));
```

The source's claim that a fixed 27% of all tournament information is retained by H confuses a small-order statistic with a general fraction; the exact random noise channel has its own scale ([peer information threshold](https://github.com/eliottcassidy2000/each-problem/commit/248754b9b681c4013d38d912d74b462be0f4f5dc)). Its claim of universal two-step majority convergence was replaced by the exact recursive refinement theorem in pass 503. The source's constant-versus-level-two energy proportions are finite-order facts, not a fixed asymptotic 3:1 law. The corrected four-defect tree and conditional tails have distinct grain from the present joint coefficient law.

Three archive connections: [partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a), [checkerboard compression](https://github.com/eliottcassidy2000/math/commit/d54c9768a196760d81e849bf96835461fb5f32b7), and [complement-support weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keep the actual selected runs. The [peer ordered run-stock Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) contracts each whole odd cycle to an object; here we contract the *named Fourier paths*, not the complete cycles, so the residual closure count is different. The [physical cross-polytope shell](https://github.com/eliottcassidy2000/each-problem/commit/5f3299fdd9ab04c8672a7a502015a3e223e91c32) specializes the weight law at x=2. No unrestricted Hamilton extremal or convergence claim.
