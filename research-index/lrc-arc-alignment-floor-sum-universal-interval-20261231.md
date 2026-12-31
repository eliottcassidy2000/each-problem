# Transfer 1976 (S573): rational arc alignment by Euclidean floor sums, and single-interval all-height certificates

Source [S573 Vitali handoff](https://github.com/eliottcassidy2000/math/commit/4871b39c75014607f54c692725b0ab808fbc097c), [source random sample](https://github.com/eliottcassidy2000/math/blob/4871b39c75014607f54c692725b0ab808fbc097c/04-computation/lrc_vitali_covering_residual_s573.py). The S573 sample checked random bounded cores and just tail multipliers 1,2,3. We retain the actual arc alignment but replace sampling by exact integer counts of *all positive multiple-tail heights* and a stronger single-interval certificate. A finite fixed periodic tooth bank is not a fine Vitali cover in the usual measure-theoretic sense; no Vitali covering theorem alone forces the missing witness.

## 1. Exact alignment count, no sweep over heights

Let θ=1/n, n≥3. Given a strictly core-safe open interval I=(a/b,c/d), with fractions in increasing order, a,b,c,d integers, b,d>0, append X=nw. The closed unsafe tail arcs are centered at k/X of halfwidth 1/(nX). Because the closed arcs are disjoint and separated by positive gaps, I is covered iff its closure fits in one of them. In integer terms this means
```
ceil((n² w c−d)/(nd)) ≤ floor((n² w a+b)/(nb)).
```
The allowable integer-center interval has length 2/n−nw(c/d−a/b), less than 1; if this length is negative it contains none. Hence put
```
W_I = floor(2bd/[n²(cb−ad)]).
```
All w>W_I fail coverage automatically. For w≤W_I the number of possible integer centers is either 0 or 1, precisely
```
1 + floor((n² w a+b)/(nb)) + floor((−n² w c+d)/(nd)).
```
Let FS(N,m,A,B)=Σ_{i=0}^{N−1} floor((Ai+B)/m), allowing signed integer coefficients. For a height cap W, put T=min(W,W_I). Then the **exact number of w in 1..W causing coverage** is
```
T+FS(T,nb,n²a,n²a+b)+FS(T,nd,−n²c,−n²c+d).
```
Ordinary Euclidean floor-sum recursion computes this in logarithmic time in the denominators (the usual quotient extraction, then Euclidean reciprocity step; code below). This counts the full height bank without enumerating any w for a single component. If the count is zero up to W_I, the same physical interval works for every positive integer multiple tail, however high. For each w, the surviving point may differ. If any component has that property, the whole core has a universal interval certificate. More generally, if W=min_I W_I, one interval with count zero up to W closes all w≤W, and w>W clear by the longest-component test.

There is also an exact mean-scale estimate: for q_a,q_b the reduced denominators of n a/b,n c/d, the fractional-part averages of each floor-sum progression are (q−1)/(2q)+{q/n}/q. Thus the count up to T is
```
T(2/n+(1/2−{q_a/n})/q_a+(1/2−{q_b/n})/q_b)
  − n |I| T(T+1)/2 + O(q_a+q_b).
```
Proof: expand floors into real terms minus fractional parts, complete periods have the displayed exact means, and the two incomplete periods contribute at most q_a+q_b in absolute error. This is a discrete, marked Beatty/floor-sum version of the S573 measure intuition, not an independence assumption. If I endpoints come from actual core arcs, q_a,q_b divide their respective speeds.

## 2. Full bounded-core census

For n=6,8,10,12,14 let the core be *any* n−2 distinct nonmultiples of n in [1,n+8]. For each core, form the exact half-circle strict intervals by a universal rational breakpoint sweep and merge adjacent safe cells; if the core interval reaches 1/2 use the half-interval (reflection makes this lossless for the coverage question). Compute the exact floor-sum count per interval. These are full subset censuses, allowing nonprimitive boards, no random sampling.

|n| cores | cores with W≥1 | all-short (core,w) pairs | removed by one interval's count zero up to common W | min-count sum over all cores | fully covered primitive/nonprimitive | max W | cores with one universal interval over all w |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|6|495|444|485|481|2|0/1|3|485|
|8|3003|1799|1874|1873|1|0/1|3|2985|
|10|24310|8820|9215|9214|1|0/1|3|24309|
|12|92378|24749|25339|25339|0|0/0|4|92378|
|14|293930|41948|42553|42553|0|0/0|5|293930|

At n12 **all 92,378 cores** and at n14 **all 293,930 cores** have a single fixed physical interval certifying every multiple tail height. The only actual complete covers in the five banks are the scaled AP at n6,8,10 with w=1 (gcd 2); they demonstrate the necessity of primitivity in C'. This does not imply the same property for arbitrary cores. The three small scaled AP cores are respectively {2,4,8,10}, {2,4,6,10,12,14}, and {2,4,6,8,12,14,16,18}.

## 3. Larger-order singleton regime, stronger than separate per-tail cells

For n=12..300, use the previous marked pool [1,n+11] omitting all multiples n and seek, for each named missing j≤n−1, a single open cell in which all pool speeds except j are strictly safe at threshold 1/n. Require its *own* coverage count zero up to its own W_I; this witness is independent of the tail multiplier. Exact event sweep gives 1,719,388 qualifying singleton cells over these 289 orders. Every missing j is certified for n=40 and **every n=42..300**. The sole n41 missing j is 26; n39 misses 24 and 25, n38 misses 24; smaller orders may miss additional j. This result is at the weak threshold 1/n with actual strict safety, not the sharper n/[n(n−1)+1] radius theorem. It materially strengthens the certificate: each named hole uses the same physical interval regardless of the chosen multiple tail. No extrapolation to orders above 300 is asserted.

## 4. Exact computational replay

Arithmetic floor sums independently compared to literal enumeration on 2,482 random rational intervals. All arithmetic in the bounded census and singleton sweep stays within exact safe-integer range (the floor sums also have a BigInt baseline). Universal arrangement rational cross-products, doubled midpoints and multiplied residues are safe integers in stated ranges.

```js
function div(a,b){let q=a/b;return a<0n&&a%b!==0n?q-1n:q}
function floorSum(N,m,a,b){let z=0n;let qa=div(a,m),qb=div(b,m);z+=qa*N*(N-1n)/2n+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1n)*N*(a/m)/2n;a%=m}if(b>=m){z+=N*(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=y/m;b=y%m;[m,a]=[a,m]}}
function C(n,A,B,W){let [a,b]=A.map(BigInt),[c,d]=B.map(BigInt),N=BigInt(n),w=BigInt(W),lim=(2n*b*d)/(N*N*(c*b-a*d));if(w>lim)w=lim;if(w<=0n)return 0n;return w+floorSum(w,N*b,N*N*a,N*N*a+b)+floorSum(w,N*d,-N*N*c,-N*N*c+d)}
function cov(n,A,B,w){let [a,b]=A.map(BigInt),[c,d]=B.map(BigInt),N=BigInt(n),v=N*BigInt(w);return div(v*N*a+b,N*b)>=-div(-v*N*c+d,N*d)}
let seed=12323;function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k}
let tests=0;for(let i=0;i<5000;i++){let n=5+rand(20),b=2+rand(200),d=2+rand(200),a=rand(b),c=rand(d);if(a*d>=c*b)continue;let W=1+rand(1000),got=C(n,[a,b],[c,d],W),v=0n;for(let w=1;w<=W;w++)if(cov(n,[a,b],[c,d],w))v++;if(got!==v)throw Error([n,a,b,c,d,W,String(got),String(v)]);tests++}
console.log({tests});

```

Bounded-core full census:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function fs(N,m,a,b){let qa=Math.floor(a/m),qb=Math.floor(b/m),z=qa*N*(N-1)/2+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){z+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function prepare(n){let V=Array.from({length:n+8},(_,i)=>i+1).filter(v=>v%n),P=new Map([["0/1",[0,1]],["1/2",[1,2]]]);for(let v of V)for(let k=0;k<=v;k++)for(let s of [-1,1]){let a=n*k+s,b=n*v;if(a<0||2*a>b)continue;let g=gcd(a,b);a/=g;b/=g;P.set(a+"/"+b,[a,b])}let pts=[...P.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),masks=[];for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let j=0;j<V.length;j++){let r=x*V[j]%y;if(n*Math.min(r,y-r)<y)mask|=1<<j}masks.push(mask)}return {V,pts,masks}}
function count(n,[a,b,c,d],W){let w=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));if(!w)return 0;return w+fs(w,n*b,n*n*a,n*n*a+b)+fs(w,n*d,-n*n*c,-n*n*c+d)}
function covers(n,[a,b,c,d],w){return Math.floor((n*n*w*a+b)/(n*b))>=ce(n*n*w*c-d,n*d)}
function run(n){let {V,pts,masks}=prepare(n),total=0,short=0,one=0,minSum=0,actual=0,nonprim=0,prim=0,maxW=0,bad=[],shortCores=0,oneCores=0,singleAllHeight=0;function rec(j,k,S,g){if(!k){total++;let ints=[],s=-1,W=1e9;for(let i=0;i<masks.length;i++){if(!(S&masks[i])){if(s<0)s=i}else if(s>=0){let [a,b]=pts[s],[c,d]=pts[i];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))));s=-1}}if(s>=0){let [a,b]=pts[s],[c,d]=pts[pts.length-1];ints.push([a,b,c,d]);W=Math.min(W,Math.floor(2*b*d/(n*n*(c*b-a*d))))}
if(!ints.length)throw Error("no safe core");if(ints.some(I=>count(n,I,1e9)===0))singleAllHeight++;if(W<=0)return;short+=W;shortCores++;maxW=Math.max(maxW,W);
let mn=W;for(let I of ints){mn=Math.min(mn,count(n,I,W));if(!mn)break}minSum+=mn;if(!mn){one+=W;oneCores++;return}
let best=ints.reduce((a,b)=>count(n,a,W)<=count(n,b,W)?a:b);for(let w=1;w<=W;w++)if(covers(n,best,w)&&ints.every(I=>covers(n,I,w))){actual++;if(gcd(g,n*w)===1){prim++;bad.push([V.filter((_,j)=>S>>j&1),w])}else {nonprim++;bad.push([V.filter((_,j)=>S>>j&1),w])}}return}
for(let i=j;i<=V.length-k;i++)rec(i+1,k-1,S|1<<i,gcd(g,V[i]))}rec(0,n-2,0,0);return {n,cores:total,cells:masks.length,short,zeroCountOneInterval:one,minCountSum:minSum,actualCovered:actual,primitive:prim,nonprimitive:nonprim,maxW,shortCores,oneCores,singleAllHeight,bad}}
for(let n of [6,8,10,12,14])console.log(run(n));
```

Singleton cell bank:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,ce=(a,b)=>-Math.floor(-a/b);
function fs(N,m,a,b){let qa=Math.floor(a/m),qb=Math.floor(b/m),z=qa*N*(N-1)/2+qb*N;a-=qa*m;b-=qb*m;for(;;){if(a>=m){z+=(N-1)*N*Math.floor(a/m)/2;a%=m}if(b>=m){z+=N*Math.floor(b/m);b%=m}let y=a*N+b;if(y<m)return z;N=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function count(n,a,b,c,d){let w=Math.floor(2*b*d/(n*n*(c*b-a*d)));if(!w)return 0;return w+fs(w,n*b,n*n*a,n*n*a+b)+fs(w,n*d,-n*n*c,-n*n*c+d)}
function run(n){let B=n+11,events=[],V=[];for(let v=1;v<=B;v++)if(v%n){V.push(v);for(let k=0;k<=v;k++)for(let s of [-1,1]){let a=n*k+s,b=n*v;if(a<=0||2*a>=b)continue;let g=gcd(a,b);events.push([a/g,b/g,v])}}
events.push([1,2,0]);events.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let unsafe=new Uint8Array(B+1),num=V.length,X=0;for(let v of V){unsafe[v]=1;X^=v}let pa=0,pb=1,ok=new Set(),cells=new Set(),hits=0;for(let i=0;i<events.length;){const [a,b]=events[i];if(num===1&&X<n){cells.add(X);if(count(n,pa,pb,a,b)===0){ok.add(X);hits++}}let j=i;while(j<events.length&&events[j][0]*b===events[j][1]*a){let v=events[j][2];if(v){num+=unsafe[v]?-1:1;unsafe[v]^=1;X^=v}j++}pa=a;pb=b;i=j}
return {n,good:ok.size,have:cells.size,miss:Array.from({length:n-1},(_,i)=>i+1).filter(j=>!ok.has(j)),hits}}
let total=0,missing=[];for(let n=12;n<=300;n++){let r=run(n);if(r.miss.length)missing.push(r);total+=r.hits}console.log({total,missing:missing.slice(0,65),last:missing.slice(-5),ordersMissing:missing.length});
```

Three archive lenses: [S573 measure versus construction](https://github.com/eliottcassidy2000/math/commit/4871b39c75014607f54c692725b0ab808fbc097c), [old physical paired endpoint tiles](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The [near-third growing collar](https://github.com/eliottcassidy2000/proven-conjectures/commit/74bd1d56b9bc66243a210225a26d725975be51f9) gives analytic all-order clearance in a larger family; the present calculation asks for stronger *one fixed* physical interval and uses exact residue counting rather than changing the witness interval with w.

Independent replay confirms all five full bounded-core subset censuses, all sole nonprimitive AP exceptions, and the single-interval all-height totals. Extending intervals incident to 1/2 by reflection can only improve the half-interval bounds; it leaves the single-interval universal-core counts unchanged. Independent audit of the floor-sum formula confirms exact signed endpoints and the width cap.

Independent direct center-inequality replay (without floor sums) also checked orders 38,39,40,41,42,51,100,300; qualifying cell counts 213,221,236,247,276,428,1863,17217 and every stated missing-label set agree. In particular the n300 cap reaches 597, and the one-cell certificate remains exact.
