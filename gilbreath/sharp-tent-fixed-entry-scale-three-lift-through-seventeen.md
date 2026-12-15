# Fixed power-of-three entrance lifts through 17

The [five-wheel certificate](https://github.com/eliottcassidy2000/each-problem/blob/7618fead2c031cf825455284f42f0f85222a4058/gilbreath/sharp-tent-base-three-fixed-entrance-palindromic-joint-wheel.md) fixes the first label to the scale modulo 5005 and the first half-gap to zero modulo 15015. We can add 17 while preserving these marks at prime width parameters **43, 47, 53, 61 and 173**. At 61 we can extend both the normalized entrance 1 and normalized translation 0 to 17 itself. These are local witnesses, not prime packets or an all-width result. Every power of three works with the same sign words by scaling the residue conditions on the active primes and keeping the entrance nonzero modulo 3.

For q=43 and q=47 the exact numbers of small-wheel sign words with reflected-label sum zero are 2 and 1. Extending to 17 with reflected sum still zero gives the full list of normalized pairs (first half-gap, first label):

| q | allowable pairs at 17 |
|---|---|
| 43 | (7,11), (9,9), (10,5) |
| 47 | (3,3), (4,8) |

Thus neither early width permits keeping the half-gap zero at 17 with this reflection constraint. This does not rule out a different reflection sum or a nonpalindromic word.

## Exact check

Let z_k be the accumulated signed height after rising step k, and m,u the first half-gap and label in normalized units. The midpoint of the central gap is u+(2q+3)m+2Σ z_k−z_q. In a palindrome, if this is zero, every reflected label is the negative of its partner. Each m determines u at 17, so only 17 combinations per word need checking.

Modulo 5005 start after the two initial equal gaps in state (height,label)=(0,1). Increasing signed height by ±j adds twice the new height to the label, keeping only units. At the center the normalized label equals the half-gap precisely when the midpoint is zero. Trace back every predecessor from these diagonal states to enumerate all matching rising words at the early widths. For the positive witnesses no exhaustive claim is made.

```js
function hunt(){
const P=5005,one=1n,full=(one<<BigInt(P))-one,ps=[5,7,11,13],L=47;
const bit=Array.from({length:P},(_,v)=>one<<BigInt(v)),sh=bit.map((_,v)=>BigInt(2*v%P)),rt=sh.map(x=>BigInt(P)-x);
const mod=(x,m)=>(x%m+m)%m;
let U=0n;for(let j=P-1;j>=0;j--)U=(U<<one)|BigInt(+ps.every(p=>j%p));
let init=Array(P).fill(0n);init[0]=2n;let D=[init],out=[];
for(let q=1;q<=L;q++){
 const F=D[q-1],G=new Array(P),live=[];
 for(let v=0;v<P;v++){
  const w=F[mod(v-q,P)]|F[mod(v+q,P)];G[v]=(((w<<sh[v])|(w>>rt[v]))&full)&U;
  if(G[v]&bit[v])live.push(v);
 }
 D.push(G);
 if(![43,47].includes(q))continue;

 const ct=new Array(17).fill(0), W=Array(q), counts=Array.from({length:17},()=>new Array(17).fill(0));
 let n=0,witness=null;
 function go(j,v,t){
  if(j===0){
   n++;let z=0,S=0,A=[0,0,0];for(let i=1;i<=q;i++){z+=i*W[i-1];S+=z;A.push(2*S);}
   for(let m=0;m<17;m++){
    const u=mod(z-2*S-(2*q+3)*m,17);
    if(A.every((a,i)=>(u+a+2*i*m)%17!==0)){ct[m]++;counts[m][u]++;if(!witness)witness={u,m,W:W.map(x=>x===1?"+":"-").join("")};}
   }
   return;
  }
  t=mod(t-2*v,P);for(const d of [1,-1]){const a=mod(v-j*d,P);if(D[j-1][a]&bit[t]){W[j-1]=d;go(j-1,a,t);}}
 }
 for(const v of live)go(q,v,v);
 out.push({q,n,ct,witness,counts});
}
return out;
}
const w=hunt(), support=C=>C.flatMap((r,i)=>r.flatMap((n,j)=>n?[[i,j,n]]:[]));
if(String(w.map(o=>o.n))!=="2,1"||
 String(support(w[0].counts))!=="7,11,1,9,9,1,10,5,1"||
 String(support(w[1].counts))!=="3,3,1,4,8,1")throw Error("early counts");
```

The tuples below give (q, first label, first half-gap, last label, signed rising mask) at scale exactly 3. All listed start and gap values are literal integers.

```js
const examples=[[43,260263,165165,29689657,"++---+-+--++---+----++++-++++++++++++-----+"],[47,320323,225225,43923877,"-++-+----+-+++---------+----------+--+++++++++-"],[53,140143,255255,55845787,"-++-+--++-++++--++++---+---++--++++++-++--+++-++++---"],[61,170173,255255,63983917,"-++---+++-+----+--+++----++--+--++++-++--+-++-++-+++--+----++"],[173,130133,255255,176676497,"-++-+--+++-+---+++--+------+----+-+++--------++++---------------------------------------------+-++---+++-++++++----++++++++++++++++++++++++++++++++++++++-+++--++-+++++---+--"]];
for(const [q,N,m,endpoint,word] of examples){
 let z=[0,0];for(let k=1;k<=q;k++)z.push(z.at(-1)+k*(word[k-1]==="+"?1:-1));
 z.push(...z.slice(0,-1).reverse());
 if(z.length!==2*q+3||word.length!==q||N%5005!==3||m%15015)throw Error("shape");
 const P=[3,5,7,11,13,17], V=[N];
 for(const h of z){if(m+3*h<=0)throw Error("gap");V.push(V.at(-1)+2*(m+3*h));}
 if(V.at(-1)!==endpoint||V.some((x,i)=>P.some(p=>x%p===0||p!==3&&(x+V.at(-1-i))%p)))throw Error("wheel");
}
```
