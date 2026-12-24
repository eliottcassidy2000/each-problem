# Transfer 0161–0163: exact two-vertex erasure spectrum of the perfect return matchings

- [S51b](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e): the projection onto bad edges falsely sees dependence; retain the full row bank before drawing a rank conclusion.
- [S51c](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): the flip exposes a normalized H₁ witness cocycle in the reported tests; a normalized detector, not a dimension alone, records survival.
- [S51d](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): hidden-lift obstruction space was tested separately from its proposed dimension bound.

## Result

Start with the two cyclic five-tournaments (offsets +1,+2 in each shore). All arcs go from A to B except for the perfect return matching b_{p(i)}→a_i. The [peer full matching census](https://github.com/eliottcassidy2000/each-problem/commit/1967f0051cfe823f9c8ad93df4d0576ce77e4920) gives H₃=Z and every single vertex deletion an integral isomorphism. The eight independent-rotation types are shown below. Survivors and failures refer to two-vertex deletions; the 45 unlabelled-by-order pairs are kept physically named.

| Matching p | primitive survivors | within either shore (of 20) | across shores (of 25) | ends of a return (of 5) |
|---|---:|---:|---:|---:|
| 01234 | 20 | 10 | 10 | 0 |
| 01243 | 25 | 10 | 15 | 3 |
| 01342 | 30 | 10 | 20 | 5 |
| 01432 | 29 | 10 | 19 | 4 |
| 02143 | 23 | 10 | 13 | 3 |
| 02413 | 25 | 10 | 15 | 5 |
| 03142 | 25 | 10 | 15 | 5 |
| 04321 | 35 | 10 | 25 | 5 |

Every surviving card has H₃=Z and its map to the parent is an integral isomorphism. Every other card has H₃=0, not merely a zero inclusion. In all eight types the within-shore survivor pairs are exactly cyclic distance two, or equivalently those leaving a directed triangle on that shore. The anti-aligned matching p(i)=−i is the only rotation type retaining all 25 cross-shore deletions. The aligned matching retains precisely j−i≡±1 mod 5 for deleted pair a_i,b_j, and none of its paired endpoints. Thus all 45 cards can stay strongly connected but homology still distinguishes the wiring sharply.

## Exact certificate

Generate raw boundary columns with all regular faces retained, including forbidden faces; path rows are base-16 vertex strings prefixed with a leading 1. Ascending pivot order, alternating signs, all unit integer pivots. On each card, tracking the full integral kernel of D₃ gives the entire 3-cycle lattice (a dependent input column produces one kernel vector with coefficient one in its new input position). Reduce these vectors against the full parent D₄ lattice, and take the gcd of the absolute first nonzero residual coordinates. By the peer theorem the parent reduced H₃ subgroup is cyclic, so all nonzero residues are in one rank-one subgroup and have the same first nonzero row. Thus gcd 1 certifies primitive image and gcd 0 certifies zero. Independently compute each card rank as |A₃|−rank D₃−rank D₄+rank forbidden(D₄); both raw D₄ computations have only unit pivots, so the boundary groups in the cycles are saturated. All 360 cards have the observed pair (rank,gcd) equal to (1,1) or (0,0). The replay also checks strong connectivity on each card.

```js
function scan(d,del=-1,forbidden=false,cycle=false,rets=1n){
const V=Array.from({length:10},(_,i)=>i).filter(i=>!(Array.isArray(del)?del.includes(i):i===del)),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==Boolean((rets>>BigInt(5*Math.min(i,j)+Math.max(i,j)-5))&1n));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let images=[];if(cycle){for(const gone of cycle){const we=V.filter(j=>!gone.includes(j));let ps=we.map(v=>[v]);for(let t=0;t<3;t++)ps=ps.flatMap(w=>we.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const K=new Map();let pvt=[],ncyc=0;function put(x,k,t){let v=(x.get(k)||0n)+t;if(v)x.set(k,v);else x.delete(k);}
for(const w of ps){let x=new Map(),z=new Map([[enc(w),1n]]);for(let j=0;j<4;j++){const v=w.filter((_,i)=>i!==j);if(v.some((a,i)=>i&&a===v[i-1]))continue;put(x,enc(v),j%2?-1n:1n);}let done=false;while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=K.get(k);if(!b){if(a!==1n&&a!==-1n)return {knonunit:String(a)};K.set(k,[a===1n?x:new Map([...x].map(([k,v])=>[k,-v])),a===1n?z:new Map([...z].map(([k,v])=>[k,-v]))]);done=true;break;}for(const [k,v] of b[0])put(x,k,-a*v);for(const [k,v] of b[1])put(z,k,-a*v);}if(!done){ncyc++;const ans=add(z,false);if(ans!==0n)pvt.push([enc(w),Number(ans)]);}}
let strong=we.every(i=>{let S=new Set([i]);for(const x of S)for(const y of we)if(E(x,y))S.add(y);return S.size===we.length});images.push([gone,pvt.length,pvt.reduce((g,[_,t])=>{t=Math.abs(t);while(t){let u=g%t;g=t;t=u;}return g;},0),strong,ncyc]);}}
return {r:B.size,p:p.length,images};}
const V=Array.from({length:10},(_,i)=>i);
const cards=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j]));
for(const p of ['01234','01243','01342','01432','02143','02413','03142','04321']){
  const m=[...p].reduce((w,x,i)=>w|(1n<<BigInt(5*i+Number(x))),0n);
  const X=scan(4,-1,false,cards,m);
  if(!X.images)throw Error('nonunit parent/kernel');
  const out=[];
  for(const [g,_,im,strong] of X.images){
    const I=scan(3,g,false,false,m), D=scan(4,g,false,false,m), F=scan(4,g,true,false,m);
    if(I.nonunit||D.nonunit||F.nonunit||!strong)throw Error('nonunit or connectivity');
    const h=I.p-I.r-D.r+F.r;
    if(h!==im||h>1)throw Error('nonprimitive or nonzero dead card'); 
    if(h)out.push(g);
  }
  console.log(p,out.length,out);
}
```

Rotational census: act on a permutation by independent cyclic rotations on its argument and value; choose lexicographically least word in each orbit. The eight listed words are the minima among the 120 permutations. These are rotation types, not a claim that no additional isomorphisms exist.
