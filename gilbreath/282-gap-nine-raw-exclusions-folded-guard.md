# Nine local mod-three exclusions recover the full 282-gap guard strip

The [twelve-check result](https://github.com/eliottcassidy2000/each-problem/blob/3b78aeaeb9e2d512b70458655e0b5c625febc2ed/gilbreath/282-gap-source-mod64-two-local-checks.md) preserves the actual 72-element raw lift fiber. Relaxing the target from raw lifts to folded output permits a much larger fiber. Keep the same mod-64 labels and four anchors, keep the mod-five exclusions at +23 and +27, and now exclude multiples of three at just

    +22, +23, +25, +30, +38, +40, +55, +202, +229.

The fiber grows from 72 to **1,206,252 increasing integer lifts**. Nevertheless **all cells at depths 235 through 245 in the source strip agree exactly**, including all 30 positive-depth checks of the local guard and the actual values (6,4) at +220/+224. Neither primality nor folded-height assumptions are imposed on the alternative lifts. Nine is an upper bound, not claimed minimum for this folded target.

## Why exact suffix pruning and edge states suffice

Represent the right segment by a nondecreasing quotient path k_i over 0,…,7 as in the earlier raw fiber theorem. Forward and backward sums compute the feasible quotient values at each slot. Once those pointwise domains are fixed, a path through them is feasible precisely when its labels are strictly increasing (successive least positive representatives convert that condition to k_i≤k_(i+1)). A viable prefix can always be extended: the remaining order constraints depend only on its last quotient. The left segment is fixed already.

For each viable prefix retain its last label and the newest right edge of the absolute-difference triangle through depth 245. Appending a new label x appends the initial raw gap x−last, and the new edge is then obtained by taking successive absolute differences against the old edge. Both the admissibility of the append and each computed cell depend only on this state. Thus merging prefixes at equal states is exact, not independent parent interval propagation. A replay reaches at most **2,579 distinct states** at any ending label, rather than enumerating the 1.2 million paths.

## Replay

```js
const anchor=436273291,P=[];
for(let x=anchor-10000;x<=anchor+14000;x+=2){
 let d=3;while(d*d<=x&&x%d)d+=2;if(d*d>x)P.push(x);
}
const I=P.indexOf(anchor),J=22,A=P.slice(I-J,I+247),T=A.slice(J),n=T.length-1,R=[T[0]];
const C=new Set([22,23,25,30,38,40,55,202,229]);
const permit=(i,x)=>(!C.has(i)||x%3!==0)&&((i!==23&&i!==27)||x%5!==0);
const makeR=Y=>{const Z=[Y[0]];for(let i=1;i<Y.length;i++)Z.push(Z[i-1]+1+(Y[i]-Y[i-1]-1)%64);return Z;};
if([A[0],A[J-1],A[J],A.at(-1)].join()!=="436272569,436273009,436273291,436278313" ||
    makeR(A.slice(0,J)).at(-1)!==A[J-1]) throw Error("anchors");
R.splice(0,R.length,...makeR(T));
const K=(T[n]-R[n])/64,F=[[1n,...Array(K).fill(0n)]],G=Array(n+1);
for(let i=1;i<=n;i++){let s=0n;F.push(F[i-1].map((x,k)=>{s+=x;return permit(i,R[i]+64*k)?s:0n;}));}
if(F[n][K]!==1206252n||K!==7)throw Error("count");
G[n]=Array(K+1).fill(false);G[n][K]=true;
for(let i=n-1;i>=0;i--){let s=false;G[i]=[];for(let k=K;k>=0;k--){s||=G[i+1][k];G[i][k]=s&&permit(i,R[i]+64*k);}}
const S=A.slice(0,J).map(x=>[x]).concat(F.map((p,i)=>p.flatMap((v,k)=>v&&G[i][k]?[R[i]+64*k]:[])));
const step=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i])),ref=[A];
for(let t=1;t<=245;t++)ref.push(step(ref.at(-1)));
let Q=new Map([[A[0],new Set([""])]]),peak=1;
for(let i=1;i<A.length;i++){
  const N=new Map(S[i].map(y=>[y,new Set()]));
  for(const [p,U] of Q)for(const [q,V] of N)if(q>p)for(const old of U){
    let x=q-p,b=[x];for(let d=1;d<245&&d<=old.length;d++){x=Math.abs(x-old.charCodeAt(d-1));b.push(x);}
    for(let d=235;d<=b.length;d++)if(b[d-1]!==ref[d][i-d])throw Error("folded output differs");
    V.add(String.fromCharCode(...b));
  }
  Q=N;peak=Math.max(peak,[...Q.values()].reduce((s,x)=>s+x.size,0));
}
if(peak!==2579)throw Error("state count");
console.log({lifts:String(F[n][K]),peak});
```
