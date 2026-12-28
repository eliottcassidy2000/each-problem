# Exact Hamilton score OCR at seven and eight vertices by orbit augmentation

Chronological transfer 973: [opus S104](https://github.com/eliottcassidy2000/math/commit/9661b7a487cce8dc66480fce9e03414e9de5a8d4), exact score fractions through six, asks for order seven and the trend. The census now covers eight vertices without enumerating 268,435,456 labeled boards individually.

Let H be Hamilton path count in a uniformly labeled tournament and D its sorted outdegree multiset. Set OCR=1-E Var(H|D)/Var(H) when Var(H)>0. Named scores have the same conditional expectation by relabeling symmetry. The orbit-weighted formula uses each isomorphism class with multiplicity n!/|Aut(T)|. In a score fiber s write M_s, V_s, W_s for the weighted count, sum of H and sum of H². Then

    E Var(H|D) = (Σ_s [W_s - V_s²/M_s]) / 2^binom(n,2).

The numerator is a rational, not a uniform-orbit average. The whole-tournament variance has the analogous exact expression without grouping.

| n | classes | labeled mass | score multisets | ambiguous | Var H | E Var(H|D) | OCR |
|---|---:|---:|---:|---:|---|---|---|
| 3 | 2 | 8 | 2 | 0 | 3/4 | 0/1 | 1/1 |
| 4 | 4 | 64 | 4 | 0 | 3/1 | 0/1 | 1/1 |
| 5 | 12 | 1024 | 9 | 1 | 285/16 | 15/28 | 129/133 |
| 6 | 56 | 32768 | 22 | 9 | 585/4 | 59019/9856 | 460807/480480 |
| 7 | 456 | 2097152 | 59 | 38 | 206325/128 | 1981158862471130305761/29338278362134151168 | 2157601171380589308259/2251942069593500275200 |
| 8 | 6880 | 268435456 | 167 | 130 | 371385/16 | 7376002258642819184138195258461477350137164203459232769/8121381520272720907599595133120878796237064806334464 | 181133952485512459207666532148669620883644230365323574271/188509954744155278391804727407131098233781394568782807040 |

The decimal OCR at 5,6,7,8 is 0.9699248120, 0.9590555278, 0.9581068716, 0.9608720809. Thus the downward trend through seven reverses at eight, even though ambiguous sorted scores rise from 38 to 130. This is a finite exact result, not a convergence extrapolation. At n=8 the scaled residual n(1-OCR) increases to 0.31302335. A finite increasing scaled residual is also not a proof against a bounded O(1/n) rate. The [earlier score-shadow proof](https://github.com/eliottcassidy2000/each-problem/commit/60650d5ae2e94b23c063830674a5237a231eae3f) gives a genuine asymptotic bound; the orbit census supplies the precise low-order values.

## Completeness and exactness

Starting at one vertex, form all 2^(n-1) possible two-shore contact words for a new vertex on each old representative. Every tournament appears, because deleting one vertex gives an old representative and the new incident arcs give one word. Sort labeled vertices into degree blocks; take the minimum binary upper-triangular encoding over every permutation within equal-degree blocks. This code is a complete isomorphism invariant: all isomorphisms preserve scores, and equal codes explicitly give a relabeling. The number of orders attaining the minimum is exactly the automorphism group order, since composing with one fixed minimizing order gives a free transitive correspondence with automorphisms. Degree-block symmetries therefore reduce the canonical search without losing any isomorphism classes. Weight each class by n!/|Aut| and check the total against 2^binom(n,2). Subset DP for H tracks the final vertex, extending only into unused outneighbors. All values through n=8 are exactly representable as JS integers; the weighted sums and fractions are BigInt. These steps certify the finite result without relying on a file of unidentified classes. The results at n≤6 agree independently with S104.

## Archive lenses
- [Blue quotient canonical census](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/blue_quotient_20261020b/census.cpp) similarly begins canonical refinement at literal score blocks.
- [Order-eight black-self line obstruction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-849-n8-black-self-line-obstruction.md) distinguishes weighting from structural obstruction: automorphism weights matter for the probability law but cannot repair a false bijection.
- [Weighted self-converse score-wedge Rényi correction](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/self-converse-score-wedge-renyi-correction.md) similarly separates the score-based tilt from the actual tiling law.
- [Lagrange fixed-score quartic cancellation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/lagrange-fixed-score-hamilton-quartic-cancellation.md) gives one exact structural source of zero conditional variance; the census includes all irregular slices too.

## Standalone replay (JavaScript)
```js

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
function frac(a,b=1n){let g=gcd(a,b);return [a/g,b/g]}
function plus(x,y){return frac(x[0]*y[1]+x[1]*y[0],x[1]*y[1])}
function minus(x,y){return plus(x,[-y[0],y[1]])}
function ratio(x,y){return frac(x[0]*y[1],x[1]*y[0])}
function fmt(x){return x.map(String).join("/")}
function factorial(n){let a=1;for(let j=2;j<=n;j++)a*=j;return a}
function pop(x){let a=0;while(x){x&=x-1;a++}return a}
function canon(A,n){let by=Array.from({length:n},()=>[]);for(let i=0;i<n;i++)by[pop(A[i])].push(i);let groups=by.filter(x=>x.length);let p=[],best=Infinity,aut=0;function recurse(g,k){if(g===groups.length){let w=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)w=2*w+((A[p[i]]>>p[j])&1);if(w<best){best=w;aut=1}else if(w===best)aut++;return}let h=groups[g];if(k===h.length){recurse(g+1,0);return}for(let j=k;j<h.length;j++){[h[k],h[j]]=[h[j],h[k]];p.push(h[k]);recurse(g,k+1);p.pop();[h[k],h[j]]=[h[j],h[k]]}}
recurse(0,0);return [best,aut]}
function decode(w,n){let A=Array(n).fill(0);for(let i=n-2;i>=0;i--)for(let j=n-1;j>i;j--){if(w%2)A[i]|=1<<j;else A[j]|=1<<i;w=Math.floor(w/2)}return A}
function hamilton(A,n){let dp=new Float64Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<1<<n;m++)for(let t=m;t;t&=t-1){let e=t&-t,i=31-Math.clz32(e),h=dp[m*n+i];if(h)for(let r=A[i]&~m;r;r&=r-1){let b=r&-r,j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}let H=0;for(let j=0;j<n;j++)H+=dp[((1<<n)-1)*n+j];return H}
let reps=new Map([[0,1]]),results=[];for(let n=2;n<=8;n++){let next=new Map;for(let w of reps.keys()){let A=decode(w,n-1);for(let s=0;s<1<<(n-1);s++){let B=A.slice();B.push(s);for(let i=0;i<n-1;i++)if(!(s>>i&1))B[i]|=1<<(n-1);let [z,aut]=canon(B,n);next.set(z,aut)}}reps=next;
let groups=new Map,N=0n,S=0n,S2=0n;for(let [w,aut] of reps){let A=decode(w,n),h=BigInt(hamilton(A,n)),m=BigInt(factorial(n)/aut),d=A.map(pop).sort((a,b)=>a-b).join(",");let t=groups.get(d)||[0n,0n,0n,Infinity,-Infinity];t[0]+=m;t[1]+=m*h;t[2]+=m*h*h;t[3]=Math.min(t[3],Number(h));t[4]=Math.max(t[4],Number(h));groups.set(d,t);N+=m;S+=m*h;S2+=m*h*h}if(N!==1n<<BigInt(n*(n-1)/2))throw Error("mass");let varH=frac(N*S2-S*S,N*N),within=[0n,1n];let amb=0;for(let [m,s,s2,lo,hi] of groups.values()){within=plus(within,frac(m*s2-s*s,m*N));if(lo!==hi)amb++}let OCR=varH[0]?minus([1n,1n],ratio(within,varH)):[1n,1n];let res={n,reps:reps.size,N:String(N),numScore:groups.size,amb,varH:fmt(varH),within:fmt(within),OCR:fmt(OCR)};results.push(res);console.log(res)}

```

No claim about unrestricted Chan-Pak or a new Hamilton extremal theorem.
