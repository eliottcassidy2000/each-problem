# Transfer 0167–0169: a five-port support complex for the oriented return class

- [S51h](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): isolate the actual boundary subspace rather than assert a dimension-three structural explanation.
- [S51i](https://github.com/eliottcassidy2000/math/commit/0c97276f73690ce0661c8baa30eeb310c4c7e1cd): all star generators kill the proposed boundary quotient, while Hamilton-path-only telescopes leave variable dimension.
- [S51j](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): Euler plus all Hamilton-path telescopes still leave a varying quotient. Retain the exact named side condition before moving to a smaller observable.

## Exact support monotone function

Use the [anti-aligned matching](https://github.com/eliottcassidy2000/each-problem/commit/b95ee99b7abbe89fb7a2e5c57ae4586134848826) b_{−i}→a_i between cyclic five-tournaments. Normalize cross-shore deletion to a₀,bⱼ. Allow all chain words except that ABAB words must use a middle return mark from S⊂{0,1,2,3,4}. Then the integral image of the resulting 3-cycles in the parent H₃ is Z precisely when S contains at least one inclusion-minimal mask in the following table; otherwise the image is zero.

| j | Minimal masks of allowed middle A labels |
|---|---|
| 0 | {1,2} or {1,3} |
| 1 | ∅ |
| 2 | {1} |
| 3 | {3} |
| 4 | ∅ |

The table is unchanged if BABA is forbidden or allowed. In particular, when the same return pair is deleted, mark 1 alone is insufficient even if all BABA paths are retained. Every nonzero representative must use mark 1 and at least one of marks 2 and 3. A separate offset needs only one named return: mark 1 at j=2, mark 3 at j=3. Subject to those masks, there are primitive representatives (not just nonzero images). Masks describe support, not sufficient statistics of arbitrary chains.

## Unit-pivot replay

For each normalized card and mask, remove only the forbidden support columns from raw D₃, keeping its complete row set. A signed column elimination with unit pivots tracks the full integer kernel. Reduce kernel vectors against the parent raw D₄ lattice. The parent H₃ is infinite cyclic: each nonzero residual is a multiple of one primitive vector and has the same first nonzero row. The gcd of those coordinates is always 0 or 1. All 320 mask instances (two policies for BABA, 160 each) pass unit-pivot checks.

The [peer perfect-return census](https://github.com/eliottcassidy2000/each-problem/commit/1967f0051cfe823f9c8ad93df4d0576ce77e4920) certifies group and maps when *all* paths are admitted; this asks which literal ports can realize those maps. The Boolean mask complex is a condition on existence of representatives. It does not assert that five scalar sums determine the class.

```js
function exact(d,del=-1,forbidden=false,cycle=false,rets=1n,mode=0){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==Boolean((rets>>BigInt(5*Math.min(i,j)+Math.max(i,j)-5))&1n));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let images=[];if(cycle){for(const item of cycle){const [gone,mask]=item;const we=V.filter(j=>!gone.includes(j));let ps=we.map(v=>[v]);for(let t=0;t<3;t++)ps=ps.flatMap(w=>we.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
if(mode===1)ps=ps.filter(w=>!w.some((x,i)=>i&&w[i-1]>=5&&x<5));if(mode===2)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=1);if(mode===3)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=2);if(mode===4)ps=ps.filter(w=>w[0]<5&&w[1]<5&&w[2]>=5&&w[3]>=5);if(mode>=5){ps=ps.filter(w=>{const t=w.map(v=>v<5?"A":"B").join("");return (mode===9||t!=="BABA")&&(t!=="ABAB"||((mask>>w[2])&1));});}const K=new Map();let pvt=[],ncyc=0;function put(x,k,t){let v=(x.get(k)||0n)+t;if(v)x.set(k,v);else x.delete(k);}
for(const w of ps){let x=new Map(),z=new Map([[enc(w),1n]]);for(let j=0;j<4;j++){const v=w.filter((_,i)=>i!==j);if(v.some((a,i)=>i&&a===v[i-1]))continue;put(x,enc(v),j%2?-1n:1n);}let done=false;while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=K.get(k);if(!b){if(a!==1n&&a!==-1n)return {knonunit:String(a)};K.set(k,[a===1n?x:new Map([...x].map(([k,v])=>[k,-v])),a===1n?z:new Map([...z].map(([k,v])=>[k,-v]))]);done=true;break;}for(const [k,v] of b[0])put(x,k,-a*v);for(const [k,v] of b[1])put(z,k,-a*v);}if(!done){ncyc++;const cnt=[...z.keys()].filter(k=>((k>>12)&15)<5&&((k>>8)&15)>=5&&((k>>4)&15)<5&&(k&15)>=5).length, sz=z.size; const ans=add(z,false);if(ans!==0n)pvt.push([enc(w),Number(ans),sz,cnt]);}}
let strong=we.every(i=>{let S=new Set([i]);for(const x of S)for(const y of we)if(E(x,y))S.add(y);return S.size===we.length});images.push([gone,pvt.length,pvt.reduce((g,[_,t])=>{t=Math.abs(t);while(t){let u=g%t;g=t;t=u;}return g;},0),strong,ncyc,pvt.sort((a,b)=>a[2]-b[2]).slice(0,2)]);}}
return {r:B.size,p:p.length,images};}
const req=Array.from({length:5},(_,j)=>Array.from({length:32},(_,m)=>[[0,5+j],m])).flat();
for(const mode of [8,9]){
  const a=exact(4,-1,false,req,2236929n,mode);
  if(!a.images)throw Error("nonunit pivot");
  for(let j=0;j<5;j++){
    const z=a.images.slice(j*32,j*32+32).map(q=>q[2]);
    if(z.some(i=>i>1))throw Error("nonprimitive");
    console.log(mode,j,z.map((g,m)=>g?m:-1).filter(m=>m>=0&&!z.some((g,k)=>g&&k!==m&&(k&m)===k)));
  }
}
```
