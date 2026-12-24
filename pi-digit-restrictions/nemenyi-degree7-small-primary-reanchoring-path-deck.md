# Seventh-degree primary bank: exact additive reanchoring component deck

Archive transfer 379, index 5408. [Frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). This extends the degree-five reanchoring result (8f1a5df5354100c8b95ba89977d6a2257071f380) and is distinct from the peer's all-radix certificate (15749d9496664e8ed701e5f40389cf552acf644d).

**Exact theorem, restricted to the four primary primes.** Let f be an anchored periodic rational phase with each primary word in the source bank, and values in [-3/25,3/25]. Write a=-min f, b=max f, T its least period. The partial move Jf(x)=f(x+1)-f(1) is defined as long as its values remain in the arc. Its successive anchors are exactly the cyclic positions j with b-3/25 <= f(j) <= 3/25-a. Indeed CRT realizes every tuple of primary indices; no wrap is possible since the differences of two original values have magnitude <=6/25. Reanchoring preserves Delta^8=0, and each primary difference belongs to the same bank whenever the combined phase is admissible (by independent extrema and anchor zero). Thus valid positions decompose each ambient orbit into runs, or a whole cycle. Least period of J equals T: J^k f=f implies the constant difference f(x+k)-f(x)=f(k), which over the rationals and the finite cyclic domain must vanish by iteration. Full cycle iff a+b<=3/25; otherwise count run starts with invalid preceding anchor. Distinct primary tuples give distinct phases by CRT.

There are 112,821 vertices. Full cycles: length:count (1:1,2:15,3:30,4:14,5:30,6:144,10:50,12:32,15:40,30:20), total 376 cycles and 3,275 vertices. Open path vertex-length:count {"1":53556,"2":11890,"3":3782,"4":1626,"5":884,"6":608,"7":128,"8":150,"9":198,"10":64,"11":18,"12":48,"13":8,"16":12,"18":28,"22":4,"28":4}. Total 73,008 paths. The longest has 28 vertices (four such components); no open path survives 28 forward moves. Example in primary numerator units (q=256,243,25,49): [0,-6], [0,3,-3], [0,0,0,1,-1], [0]. Period 30; first 28 anchors within the adaptive interval. All sectors containing 7 have no whole cycles. The 7-free mask {2,3,5} accounts for all maximal paths. This is an exact additive anchor fence, not multiplicative radix stability or a statement about pi.

**Archive connections.** Guard-debt period-four carrier (656cb3033994c54e128023f1b81a831761f5c3b2), ramified Farey six-four fold (0bb64ab884a40dc672b8cd0874f7d5b81fe228b6), ramified golden Pisano attachment (94f5716c76a1056590bd70acd8cefc15f41654f2) all distinguish genuine cyclic recurrence from a finite clipped path. The peer DRT Smith duality (bc3d7d2364b698b60a36c71c3a1978d06aaa32d8) similarly distinguishes primary internal layers from cross-boundary losses; here the named minimum and maximum replace the two correction vectors, without asserting an equivalence.

Replay (all tests integer, common denominator Q=76204800):
```js
function mod(x,q){return (x%q+q)%q}
function ok(v,q){let a=v.slice();for(let i=0;i<8;i++)a=a.map((x,j)=>mod(a[(j+1)%a.length]-x,q));return a.every(x=>!x)}
let two=[];
for(let a=-30;a<=30;a++)for(let b=-30;b<=30;b++)for(let c=-30;c<=30;c++){let f=[0,a,b,c];if(ok(f,256))two.push(f)}
let lanes=Array.from({length:27},(_,r)=>Array.from({length:59},(_,i)=>i-29).filter(x=>mod(x,27)===r)),three=[];
for(let a=-29;a<=29;a++)for(let b=-29;b<=29;b++)for(let c of [-27,0,27])for(let d of [-27,0,27])
for(let e of lanes[mod(a,27)])for(let f of lanes[mod(a,27)])for(let g of lanes[mod(b,27)])for(let h of lanes[mod(b,27)]){
 let v=[0,a,b,c,e,g,d,f,h];if(ok(v,243))three.push(v);
}
function reduced(p,q,t){
 let cap=Math.floor(3*q/25),A=Array.from({length:p},(_,r)=>Array.from({length:2*cap+1},(_,i)=>i-cap).filter(x=>mod(x,p)===r)),out=[];
 for(let k=0;k<p**t;k++){
   let a=[],z=k;for(let i=0;i<t;i++){a.push(z%p);z=Math.floor(z/p)}
   let v=Array.from({length:p},(_,x)=>mod(a.reduce((s,c,j)=>s+c*x**(j+1),0),p)),w=[0];
   function dfs(){if(w.length===p){out.push(w.slice());return}for(let x of A[v[w.length]]){w.push(x);dfs();w.pop()}}
   dfs();
 }
 return out;
}
let five=reduced(5,25,3),seven=reduced(7,49,1);
console.log([two,three,five,seven].map(x=>x.length));
const groups=[two,three,five,seven],qs=[256,243,25,49],Q=qs.reduce((a,b)=>a*b,1);
let H=new Map([["0,0,0",1]]);
for(let i=0;i<4;i++){
 let P=new Map();
 for(let v of groups[i]){
  let a=-Math.min(...v)*Q/qs[i],b=Math.max(...v)*Q/qs[i],k=[a,b,(a||b)?1:0].join(",");
  P.set(k,(P.get(k)||0)+1);
 }
 let N=new Map();
 for(let [s,n] of H)for(let [t,w] of P){
  let [a,b,m]=s.split(",").map(Number),[c,d,j]=t.split(",").map(Number);
  if(25*Math.max(a+c,b+d)>3*Q)continue;
  let k=[a+c,b+d,m|(j<<i)].join(",");N.set(k,(N.get(k)||0)+n*w);
 }
 H=N;
}
let by=Array(16).fill(0);for(let [k,v] of H)by[Number(k.split(",")[2])]+=v;
console.log(by,by.reduce((a,b)=>a+b,0));


function gcd(a,b){return b?gcd(b,a%b):a}
let G=groups.map((g,i)=>g.map(v=>{let w=v.map(x=>x*(Q/qs[i])),t=w.length;for(let j=1;j<w.length;j++)if(w.length%j==0&&w.every((x,k)=>x===w[k%j])){t=j;break}return {w:w.slice(0,t),a:-Math.min(...w),b:Math.max(...w)}}));
let cycles={},paths={},count=0;
function go(i,a,b,words){if(i<4){for(let x of G[i])if(25*(a+x.a)<=3*Q&&25*(b+x.b)<=3*Q)go(i+1,a+x.a,b+x.b,[...words,x.w]);return}
count++;let T=words.reduce((t,w)=>t*w.length/gcd(t,w.length),1);
let ok=j=>{let v=words.reduce((s,w)=>s+w[j%w.length],0);return 25*(b-v)<=3*Q&&25*(a+v)<=3*Q};
let k=0;while(k<T&&ok(k+1))k++;
if(k===T)cycles[T]=(cycles[T]||0)+1;else if(!ok(T-1))paths[k+1]=(paths[k+1]||0)+1;
}
go(0,0,0,[]);console.log(count,cycles,paths);
```
