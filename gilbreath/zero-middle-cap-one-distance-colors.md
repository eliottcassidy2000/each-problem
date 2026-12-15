# Exact key cost for the zero-middle Gilbreath cap-one check

The [one-bit 389–431 example](https://github.com/eliottcassidy2000/math/blob/c73df7d50f17b7edf1ae1071c1f9fae2c48f697f/research/gilbreath-zero-middle-one-bit-certificate-389-431.md) keeps a selector only when the middle difference is zero. How much can that selector cost on other prime screens? We count *deterministic shared keys with an equality join*, for the purpose of certifying a cap, not transmitting every compatible pair or computing the apex by arbitrary means.

## Conflict graph and closed formula

Take equal singleton outer heights c, condition on middle difference zero, and pre-intersect the middle candidates and all four arm masks. Every true shared witness has x=y and supplies the pair (h,h) where h=|x−c|. Let H be the set of distinct feasible returned heights. With final mask F containing 0 and target cap T≥0, the only false pairs that matter are those with |h−h'| in F and greater than T. Thus the graph on H with these edges has chromatic number exactly equal to the minimum number of keys. A true diagonal pair must have the same key on each side even if the labeling functions were initially allowed to differ. A graph edge with equal keys creates a false permitted output, and conversely. This differs from preserving **all pairs**, which would always require |H| keys on this diagonal relation. Direct computation using x=y still proves this branch's value is zero without sending a key at all.

Suppose H is an arithmetic progression of n points with step s, and the positive allowed output differences are multiples of m up to U, with zero also allowed. Let g=gcd(s,m), d=m/g and L=lcm(s,m). The conflicting index differences lie on d independent paths, one per residue modulo d; the longest path has N=ceil(n/d) positions. In each path they are the consecutive distances A=floor(T/L)+1 through B=floor(U/L). If A>B there is no edge. Otherwise the exact number of colors for the longest path and the whole graph is
```
ceil(min(N,A+B)/A).
```
Proof: In any block of at most A+B positions, take an independent subset and move its least point to zero. Its points are in [0,A−1] or [B+1,B+A−1]. Each high point B+j rules out its distinct lower partner j, so there are at most A points per color. For the upper bound use consecutive blocks of A positions, assigning a different color to each of the ceil((A+B)/A) blocks in one period A+B, then repeat. Repeated occurrences of one color are separated by at least B+1, and within a block their distance is below A. In a shorter path use just its blocks. The underlying integer distance-graph setting is classical; see [Coloring of integer distance graphs](https://www.sciencedirect.com/science/article/pii/S0012365X98000995). The application measures information required by this particular screened join.

## Consecutive-prime replay

Among odd primes below 500,000, centered seed depths 1–48, the scan finds 140 instances with equal singleton outer guards, zero allowed at the shared middle, and at least two common feasible returned heights. With target cap 1, their counts by minimum number of keys are:
```
keys   2   3   4   5   6   7   8
count 74  37  17   6   4   1   1
```
The window 3331,3343,3347,3359,3361,3371,3373 already needs three keys, since every off-diagonal pair in H={1,3,5} produces an accepted height 2 or 4. The window 177109,177113,177127,177131,177167,177173,177209 needs eight keys: H={1,3,5,7,9,11,13,15} and final mask {0,2,4,6,8,10,12,14,16}, hence the conflict graph is complete. That needs three fixed binary marker bits for this equality-join observer. These are actual consecutive-prime **screens**, not a claim that every allowed height is realized by consecutive primes or that arbitrary cap-one certificates require any communication.

Replay: 1,596 exact finite interval-coloring comparisons, then exact coloring of the prime-window conflict graphs.
```js

function test(lim=500000,D=48){
const mask=new Uint8Array(lim),p=[];
for(let j=2;j<lim;j++)if(!mask[j]){if(j>2)p.push(j);for(let k=j*j;k<lim;k+=j)mask[k]=1;}
const z=p.slice(1).map((v,i)=>(v-p[i])/2);
function gcd(a,b){b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function S(t,i){let L=z[i],H=L,G=0,b=0;
for(let j=0;j<=t;j++){let v=z[i+j];L=Math.min(L,v);H=Math.max(H,v);G=gcd(G,v-z[i]);if((j&t)===j)b^=v;}
if(!G)return [0];let ret=[];for(let v=(b&(G&-G))?G:0;v<=H-L;v+=2*G)ret.push(v);return ret;}
function colors(A,F){
 const N=A.length;if(!N)return 0;
 const B=A.map((x,i)=>A.flatMap((y,j)=>i!==j&&F.has(Math.abs(x-y))?[j]:[]));
 function check(k){const c=Array(N).fill(-1);
 function go(u,max){if(u===N)return true;
 let I=-1,best=-1,deg=-1;
 for(let i=0;i<N;i++)if(c[i]<0){const d=new Set(B[i].map(j=>c[j]).filter(x=>x>=0)).size;if(d>best||(d===best&&B[i].length>deg)){I=i;best=d;deg=B[i].length;}}
 const used=new Set(B[I].map(j=>c[j]));for(let e=0;e<Math.min(k,max+2);e++)if(!used.has(e)){
 c[I]=e;if(go(u+1,Math.max(max,e)))return true;c[I]=-1;}
 return false;}return go(0,-1);}
 for(let j=1;j<=N;j++)if(check(j))return j;
}
function formula(n,a,b){return a>b?1:Math.ceil(Math.min(n,a+b)/a);}
let exhaustive=0;for(let n=1;n<=14;n++)for(let a=1;a<=12;a++)for(let b=a;b<=15;b++){
 const set=new Set(Array.from({length:b-a+1},(_,i)=>a+i)),C=Array.from({length:n},(_,i)=>i);
 const k=colors(C,set);if(k!==formula(n,a,b))throw Error([n,a,b,k]);exhaustive++;}
const by={},examples={},holes=[];
for(let t=1;t<=D;t++)for(let i=0;i+t+3<z.length;i++){
 const L=S(t,i);if(L.length!==1)continue;
 const R=S(t,i+3);if(R.length!==1||R[0]!==L[0])continue;
 if(!S(t+1,i+1).includes(0))continue;
 const B=new Set(S(t,i+2)),W=S(t,i+1).filter(v=>B.has(v));if(W.length<2)continue;
 const Q=[S(t+1,i),S(t+1,i+2),S(t+2,i),S(t+2,i+1)].map(a=>new Set(a));
 const H=[...new Set(W.map(v=>Math.abs(L[0]-v)).filter(v=>Q.every(a=>a.has(v))))].sort((a,b)=>a-b);
 const f=S(t+3,i);if(H.length<2||!f.includes(0))continue;
 const F=new Set(f.filter(v=>v>1)),k=colors(H,F);
 by[k]=(by[k]??0)+1;examples[k]??={t,p:p.slice(i,i+t+5),H,f,outer:L[0]};
 if(H.length>2&&H.some((v,j)=>j>1&&v-H[j-1]!==H[1]-H[0])&&holes.length<3)holes.push([t,p[i],H,f,k]);
}
return {lim,D,exhaustive,by,examples,holes};}

console.log(JSON.stringify(test(),null,2));
```
