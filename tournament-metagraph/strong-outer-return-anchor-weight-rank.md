# Strong single-return anchors for physical tile-weight tomography

This answers the finite version of the question left by [transitive-anchor tomography](https://github.com/eliottcassidy2000/each-problem/commit/3da844baf9c9ee3bc2a8d33a3f596a7a0cb295a6). Take T_n to be the increasing tournament except for n−1→0. It is strong, since the consecutive increasing path and the exceptional edge form a directed Hamilton cycle. Construct the actual class row retaining loops. For n=3,4 and every n=6,...,15 its ordinary rank is the full m=binom(n−1,2); its converse-merged rank is full modulo reflection at every n=3,...,15. These finite statements do not require the sampled source chart to be known. At n=5 **no strong ordinary anchor** has rank six: the exact rank is 2 on 8 strong masks and 5 on 42.

The method does not enumerate the entire chart beyond n=5. For every physical edge e, canonically classify T_n flipped at e. Every Hamilton ordering p contributes one to the entry (neighbor class of T_n flipped at {p_i,p_j}, tile (i,j)). All literal charts in the anchor class occur exactly |Aut(T_n)| times under this transfer, since two orders define the same chart iff one is obtained by an automorphism. Thus the accumulated histogram is the physical row times a uniform nonzero scalar. This also explains why showing that a single labeled orientation has distinct neighbors would not prove full physical-row rank. The anchor is self-converse, so merging simply takes the smaller of the ordinary and converse keys. Reflection gives the upper bound of (m+floor((n−1)/2))/2. Full-rank minors are certified modulo 1,000,003, and exact integer elimination also checks all order-five ordinary failures.

The Hamilton orders of T_n are identity or the stable two-packet splits A,n−1,0,B of the n−2 interior labels. Thus H=1+2^(n−2), independently of the rank computation. At n=6,...,15 the number of ordinary output classes is empirically m+3. The all-order rank question is to factor the exact stable-packet pair-position matrix followed by the neighbor-class fusion. Neither the count of those classes nor its rank beyond 15 is asserted as a theorem.

## Two models really do differ inside one score fiber

The earlier [multistate staircase transfer](https://github.com/eliottcassidy2000/each-problem/commit/042ea55cc0fd1ccfa946cbf79998e9514d8922dc) asked if an interior capacity square can change the weighted Hamilton count at all. Yes at the very first possible chart, n=5. Give fixed consecutive forward arcs weight 2b, the backwards weights zero, and both orientations of each free comparison weight b. Add signed s to the four arcs of the free square 0→3→1→4→0, subtract s on their reverses. Every named outgoing sum stays fixed. The total weighted Hamilton numerator is
```
158 b^4 + 12 b^3 s + 54 b^2 s^2.
```
Expanding the 120 permutations as products of their four weights proves the formula by the finite replay below. For b=2 the strict-interior values s=0 and s=1 give 2528 and 2840 before dividing by 4^4. These are real weighted expected counts for independently oriented comparisons, not unweighted tournament counts. No free comparison is at an endpoint.

## Replay

```js

function runAnchor(n,mask,kind=0){
const ed=[],ix=Array.from({length:n},()=>Array(n).fill(-1)),frees=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=ed.length;if(j>i+1)frees.push(ed.length);ed.push([i,j]);}
let base=0n;for(let k=0;k<frees.length;k++)if((mask>>BigInt(k))&1n)base|=1n<<BigInt(frees[k]);
const dirs=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?false:(i<j)===(((base>>BigInt(ix[i][j]))&1n)===0n)));
function strong(){for(let s=0;s<n;s++){let q=[s],ok=1<<s;for(let k=0;k<q.length;k++)for(let j=0;j<n;j++)if(dirs[q[k]][j]&&!(ok>>j&1))ok|=1<<j,q.push(j);if(q.length!==n)return false;}return true;}
if(!strong())return null;
function key(A, rev){
let degree=A.map((r,i)=>r.reduce((s,c,j)=>s+(i!==j&&(rev?!c:c)?1:0),0)),ds=[...degree].sort((a,b)=>a-b),v=[],b=null;
function go(S){
 if(v.length===n){let x=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)x=2n*x+BigInt(Number(rev?!A[v[i]][v[j]]:A[v[i]][v[j]]));if(b===null||x<b)b=x;return;}
 for(let i=0;i<n;i++)if(!(S>>i&1)&&degree[i]===ds[v.length]){v.push(i);go(S|1<<i);v.pop();}
}
go(0);return b;
}
const K=ed.map(([i,j])=>{dirs[i][j]=!dirs[i][j];dirs[j][i]=!dirs[j][i];let a=key(dirs,false);if(kind){let b=key(dirs,true);if(b<a)a=b;}dirs[i][j]=!dirs[i][j];dirs[j][i]=!dirs[j][i];return String(a);});
const rows=new Map(),v=[];let H=0;
function paths(S){
 if(v.length===n){
 H++;
 for(let p=0;p<frees.length;p++){let [i,j]=ed[frees[p]],k=K[ix[v[i]][v[j]]];if(!rows.has(k))rows.set(k,Array(frees.length).fill(0));rows.get(k)[p]++;}
 return;
 }
 for(let i=0;i<n;i++)if(!(S>>i&1)&&(!v.length||dirs[v.at(-1)][i])){v.push(i);paths(S|1<<i);v.pop();}
}
paths(0);
let A=[...rows.values()].map(row=>row.map(x=>x%1000003)),r=0,F=1000003;
for(let j=0;j<frees.length;j++){
 const k=A.findIndex((a,i)=>i>=r&&a[j]!==0);
 if(k<0)continue;
 [A[k],A[r]]=[A[r],A[k]];
 for(let i=r+1;i<A.length;i++)if(A[i][j]){let t=A[i][j],u=A[r][j];for(let l=j;l<frees.length;l++)A[i][l]=((A[i][l]*u-A[r][l]*t)%F+F)%F;}
 r++;
}
if(n===5){let B=[...rows.values()].map(z=>z.map(BigInt)),s=0;for(let j=0;j<frees.length;j++){let k=B.findIndex((v,i)=>i>=s&&v[j]);if(k<0)continue;[B[s],B[k]]=[B[k],B[s]];for(let i=s+1;i<B.length;i++)if(B[i][j]){let u=B[s][j],v=B[i][j];for(let l=j;l<frees.length;l++)B[i][l]=B[i][l]*u-B[s][l]*v;}s++;}if(s!==r)throw Error("integer rank");}return {n,mask:String(mask),m:frees.length,H,rows:rows.size,rank:r,vals:n<=5?[...rows.values()]:null};
}
for(let n=3;n<=15;n++){
 let bit=1n<<BigInt(n-3),a=runAnchor(n,bit),b=runAnchor(n,bit,1);
 if(a.H!==(1+2**(n-2)) || a.rank!==a.m-Number(n===5) ||
    b.rank!==(b.m+Math.floor((n-1)/2))/2)throw Error("anchor rank");
}
let hist={};for(let m=0n;m<64n;m++){let q=runAnchor(5,m);if(q)hist[q.rank]=(hist[q.rank]||0)+1;}
if(hist[2]!==8||hist[5]!==42||Object.keys(hist).length!==2)throw Error("n=5");
const P=a=>a.length?a.flatMap((v,k)=>P(a.filter((_,j)=>j!==k)).map(p=>[v,...p])):[[]];
let co=[0,0,0,0,0];
const square=[[0,3],[3,1],[1,4],[4,0]];
for(const p of P([0,1,2,3,4])){
 let a=[1];
 for(let k=1;k<5;k++){
  let i=p[k-1],j=p[k],v=j===i+1?2:j===i-1?0:1;
  let w=square.some(([x,y])=>x===i&&y===j)?1:square.some(([x,y])=>x===j&&y===i)?-1:0;
  let b=Array(a.length+1).fill(0);for(let l=0;l<a.length;l++){b[l]+=v*a[l];b[l+1]+=w*a[l];}a=b;
 }
 for(let k=0;k<5;k++)co[k]+=a[k];
}
if(co.join()!=[158,12,54,0,0].join())throw Error("square");
```

The [signed pair-read atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/d9065ac13104624bd798895449c84c5ef867f4df) distinguishes signed rank from overlapping supports. Here the literal row histogram gives the necessary weight read. Archive lenses: [Ostrowski endpoint ladder](https://github.com/eliottcassidy2000/math/commit/61d507d4d28b2d03b9aa93b1b8ac8f1095caec39) suggests tracking the stable split endpoints rather than merely the subset size; [Mondrian–Petersen period seam](https://github.com/eliottcassidy2000/math/commit/74be0401adb3ef08340f8192294ddaa424631c39) distinguishes common local counts from exact compatibility; [rhombic score-shell model](https://github.com/eliottcassidy2000/math/commit/17f79bf9aeaef2be2aee27de08e87edaadb23a7c) motivates testing an actual circulation inside a fixed score, not moving between shells.
