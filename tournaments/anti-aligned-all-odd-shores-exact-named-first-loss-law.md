# All anti-aligned odd shores: a fixed primitive H3 class and exact first-loss law

This strengthens the [universal folded-order detector](https://github.com/eliottcassidy2000/each-problem/commit/5b65282b6f4463f26c4cc9300ffa2ee0b5d32138) to an actual common named class and a sharp threshold at every size, extending the [five-/seven-shore exact deletion laws](https://github.com/eliottcassidy2000/each-problem/commit/89113f974e19a7912817d98562936ffdfb1d7099).

**Theorem (regular and distinct paths, integral and all fields).** In the anti-aligned matched cyclic-shore tournament T_m on 4m+2 vertices, all local matched-directed-triple cycles represent **one fixed primitive element z_m∈H3(T_m;Z)**. Every deletion of fewer than m vertices has z_m in its inclusion image. At exactly m deletions, z_m fails to lie in the image precisely for the 2(2m+1) sets deleting m consecutive labels on ONE shore; all other cards retain it. This is a statement about the specified primitive class, not a claim that H3 is rank one or that the failed cards have zero H3.

## 1. Local repairs identify the triple classes

The 21-term motif from the earlier detector is invariant in homology under cyclic relabeling of its three matched pairs and under exchanging the two shores and reversing the path (degree-three sign +1). On the anti-aligned board on four matched labels with directed triangles (0,1,2) and (0,1,3), both cycles are homologous integrally. The remaining arc 2→3 can be chosen without loss of generality by interchanging these triangles. The exact unit-pivot replay below verifies the differences lie in raw D4 image in BOTH conventions. Since each difference is an allowed cycle, any allowed 4-chain filling it is automatically in Ω4; keeping the forbidden rows is essential. These certificates therefore apply on every induced copy in any larger board.

All directed triangles of a cyclic interval shore are connected by shared-edge moves. In cyclic order their three positive gaps a,b,c satisfy a+b+c=2m+1 and each≤m. Move the first vertex back until a=m (decreasing c), then the third forward until b=m (decreasing c); the final gaps are (m,m,1), all intermediate gaps remain legal. Such a triangle can rotate one step by moving the first, second, third vertices forward successively: the respective gap triples remain bounded by m when m≥2. For m=1 there is just one triple. Each single-vertex change keeps the other two vertices and their edge. Thus by the four-label local repair all motif cycles agree as the same class z_m. The universal W evaluates 1, proving it is primitive. Any deletion leaving a matched directed triple retains this actual class. Shore-exchange/reversal and simultaneous rotation fix it.

## 2. Mixed first-budget deletion repair at every m

If at most m vertices are deleted, either at least m+2 matched labels survive, or exactly m distinct labels were broken and the m+1 intact labels form a transitive subset. In the latter case transitivity forces a consecutive interval, because its source has exactly m cyclic outneighbors. Rotate to the situation where broken labels are 0,...,m−1, intact labels m,...,2m.

If both shores are used by the deletion, pick distinct broken labels b,a with B_b and A_a still present (one deleted A_b, one deleted B_a). By the shore-exchange/reversal symmetry assume b<a. Choose common intact labels
x=m+b, y=m+b+1, t=m+a+1.
These are distinct, in the intact interval, and the five labels (b,a,x,y,t) induce exactly the cyclic interval tournament on five labels: b→a,x; a→x,y; x→y,t; y→t,b; t→b,a. Hence the paired ten-site subboard is literally the anti-aligned five-shore board. Its **mixed 12-term cycle** surviving A_0,B_1 deletion (the earlier finite motif) embeds into the card. The local exact replay below shows this mixed cycle homologous to the matched-triple motif on (1,2,4) inside the full five-shore board, in both path conventions. Its image is therefore z_m. If a<b, the exchange/reversal symmetry fixes z_m and returns the same conclusion. This proves every mixed first-budget card survives, including those with no matched directed triangle.

## 3. Same-shore first-budget failure by seven-term restricted coboundary

If m consecutive labels are removed on just A, rotate so the remaining A labels are 0,...,m (all half-bit 0), with B unchanged. The previously constructed raw 3-cochain W becomes a literal coboundary on this card. Restrict to folded patterns of allowed 3paths with every A half-bit zero. Their raw faces are encoded by the same compressed-rank base-20 rule, now with length three. Define U on them by exactly seven nonzero coordinate values:
```js
const U=new Map([[3267,1],[1671,1],[1309,-1],[551,1],[549,1],[405,1],[151,1]]);
```
A direct finite check of all 236 allowed 3-path patterns of at most four labels with A half-bit zero verifies W(P)=U(∂P). Consequently no cycle on the card has W-value 1, so its image cannot contain z_m. Apply the shore-exchange/reversal symmetry for deletion on B. These are exactly the 2(2m+1) named failures. This uses a cochain obstruction and does not infer the card's Betti number.

## Exact replay for the local fillings

```js
const motif=[["4769",1],["4729",-1],["4617",1],["4197",1],["4172",1],["1976",1],["4129",1],["1946",-1],["1246",1],["2697",1],["2617",-1],["2417",1],["2461",1],["1769",-1],["1269",1],["1729",1],["4697",-1],["2976",-1],["2476",1],["2946",1],["1294",1]];
const mix=[["4187",1],["2458",1],["1258",1],["4158",1],["4175",1],["2475",1],["2375",-1],["1237",-1],["1235",1],["1375",1],["2487",1],["1287",1]];
function local(n,distinct){
 let A=Array.from({length:n},()=>Array(n).fill(false));
 if(n===3||n===4){
  for(let [a,b] of n===3?[[0,1],[1,2],[2,0]]:[[0,1],[1,2],[2,0],[1,3],[3,0],[2,3]])A[a][b]=true;
 }else for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b&&(b-a+n)%n<n/2)A[a][b]=true;
 const E=(u,v)=>{let a=u%n,b=v%n,X=u<n,Y=v<n;if(X!==Y)return X?a!==b:a===b;
  return a!==b&&(X?A[a][b]:A[b][a])};
 const enc=p=>p.reduce((a,v)=>16*a+v,1),B=new Map();
 function add(x,k,v){let a=(x.get(k)||0)+v;if(!Number.isSafeInteger(a))throw Error("integer");
  if(a)x.set(k,a);else x.delete(k)}
 function reduce(x,write){while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=B.get(k);
  if(!b){if(!write)return x;if(Math.abs(a)!==1)throw Error("nonunit");
   if(a===-1)for(let [j,v] of x)x.set(j,-v);B.set(k,x);return new Map()}
  for(let [j,v] of b)add(x,j,-a*v)}return x}
 function rec(P){if(P.length===5){let x=new Map();
  for(let i=0;i<5;i++){let q=P.filter((_,j)=>j!==i);
   if(q.some((v,j)=>j&&v===q[j-1]))continue;
   add(x,enc(q),i%2?-1:1)}reduce(x,true);return}
  for(let v=0;v<2*n;v++)if(E(P.at(-1),v)&&(!distinct||!P.includes(v)))rec([...P,v]);
 }
 for(let v=0;v<2*n;v++)rec([v]);
 function cycle(t){let [a,b,c]=t,perm={1:a,2:b,4:c,6:n+a,7:n+b,9:n+c};
  return motif.map(([w,v])=>[[...w].map(x=>perm[x]),v])}
 function equal(X,Y){let x=new Map;for(let [p,v] of X)add(x,enc(p),v);
  for(let [p,v] of Y)add(x,enc(p),-v);if(reduce(x,false).size)throw Error("not homologous")}
 if(n===3){let z=cycle([0,1,2]);equal(z,cycle([1,2,0]));equal(z,cycle([2,0,1]));
  equal(z,z.map(([p,v])=>[[...p].reverse().map(v=>(v+n)%(2*n)),v]));}
 if(n===4)equal(cycle([0,1,2]),cycle([0,1,3]));
 if(n===5)equal(motif.map(([p,v])=>[[...p].map(Number),v]),
                mix.map(([p,v])=>[[...p].map(Number),v]));
}
for(let distinct of [false,true])for(let n of [3,4,5])local(n,distinct);
```

The restricted-coboundary check reuses exactly W, encode, arcs from the [full universal detector replay](https://github.com/eliottcassidy2000/each-problem/commit/5b65282b6f4463f26c4cc9300ffa2ee0b5d32138). Append:

```js
const U=new Map([[3267,1],[1671,1],[1309,-1],[551,1],[549,1],[405,1],[151,1]]);
let hits=0;
for(let r=1;r<=4;r++)for(let f=0;f<(1<<r);f++){
 let E=arcs(r,f),V=Array.from({length:2*r},(_,i)=>i).filter(v=>v>=r||!(f>>v&1));
 function rec(P,mask){
  if(P.length===4){if(mask!==((1<<r)-1))return;let s=0;
   for(let i=0;i<4;i++){let q=P.filter((_,j)=>j!==i);
    if(q.some((v,j)=>j&&v===q[j-1]))continue;
    s+=(i%2?-1:1)*(U.get(encode(q,r,f))||0)}
   if(s!==(W.get(encode(P,r,f))||0))throw Error("restricted coboundary");
   hits++;return}
  for(let v of V)if(E(P.at(-1),v))rec([...P,v],mask|1<<(v%r));
 }
 for(let v of V)rec([v],1<<(v%r));
}
if(hits!==236)throw Error("patterns");
```

This proves exact all-order first-loss resilience of a single primitive class on the strong family, not just survival of a quotient or an extrapolated Betti rank. The [nonstrong equality classification](https://github.com/eliottcassidy2000/each-problem/commit/902036ad0d6a684d069a9f7f76921fe6965b3064) has the same minimum construction order and first-loss count for the corresponding r=m−1, but the strong family is a different graph and global strong minimality is still open.
