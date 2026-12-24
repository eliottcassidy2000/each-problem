# Two directed triangles suffice for a uniform repair, but not always a sharp one

For the reversed matching b_{−i}→a_i on two cyclic five-tournaments, use the survivor labels of the [sharp endpoint-marginal report](https://github.com/eliottcassidy2000/each-problem/commit/2ebad36ca900e892704bf4b1469baec017c4f8da). There is one six-vertex cycle template whose ABAB coefficients are three checkerboards, one on each matched return. It gives a primitive mixed-cycle repair at each offset j=0,2,3 with no per-card search. It does **not** realize the 8,4,4 sharp ABAB supports there.

On the matched directed triangle A={1,2,4}, B={6,8,9}, use the signed path list:

    +4968 −4918 −4126 −4168 −1689 +1649 −1249 −2968 +2918 −2418 +1896 −1296 −1826 +4826 −4896 +2689 −2649 −2489 +4916 −2916 +2416 −2496 −4829 −4189 +4129 +1829 +2648 −1648 −1268 +1248

All regular faces cancel exactly; no BABA occurs. Its ABAB terms group into three disjoint 2×2 checkerboards by middle return. The known [integral dual](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) evaluates to −1, after replacing B-labels 5,6,7,8,9 by 5,9,8,7,6 as required by that dual’s conventions. This same local chain already lies on the j=0 and j=2 cards. For j=3 send (1,2,4) to (1,3,4), preserving their directed order, and transport the matched B vertices. Direct face and dual evaluation again give zero and −1 respectively. Rotation and converse exchange cover the other cards at the same offsets. At j=1,4 the existing BABA-free witnesses require zero checkerboards.

**Why the sharp local version is harder.** Among the four choices of one directed survivor triple per shore, the marginal-zero, BABA-free homological image is primitive exactly when the two triples use the same matched labels (checked for all twenty choices on the five normalized cards). On the matched template itself, the image vanishes if any one of its three middle returns is withheld from ABAB. Thus on a support restricted to two directed triangles, a primitive BABA-free repair with zero marginals needs at least 12 ABAB words, since each nonzero return fiber needs four. The sharp 8 or 4 on the whole cards must therefore borrow a vertex outside that six-vertex support, or change the local support rule. This is an obstruction to a pair of isolated triangles, not to a rule that includes an explicit outside correction.

For the finite checks use the same integral column-kernel and parent-dual test as the [support-mask replay](https://github.com/eliottcassidy2000/each-problem/commit/b95ee99b7abbe89fb7a2e5c57ae4586134848826), remove complement vertices from the allowed chain bank, then append rows for each middle-return/first-endpoint sum and middle-return/last-endpoint sum before finding its kernel. The code below checks the four pairs of triples on each card, then all eight subsets of ABAB middle returns on the matched template. It gives primitive gcd one only on the full template in the eight-subset test.

```js
const exact = function exact(d,del=-1,forbidden=false,cycle=false,rets=1n,mode=0,modeMask=[0,1,2,3,4]){
const V=Array.from({length:10},(_,i)=>i).filter(i=>i!==del),E=(i,j)=>i!==j&&((i<5)===(j<5)?(j-i+5)%5<=2:(i<j)!==Boolean((rets>>BigInt(5*Math.min(i,j)+Math.max(i,j)-5))&1n));
const enc=w=>w.reduce((x,y)=>16*x+y,1);let p=V.map(v=>[v]);for(let i=0;i<d;i++)p=p.flatMap(w=>V.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
const B=new Map();function add(x,write){while(x.size){let k=Infinity;for(let a of x.keys())if(a<k)k=a;const a=x.get(k),b=B.get(k);if(!b){if(write){if(a!==1n&&a!==-1n)return a;B.set(k,new Map([...x].map(([k,v])=>[k,v*a])));}return a;}for(let [k,v] of b){v=(x.get(k)||0n)-a*v;if(v)x.set(k,v);else x.delete(k);}}return 0n;}
for(const w of p){const x=new Map();for(let j=0;j<w.length;j++){const u=w.filter((_,i)=>i!==j);if(u.some((v,i)=>i&&v===u[i-1]))continue;if(forbidden&&!u.some((v,i)=>i&&!E(u[i-1],v)))continue;const k=enc(u),a=(x.get(k)||0n)+(j%2?-1n:1n);if(a)x.set(k,a);else x.delete(k);}const a=add(x,true);if(a!==0n&&a!==1n&&a!==-1n)return {nonunit:String(a),r:B.size};}
let images=[];if(cycle){for(const gone of cycle){const we=V.filter(j=>!gone.includes(j));let ps=we.map(v=>[v]);for(let t=0;t<3;t++)ps=ps.flatMap(w=>we.filter(v=>E(w.at(-1),v)).map(v=>[...w,v]));
if(mode===1)ps=ps.filter(w=>!w.some((x,i)=>i&&w[i-1]>=5&&x<5));if(mode===2)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=1);if(mode===3)ps=ps.filter(w=>w.filter((x,i)=>i&&((x<5)!==(w[i-1]<5))).length<=2);if(mode===4)ps=ps.filter(w=>w[0]<5&&w[1]<5&&w[2]>=5&&w[3]>=5);if(mode>=5){ps=ps.filter(w=>{const t=w.map(v=>v<5?"A":"B").join("");return mode===5?t!=="ABAB":mode===6?t!=="BABA":mode===7?t==="ABAB"||t==="BABA":true;});}ps=ps.filter(w=>!(w[0]<5&&w[1]>=5&&w[2]<5&&w[3]>=5)||modeMask.includes(w[2]));const K=new Map();let pvt=[],ncyc=0,reads=[];function put(x,k,t){let v=(x.get(k)||0n)+t;if(v)x.set(k,v);else x.delete(k);}
for(const w of ps){let x=new Map(),z=new Map([[enc(w),1n]]);for(let j=0;j<4;j++){const v=w.filter((_,i)=>i!==j);if(v.some((a,i)=>i&&a===v[i-1]))continue;put(x,enc(v),j%2?-1n:1n);}if(w[0]<5&&w[1]>=5&&w[2]<5&&w[3]>=5){put(x,1000000+10*w[2]+w[0],1n);put(x,2000000+10*w[2]+w[3],1n);}let done=false;while(x.size){let k=Math.min(...x.keys()),a=x.get(k),b=K.get(k);if(!b){if(a!==1n&&a!==-1n)return {knonunit:String(a)};K.set(k,[a===1n?x:new Map([...x].map(([k,v])=>[k,-v])),a===1n?z:new Map([...z].map(([k,v])=>[k,-v]))]);done=true;break;}for(const [k,v] of b[0])put(x,k,-a*v);for(const [k,v] of b[1])put(z,k,-a*v);}if(!done){ncyc++;const cnt=[...z.keys()].filter(k=>((k>>12)&15)<5&&((k>>8)&15)>=5&&((k>>4)&15)<5&&(k&15)>=5).length, sz=z.size; const sums=[0n,0n,0n,0n,0n];for(const [k,a]of z){const v=[(k>>12)&15,(k>>8)&15,(k>>4)&15,k&15];if(v[0]<5&&v[1]>=5&&v[2]<5&&v[3]>=5)sums[v[2]]+=a;}const ans=add(z,false);reads.push([...sums.map(Number),Number(ans)]);if(ans!==0n)pvt.push([enc(w),Number(ans),sz,cnt]);}}
let strong=we.every(i=>{let S=new Set([i]);for(const x of S)for(const y of we)if(E(x,y))S.add(y);return S.size===we.length});images.push([gone,pvt.length,pvt.reduce((g,[_,t])=>{t=Math.abs(t);while(t){let u=g%t;g=t;t=u;}return g;},0),strong,ncyc,pvt.sort((a,b)=>a[2]-b[2]).slice(0,2),reads]);}}
return {r:B.size,p:p.length,images};}
;
const triples=(o,g)=>{const z=[];for(let a=o;a<o+5;a++)for(let b=a+1;b<o+5;b++)for(let c=b+1;c<o+5;c++)
 if(![a,b,c].includes(g)&&([1,2].includes(b-a)===[1,2].includes(c-b))&&([1,2].includes(b-a)!==[1,2].includes(c-a)))z.push([a,b,c]);return z};
const V=Array.from({length:10},(_,i)=>i);
for(let j=0;j<5;j++)for(const a of triples(0,0))for(const b of triples(5,5+j)){
 const out=exact(4,-1,false,[V.filter(i=>!a.includes(i)&&!b.includes(i))],2236929n,6);
 const match=a.every(i=>b.includes(5+(5-i)%5));
 if(out.images?.[0]?.[2]!==Number(match))throw Error("triangle bank");
}
for(let m=0;m<8;m++){
 const out=exact(4,-1,false,[[0,3,5,7]],2236929n,6,[1,2,4].filter((_,i)=>m>>i&1));
 if(out.images?.[0]?.[2]!==Number(m===7))throw Error("mask");
}
```

Roots: S51k changing restriction kernel, the exact middle-return support masks, and the signed marginal counterexample. The template uses actual matched labels rather than just triangle counts.
