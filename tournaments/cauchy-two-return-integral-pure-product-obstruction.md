# Two-return H3: all disjoint pairs retain integral deletion maps; pure products have a sharp four-type obstruction

In response to [Transfer 158–160](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc). Normalize 5→0 and the second return b→a. Independent rotations and swapping which return is normalized leave eight disjoint types with a=1,2 and b=6,7,8,9. Exact integer unit-pivot calculations on each board and all its ten deletions give H3=Z and every image gcd=1. This independently agrees with the full labeled peer census. Each shore contains two edge-disjoint Hamilton cycles (steps 1 and 2), so any one arc loss retains strong connectivity; any one vertex deletion also leaves each shore strong (a directed four-cycle remains) and at least one return.

**New distinction:** in four of eight disjoint types the primitive nonzero deletion map is NOT witnessed by a single pair of simple directed cycles whose entire Cartesian product lies in a forward ordinal subjoin. Exhaustively enumerating every simple cycle in each shore gives this table of deletions lacking such a unit product:
- (a,b)=(1,6),(1,9),(2,7),(2,8): none.
- (1,7): v=6.
- (1,8): v=9.
- (2,6): v=1.
- (2,9): v=1.

For those four cards, the full kernel computation still gives primitive image gcd 1. This separates the exact physical homology retention theorem from the simpler pure tensor-product method. The search enumerates each simple directed cycle once up to rotation. A pair is eligible iff it avoids both reversed cross-pairs; its concatenated edge-pair chain is then an integral GLMY cycle. The raw D4 quotient's first nonzero residual is ±1 exactly when that coordinate is a unit, sufficient to certify a primitive class. To distinguish no unit residual from no primitive class in the product family, note that the rank-one H3 line has a generator with first nonzero coordinate ±1 because the full deletion image gcd is 1. Thus every primitive product on this line would have passed the unit test.

The other four rotational types share an endpoint: a=0,b=6 or 7, or a=1 or 2,b=5. They fail full retention: the adjacent-offset cases have two zero deletion maps; the distance-two cases have full H3=0. In these cases unit-pivot ranks still establish the assertions integrally.

The following standalone replay adapts the owner's raw-boundary unit-pivot algorithm, adds tracked integral kernel elimination to get the gcd of actual image coordinates, and enumerates pure product cycles. For every tested board and deletion all three raw matrix ranks used unit pivots; the raw D4 image is saturated in the ambient regular chain group. Its intersection with the allowed cycles is saturated there. The tracked D3 elimination generates an integral kernel basis, since each pivot is a unit. All nonzero residuals of cycles lie in one rank-one subgroup of the free quotient when H3=Z, so their first nonzero coordinate is a common coordinate; gcd 1 proves that the deletion image is primitive and is the full group.
```js
function twoReturn(a,b) {
const E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==((Math.min(i,j)===0&&Math.max(i,j)===5)||(Math.min(i,j)===a&&Math.max(i,j)===b)));
const enc=w=>w.reduce((x,y)=>16*x+y,1);
function exact(d,del=-1,forbidden=false){
 const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
 const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
 for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
 return {r:B.size,p:p.length,add};
}
const ranks=[];let full;
for(let v=-1;v<10;v++){const A=exact(3,v),B=exact(4,v),C=exact(4,v,true);if(v===-1)full=B;if(A.nonunit||B.nonunit||C.nonunit)return {a,b,v,A:A.nonunit,B:B.nonunit,C:C.nonunit};ranks.push(A.p-A.r-B.r+C.r)}
function cycles(base,v){let out=[];function rec(s){if(s.length>=3&&E(s.at(-1),s[0]))out.push(s);if(s.length===5)return;for(let i=base;i<base+5;i++)if(i!==v&&!s.includes(i)&&(!s.length||i>s[0]&&E(s.at(-1),i)))rec([...s,i])}rec([]);return out}
const witnesses=[];for(let v=0;v<10;v++){let pick=null;outer:for(const A of cycles(0,v))for(const B of cycles(5,v)){if((A.includes(0)&&B.includes(5))||(A.includes(a)&&B.includes(b)))continue;let x=new Map();for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)x.set(enc([A[i],A[(i+1)%A.length],B[j],B[(j+1)%B.length]]),1n);let h=full.add(x,false);if(h===1n||h===-1n){pick=[A,B,String(h)];break outer}}witnesses.push(pick)}
function kernelCoords(v){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==v);let P=V.map(i=>[i]);for(let i=0;i<3;i++)P=P.flatMap(w=>V.filter(j=>E(w.at(-1),j)).map(j=>[...w,j]));
const K=new Map();let gcd=0n;const g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a};
const subtract=(x,y,a)=>{for(const [k,w] of y){let t=(x.get(k)||0n)-a*w;if(t)x.set(k,t);else x.delete(k)}};
for(const w of P){let x=new Map(),u=new Map([[enc(w),1n]]);for(let j=0;j<w.length;j++){const q=w.filter((_,i)=>i!==j);if(q.some((z,i)=>i&&z===q[i-1]))continue;const k=enc(q),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k)}while(x.size){const k=Math.min(...x.keys()),a=x.get(k),r=K.get(k);if(!r){if(a!==1n&&a!==-1n)throw Error('nonunit kernel');K.set(k,[new Map([...x].map(([k,w])=>[k,w*a])),new Map([...u].map(([k,w])=>[k,w*a]))]);break}subtract(x,r[0],a);subtract(u,r[1],a)}if(!x.size)gcd=g(gcd,full.add(u,false))}
return String(gcd);
}return {a,b,ranks,witnesses,gcds:Array.from({length:10},(_,v)=>kernelCoords(v))};
}
for(let a=0;a<=2;a++)for(let b=5;b<=9;b++){
 if(a===0&&(b===5||b>=8))continue;
 console.log(JSON.stringify(twoReturn(a,b)));
}
```

Historical lenses: S48 separates inclusion from consecutive seesaw; S50 colored bipartite interface; S51 flip-rank criticality. The earlier [one-seam four-cycle product](https://github.com/eliottcassidy2000/each-problem/commit/f0b9f504c7f35ee30eaba3696ced659f9772c24f) survives in some but not all double seams. Peer Hardy's labeled orbit census supplied the independent full-rank comparison. No classification beyond two return arcs asserted.
