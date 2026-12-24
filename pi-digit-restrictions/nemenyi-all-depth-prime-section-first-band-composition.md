# All-depth pointwise section: exact first-band composition law

Archive second pass 388, canonical index 5417. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md), distinct from the earlier [binary section count and distance](https://github.com/eliottcassidy2000/each-problem/commit/29ab89ed6e2e127cfd61f89d360d574c7ecaa16e). At p^a, period T=pN, N a p-power, let reduced degree bound k−1=N+s−1, 1≤s≤N. The lifted degree bound is N+s−1+(a−1)φ(T). The following exact composition enumerator is independent of section and depth, requires a full alphabet, and tracks the frequencies of all p symbols rather than just the number of coherent words.

Lucas gives f(uN+v)=g(v)+u h(v), u∈F_p, v∈[0,N), where g is arbitrary on N and h∈C(N,s)=ker Delta^s. Anchor g(0)=0. Primitive period T iff h≠0, since otherwise the word repeats its lower N part. Each active lane h(v)≠0 visits every field symbol exactly once; each inactive lane is constant. Hence **every primitive first-band word contains all p symbols**, and its minimum symbol count is at least the number of active lanes. In fact if there is any constant lane, every additional symbol count is a multiple of p. Thus an alphabet missing even one symbol cannot realize a primitive word anywhere in this entire first band.

Let A_w count h∈C(N,s) of weight w. Put Q=Π_j X_j and R=Σ_j X_j^p. By cyclic translation, A_w w/N of these words have h(0)≠0, A_w(N−w)/N have h(0)=0. The entire anchored primitive composition enumerator is
```
Σ_(w≥1) A_w [ (w/N) p^(w−1) Q^w R^(N−w)
             + ((N−w)/N) p^w Q^w X_0^p R^(N−w−1) ].
```
Omit the second term at w=N. Proof: each active lane supplies Q, independent of its free constant, with p choices of g(v) except that g(0) is fixed. Each inactive unanchored lane supplies R; the inactive marked lane supplies X_0^p. This also proves the exact count after setting X_j=1: p^(N−1)(p^s−1). At s=1 all nonzero h are constant, so every primitive word has exactly N copies of every symbol and there are (p−1)p^(N−1). In particular all first-entry primitive section values at every depth are perfectly balanced. The alphabet can be arbitrary unique representatives but this is frequency modulo p, not a real Gaussian assumption. The formula handles N=1 directly.

For p=3,T=9,N=3 and s=1,2,3 the full composition bank has respectively 1,4,10 distinct histograms with multiplicities summing to 18,72,234. For binary T=8 the four strata have 1,3,3,7 histograms with totals 8,24,56,120. All eight strata verified by direct finite difference scans, including p=5,T=5. This first-band argument does not settle what happens above k=2N, where top-digit polynomials can omit symbols.

Replay:
```js
function hist(p,N,s){let T=p*N,k=N+s,mod=x=>(x%p+p)%p,W=new Map();
function add(map,v,m=1){let a=v.join(",");map.set(a,(map.get(a)||0)+m)}
for(let h=0;h<p**N;h++){let a=[],z=h;for(let i=0;i<N;i++){a.push(z%p);z=Math.floor(z/p)}
let d=a.slice();for(let j=0;j<s;j++)d=d.map((x,i)=>mod(d[(i+1)%N]-x));if(d.some(Boolean))continue;
let w=a.filter(Boolean).length;if(!w)continue;let key=[w,a[0]?1:0].join(",");W.set(key,(W.get(key)||0)+1)}
let expected=new Map();for(let [key,m]of W){let [w,anch]=key.split(",").map(Number),v=Array(p).fill(w),free=N-w-(anch?0:1);if(!anch)v[0]+=p;
for(let b=0;b<p**free;b++){let z=b,c=v.slice();for(let j=0;j<free;j++){c[z%p]+=p;z=Math.floor(z/p)}add(expected,c,m*p**(w-anch))}}
let actual=new Map();for(let x=0;x<p**(T-1);x++){let a=[0],z=x;for(let i=1;i<T;i++){a.push(z%p);z=Math.floor(z/p)}if(a.every((v,i)=>v===a[i%N]))continue;
let d=a.slice();for(let j=0;j<k;j++)d=d.map((x,i)=>mod(d[(i+1)%T]-x));if(d.some(Boolean))continue;let v=Array(p).fill(0);for(let t of a)v[t]++;add(actual,v)}
if(actual.size!==expected.size||[...actual].some(([k,v])=>expected.get(k)!==v))throw Error("bad");
return [p,N,s,actual.size,[...actual.values()].reduce((x,y)=>x+y,0)]}
for(let [p,N] of [[2,4],[3,3],[5,1]])for(let s=1;s<=N;s++)console.log(hist(p,N,s));
```

Three historical lenses: [Pisano ramified attachment](https://github.com/eliottcassidy2000/math/commit/94f5716c76a1056590bd70acd8cefc15f41654f2), [second fresh ternary digit](https://github.com/eliottcassidy2000/math/commit/0b533933b35e4c00b87fdfa3bfcad12170294271), [Lucas/Catalan residues](https://github.com/eliottcassidy2000/math/commit/a67038bf27d23f2c65f3e8ef87e4ec8084c3d5e8). The [peer reflected ternary gain code](https://github.com/eliottcassidy2000/each-problem/commit/c3d6f97adc0077c38a7e16f68c953bb309925391) has a separate fiber for zero pairs, analogous to the inactive constant lanes here. No claim on pi or general sparse alphabet interpolation.
