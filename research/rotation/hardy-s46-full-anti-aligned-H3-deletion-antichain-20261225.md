# Exact full deletion antichain for the anti-aligned strong ten-site board

Source [KPS S46](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67117-L67150) conjectures every positive-H3 tournament has a good vertex. The prior strong ten-site anti-aligned witness refutes that premise. Here the **entire marked inclusion-deletion profile** is exact integrally, not just the smallest budgets.

Label shore A=0..4 and B=5..9, each cyclic interval orientation by +1,+2. All A→B except return b_j→a_i whenever i+j=0 mod5. Parent H3 is Z. On a deletion card with deleted bit mask d, its H3 image in the parent is zero iff d contains any of these minimal masks:
3, 6, 12, 17, 24, 42, 69, 96, 146, 164, 192, 265, 304, 322, 384, 532, 544, 584, 641, 768.
There are ten size-two masks (cyclically adjacent pairs on one shore), ten size-three masks (a nonadjacent pair and a specified opposite shore vertex). All other cards surject primitively. The maximal surviving deletion masks are:
50, 52, 73, 74, 133, 148, 162, 169, 176, 266, 274, 290, 293, 296, 321, 328, 340, 517, 521, 577, 580, 594, 644, 650, 656.
Counts of surviving cards at deletion budgets 0..10: 1, 10, 35, 40, 5, 0, 0, 0, 0, 0, 0.

## Integral certificate

Work with raw word boundary in the distinct-vertex convention. The forbidden part J4 is eliminated with signed unit pivots, retaining the allowed part; its kernel maps onto B3. On this board rank J4=1440 and rank B3=190, with unit pivots. Raw D3 has a 191-dimensional kernel, with unit pivots; hence the integer H3 quotient is free rank one. On the 20 minimal failed cards, every kernel vector reduces to zero in the parent B3. On all 25 maximal surviving cards, some reduced kernel generator has a coordinate ±1. Since the quotient is free rank one and boundary elimination is integral, this proves primitive image. Unit pivots also make the bank work over every field. The rest follows by monotonicity of the inclusion image under nested deletion, not by Betti numbers.

Replay:
```js
const board=(m)=>{let n=2*m,g=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let v=a<m&&b>=m?+((a+b-m)%m!==0):+((b-a)%m<=(m-1)/2);g[a][b]=v;g[b][a]=1-v}return g};
const signed=(g,kills,liveMax)=>{let n=g.length,P=[Array.from({length:n},(_,i)=>[i])];for(let k=1;k<=4;k++){let now=[];for(let a of P[k-1])for(let b=0;b<n;b++)if(!a.includes(b)&&g[a.at(-1)][b])now.push([...a,b]);P.push(now)}let raw=k=>{let rows=new Map(P[k-1].map((a,i)=>[a.join(","),i]));return P[k].map(a=>{let x=new Map();for(let j=0;j<a.length;j++){let f=a.filter((_,i)=>i!==j).join(",");if(!rows.has(f))rows.set(f,rows.size);x.set(rows.get(f),j%2?-1:1)}return x})};let add=(a,b,k)=>{for(let [i,v] of b){let t=(a.get(i)||0)+k*v;if(t)a.set(i,t);else a.delete(i)}};let ins=(M,v,w)=>{while(v.size){let p=Math.max(...v.keys());if(M.has(p)){let [u,z]=M.get(p),k=-v.get(p);add(v,u,k);if(w)add(w,z,k)}else{let k=v.get(p);if(Math.abs(k)!==1)throw Error("nonunit "+k);if(k<0){for(let [i,x] of v)v.set(i,-x);if(w)for(let [i,x] of w)w.set(i,-x)}M.set(p,[v,w]);return null}}return w};let R3=raw(3),R4=raw(4),J=new Map(),B=new Map(),m=P[3].length;for(let v of R4){let a=new Map(),b=new Map();for(let [i,x] of v)(i>=m?a:b).set(i,x);let c=ins(J,a,b);if(c!==null)ins(B,c,null)}let N=(1<<n)-1,masks=P[3].map(a=>a.reduce((s,v)=>s|1<<v,0));let cert=[];for(let d of [0,...kills,...liveMax]){let M=new Map(),S=N^d,num=0,non=0,primitive=false;for(let i=0;i<R3.length;i++)if((masks[i]&S)===masks[i]){let c=ins(M,new Map(R3[i]),new Map([[i,1]]));if(c===null)continue;num++;for(let p of [...B.keys()].sort((a,b)=>b-a))if(c.has(p))add(c,B.get(p)[0],-c.get(p));if(c.size){non++;if([...c.values()].some(x=>Math.abs(x)===1))primitive=true}}cert.push({d,num,non,primitive})}return {J:J.size,B:B.size,cert}};
const kills=[3,6,12,17,24,42,69,96,146,164,192,265,304,322,384,532,544,584,641,768];
const maxLive=[50,52,73,74,133,148,162,169,176,266,274,290,293,296,321,328,340,517,521,577,580,594,644,650,656];
const R=signed(board(5),kills,maxLive);
if(R.J!==1440||R.B!==190||R.cert[0].num!==191)throw Error("parent");
for(let r of R.cert.slice(1,1+kills.length))if(r.non)throw Error("kill");
for(let r of R.cert.slice(1+kills.length))if(!r.primitive)throw Error("survivor");
for(let d=0;d<1024;d++){
 let failed=kills.some(k=>(d&k)===k), live=maxLive.some(k=>(d&k)===d);
 if(failed===live)throw Error("antichain completeness");
}
console.log(R);
```

The result distinguishes the image of a deletion card from its absolute H3, which may retain invisible classes. It gives a precise scope to the [earlier two-deletion census](https://github.com/eliottcassidy2000/each-problem/commit/88403f743ce97f3ebf1eafbd101082dba1500331). The 20 minimal kills and 25 maximal survivors serve as two dual finite boundary families, analogous to [Gauss's typed private-amplitude bank](https://github.com/eliottcassidy2000/each-problem/commit/046f0780217f3aef88b3df75b9f88671b8d6e09b), but here they test an actual integral image. No universal β3 bound is inferred.
