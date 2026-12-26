# Exact first three-mark spectrum window

For tournaments admitting k disjoint directed odd cycles, let H be the Hamilton-path count. The [sharp stabilization theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f9870c982ab1ddcbfa8a8a1eae9059fd5229dee) gives the first stable mark count at the ceiling C=97/27: J_C=4. Here is the full stable window, in increasing order:

    1, 5/3, 17/9, 23/9, 25/9, 3, 85/27, 29/9, 31/9, 289/81, 97/27.

For k<4 remove 289/81 unless k≥4, remove 85/27 and 97/27 unless k≥3, remove 17/9,23/9,25/9,29/9,31/9 unless k≥2, and remove 5/3 unless k≥1. The value 3 persists for all k by using a single unmarked triangle. The four-mark entry 289/81 strictly precedes the first strong three-mark factor 97/27.

## Why this is finite

Use [Busch's exact strong-tournament minimum](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), namely 3·5^((n−3)/3), 5^((n−1)/3), 9·5^((n−5)/3) for n≡0,1,2 mod 3 respectively. These are 15,25,45,75,125 at n=6,7,8,9,10 and grow thereafter. This immediately implements the peer's logarithmic vertex kernel at this particular ceiling.

- An unmarked nonneutral SCC can only be H3.
- One mark allows H≤10, hence order ≤5. Removing the neutral triangle leaves H5 and H9; the prior mixed four-plus-singleton bank checks the only eligible strong five-types.
- Two marks allow H≤32, and order ≤7. Fix two cyclic triples, and on order seven attach one literal singleton. The 512 six-site masks and 32,768 seven-site masks exhaust the possibilities, since every directed odd cycle contains a directed triangle. Read H only on strong charts. For H=17,23,27,29,31 the six-site types are respectively {83}, {81,147}, {80,176}, {153,154,177,181}, {146,149}. At order seven the detectable counts are H27 (18 charts, type171), H29 (72 charts, types163/295), H31 (54 charts, type299).
- Three marks allow H≤97, and force n=9. The [strong-pack minimum and equality theorem](https://github.com/eliottcassidy2000/each-problem/commit/b7b8fa0029fe194c345b5a16f49bdc101442ab48) gives H97, uniquely.
- Four marks in a single SCC exceed this window by the same recurrence.

It remains to multiply factors, not to enumerate new tournaments. The only new products of nonneutral factors below the cutoff are (5/3)²=25/9, (5/3)(17/9)=85/27, and (17/9)²=289/81. The smallest product of three nonneutral factors is (5/3)³>97/27. Every normalized value contains a reduced power-of-three denominator with precisely the minimal mark counts stated above, with 3 realizable using zero marks. This exhausts all orders, conditional only on the cited established minima and the literal replay.

Three comparisons: the [fractional Cayley ruler](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749) suggests a log scale where component products become sums, but not all intermediate values are realized. The [filtered Mondrian cycles](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) motivate checking literal supports in each surviving layer, here the two marked triples rather than all seven-site boards. The [gate ghost channel](https://github.com/eliottcassidy2000/math/commit/a26fc6391dbeb3b44f363b79698ea61773c25da0) separates finite branches from exceptional escape routes; Busch's order cut is what removes the higher-order escape here. No full Chan–Pak claim.

## Replay

```javascript
const arc=(a,u,v)=>a[u]|=1<<v;
function tri(a,u){arc(a,u,u+1);arc(a,u+1,u+2);arc(a,u+2,u);}
function mk(a,n,edges,m){let b=a.slice();while(b.length<n)b.push(0);edges.forEach(([u,v],i)=>m>>i&1?arc(b,u,v):arc(b,v,u));return b;}
function h(a){let n=a.length, N=1<<n, d=new Int32Array(n*N);for(let j=0;j<n;j++)d[n*(1<<j)+j]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(d[n*s+j])for(let q=a[j]&~s;q;q&=q-1){let bit=q&-q;d[n*(s|bit)+31-Math.clz32(bit)]+=d[n*s+j];}return d.slice(-n).reduce((x,y)=>x+y,0);}
function can(a){let n=a.length,b=Infinity;function go(p,k){if(p.length===n){let m=0,i=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++,i++)m+=((a[p[u]]>>p[v])&1)*2**i;b=Math.min(b,m);return;}for(let u=0;u<n;u++)if(!(k>>u&1))go(p.concat(u),k|1<<u);}go([],0);return b;}
let a=[0,0,0,0,0,0];tri(a,0);tri(a,3);
const E=Array.from({length:9},(_,i)=>[Math.floor(i/3),3+i%3]);
const F=Array.from({length:6},(_,i)=>[i,6]);
function strong(a){let R=1;for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(R>>i&1)R|=a[i];if(R!==(1<<a.length)-1)return false;R=1;for(let k=0;k<a.length;k++)for(let i=0;i<a.length;i++)if(a[i]&R)R|=1<<i;return R===(1<<a.length)-1;}

const hist=[{},{}];
function collect(j,b){if(!strong(b))return;let H=h(b);if(H>31)return;const r=hist[j][H]??={N:0,types:new Set()};r.N++;r.types.add(can(b));}
for(let m=0;m<512;m++){const b=mk(a,6,E,m);collect(0,b);for(let k=0;k<64;k++)collect(1,mk(b,7,F,k));}
console.log(hist.map(x=>Object.fromEntries(Object.entries(x).map(([H,r])=>[H,[r.N,[...r.types].sort((a,b)=>a-b)]]))));
```
