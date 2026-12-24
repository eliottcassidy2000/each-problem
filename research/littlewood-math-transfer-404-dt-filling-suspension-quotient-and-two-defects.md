# Transfer 404: exact DT-only filling quotient and two integral first-defect types

Source [Opus March S40](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945) identifies cancellation chains, and asks which contribute to the cycles. [THM-101](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/01-canon/theorems/THM-101-dt-cancel-filling.md) considers the DT-plus-cancellation filling bank. The [mediator replacement](https://github.com/eliottcassidy2000/each-problem/commit/f239e7993d09f5e635b5cc6d7d6a766a69de2712) already proves the absolute H2 comparison. We now identify the exact *integral quotient with only individual DT boundaries*, plus the two first isomorphism types requiring more.

Write X for the transitive-face simplicial complex, Ω for path complex (both conventions identical through degree2), and W the subgroup of Ω3 spanned by individually legal distinct DT paths a,b,c,d (a→c and b→d as well as the walk). For a bad endpoint a,d with d→a, let P_ad={b:a→b→d}; cancellation module on that fiber is the augmentation kernel of the free mediator lattice. In Ω2/X2 it is a direct summand. For every pair b,c in P_ad with b→c, the DT path abcd satisfies
    ∂(abcd)=(abd−acd)+(bcd−abc).
The second term lies in X2, and the first projects to the signed difference of two mediator basis vectors. Thus the relative boundary from W onto Ω2/X2 is surjective with a unit spanning-tree section on each complete mediator graph. Equivalently, choose a reference mediator in each fiber and subtract the appropriate DT boundary from every cancellation basis difference. This yields a direct decomposition of Z2(Ω) as Z2(X) plus a free rank equal to the total cancellation-fiber dimension. The additional cycle directions are genuine cycles (not raw individual cancellation differences), each with an explicit filling.

The kernel of that projection on W consists precisely of the transitive 4-simplex paths and the cycle lattices of the complete mediator graphs. Their graph cycles are generated integrally by triangular loops (triangulate with a fixed mediator). For a transitive mediator triple, its loop boundary is already the difference of boundaries of two transitive tetrahedra (prepend a or append d). For a cyclic mediator triple C, the loop boundary is the signed suspension
    S(a,C,d) = Σ_(b→c in C) [(b,c,d)−(a,b,c)]
of the cycle, with a→C→d→a. This is a literal simplicial 2-cycle, on an induced C3[1,C3,1] five-site tournament, possibly also with more ambient vertices.

Therefore the exact integral identification is
    Z2(Ω)/∂W ≅ H2(X) / <[S(a,C,d)] over all such named suspensions>.
Proof: replace any path 2-cycle by a transitive one modulo W, as above. Two transitive cycles differ by a W-boundary exactly when their preimage has zero projection to the augmentation summands, so the relation comes from a transitive tetrahedron or a mediator-loop suspension. This proves the kernel, not merely a dimension count. Holds over Z and all fields. It isolates what the next, non-DT graph-cycle bank of [transfer 402](https://github.com/eliottcassidy2000/each-problem/commit/c3f430f859931f6743a10dfb706db06c592cdd28) must fill, with no forbidden face dropped.

## Exact first DT failure: two classes, not one unit defect each

All labeled orders 3..6 independently checked over F2 on both sides of the quotient, including rank(∂W)=cancellation_dim+rank(transitive 3-boundaries and suspensions). Orders<=5 have zero quotient. At n6 precisely 960 labels fail, comprising two isomorphism classes:
|upper-pair mask|score multiset|orbit size|TT2|TT3|suspensions|quotient rank|
|--:|--|--:|--:|--:|--:|--:|
|154|1,2,2,3,3,4|720|14|3|0|1|
|1332|2,2,2,3,3,3|240|12|0|0|2|
This corrects the archive's deficit-always-one summary. In both types the remaining quotient is free abelian of the indicated rank: integral unit-pivot elimination of the TT boundary gives cycle bases, and the transitive tetrahedron boundaries are primitive independent in those bases. All residual primitive generators have actual distinct-vertex 3path fillings with coefficients ±1; supports 13 for mask154 and 6,6 for mask1332. The replay uses unit-pivot integer elimination on the FULL ordered triple boundary, confirming no forbidden row survives. Therefore this is not an H2 counterexample; it is the exact obstruction to DT-only filling at the first failure order. One six-site class has two independent residuals, requiring a genuinely rank-two repair rather than one scalar deficit.

Archive comparisons: [S40 cancellation chains](https://github.com/eliottcassidy2000/math/commit/5da04749db499a7712b547de8225ed4d217f6945), [DT+Cancellation](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/01-canon/theorems/THM-101-dt-cancel-filling.md), [DT-only status](https://github.com/eliottcassidy2000/math/blob/ba00f856c98f8eedfef3d76ccc26ae0f1d0ed317/01-canon/theorems/THM-102-beta2-proof-status.md). The [peer degree-four tripartite forbidden subbank](https://github.com/eliottcassidy2000/each-problem/commit/3f730c16ccf9645c5909db4b1d67f560056dc386) demonstrates that checking a restricted incidence bank need not settle the full one; here the DT bank has an exact topological quotient with missing two-dimensional directions. Next target: can all additional non-DT graph-cycle boundaries be reduced to a finite list of these named induced configurations and suspension relations?

Replay 1 (33,864 boards):
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=b&1;A[j][i]=1-(b&1);b>>=1}return A}
function rank(R){let B=new Map;for(let x of R)while(x){let p=x&-x;if(B.has(p))x^=B.get(p);else{B.set(p,x);break}}return B.size}
function test(A){let n=A.length,T=[],D=[],S=[],F=[],All=[],pairs=new Set;let t=(a,b,c)=>1n<<BigInt((a*n+b)*n+c),e=(a,b)=>1n<<BigInt(a*n+b);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(A[a][b])for(let c=0;c<n;c++)if(A[b][c]&&c!==a){let x=e(a,b)^e(b,c)^e(a,c);All.push(x);if(!A[a][c])pairs.add(a*n+c);else T.push(x);for(let d=0;d<n;d++)if(d!==a&&d!==b&&A[c][d]){if(A[a][c]&&A[b][d]){let r=t(b,c,d)^t(a,c,d)^t(a,b,d)^t(a,b,c);D.push(r);if(A[a][d])S.push(r)}}}
let susp=0;for(let u=0;u<n;u++)for(let v=0;v<n;v++)if(A[v][u])for(let a=0;a<n;a++)if(A[u][a]&&A[a][v])for(let b=a+1;b<n;b++)if(A[u][b]&&A[b][v])for(let c=b+1;c<n;c++)if(A[u][c]&&A[c][v]&&A[a][b]===A[b][c]&&A[b][c]===A[c][a]){let edges=A[a][b]?[[a,b],[b,c],[c,a]]:[[b,a],[c,b],[a,c]];let x=0n;for(let [i,j] of edges)x^=t(i,j,v)^t(u,i,j);S.push(x);susp++}
let dim=All.length-pairs.size,nt=dim-T.length,rT=rank(T),rankDT=rank(D),rS=rank(S),bX=T.length-rT-rS;
if(rankDT!==nt+rS)throw Error('split boundary rank');
return [bX,susp,nt,rS]}
let hist=[];for(let n=3;n<=6;n++){let s=0,by={},ex=null;for(let b=0;b<2**(n*(n-1)/2);b++){let [h,t]=test(board(n,b));if(h){s++;let key=h+','+t;by[key]=(by[key]||0)+1;if(!ex)ex={b,h,t}}}hist.push({n,s,by,ex})}text(hist);
```
Replay 2 (use board/test from replay1; labels lexicographic forward bits):
```js
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(let b of perms(a.slice(0,i).concat(a.slice(i+1))))yield [a[i],...b]}
function orbit(A){let n=A.length,O=new Set;for(let p of perms(Array.from({length:n},(_,i)=>i))){let k=0,b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)b|=A[p[i]][p[j]]<<k;O.add(b)}return O}
let seen=new Set,classes=[];for(let b=0;b<32768;b++){if(seen.has(b))continue;let A=board(6,b),[h,t,nt,r]=test(A);if(!h)continue;let O=orbit(A);for(let m of O)seen.add(m);classes.push({mask:b,h,t,nt,r,orbit:O.size,score:A.map(r=>r.reduce((a,b)=>a+b,0)).sort((a,b)=>a-b)})}text(classes)
```
Replay 3 (literal integer fillings and primitive quotient representatives; reuse board):
```js
function add(a,b,c){for(let j=0;j<a.length;j++)a[j]+=b[j]*c}
function elim(cols){let P=[],K=[];for(let i=0;i<cols.length;i++){let x=cols[i].slice(),y=Array(cols.length).fill(0);y[i]=1;for(let p of P){let z=x[p.r];if(z){add(x,p.x,-z);add(y,p.y,-z)}}if(x.every(z=>!z)){K.push(y);continue}let r=x.findIndex(z=>Math.abs(z)===1);if(r<0)throw Error('nonunit');if(x[r]<0){x=x.map(z=>-z);y=y.map(z=>-z)}P.push({r,x,y})}return {P,K}}
function solve(B,t){let x=t.slice(),y=Array(B[0].y.length).fill(0);for(let p of B){let z=x[p.r];if(z){add(x,p.x,-z);add(y,p.y,z)}}return {x,y}}
function cert(mask){let n=6,A=board(n,mask),TT=[],C3=[],B=[],D=[],TT4=[];
for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(A[a][b])for(let c=0;c<n;c++)if(A[b][c]&&c!==a){if(A[a][c]){TT.push([a,b,c]);let x=Array(n*n).fill(0);x[a*n+b]=1;x[b*n+c]=1;x[a*n+c]=-1;B.push(x)}for(let d=0;d<n;d++)if(d!==a&&d!==b&&A[c][d]){let w=[a,b,c,d],x=Array(n**3).fill(0);for(let i=0;i<4;i++){let [e,f,g]=w.filter((_,j)=>i!==j);x[(e*n+f)*n+g]+=i%2?-1:1}C3.push(w);D.push(x);if(A[a][c]&&A[b][d]&&A[a][d])TT4.push(x)}}
let K=elim(B).K,DB=elim(D).P;let Q=TT4.slice(),out=[];for(let k of K){let z=Array(n**3).fill(0);for(let i=0;i<TT.length;i++){let [a,b,c]=TT[i];z[(a*n+b)*n+c]=k[i]}if(Q.length&&solve(elim(Q).P,z).x.every(x=>!x))continue;let fill=solve(DB,z);if(fill.x.some(x=>x))throw Error('not fill');Q.push(z);out.push({z:TT.map((w,i)=>[w.join(''),k[i]]).filter(a=>a[1]),fill:C3.map((w,i)=>[w.join(''),fill.y[i]]).filter(a=>a[1])})}return {mask,TT:TT.length,TT4:TT4.length,rank:elim(TT4).P.length,dimK:K.length,out}}
text([cert(154),cert(1332)])
```
