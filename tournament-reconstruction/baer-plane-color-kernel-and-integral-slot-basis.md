# A marked geometric integral basis for the missing Baer plane direction
Companion to the [360-plane spectrum and partition incidence](https://github.com/eliottcassidy2000/each-problem/commit/dc615842fcadd8f76175546168d828912c3faeec). Work in PG(2,4). A Baer plane B has a determinant color c(B) in F4* from the determinant of any frame for its embedded F2-plane. Changing the F2 frame has determinant 1; a common F4 rescaling contributes a cube, also 1. Other representations of the same projective plane differ by these operations: a projective map preserving the Fano plane can send a quadrangle to the standard quadrangle by an F2 projective map; one fixing that frame is projectively the identity. The exact frame replay below also checks color consistency directly.

Every partition is rainbow; every pair B,R has |B∩R| odd exactly when their determinant colors agree. Both claims are checked over all 960 partitions and all 129,600 ordered pairs. Now let f_p be the indicator of point p in B, and g_c the indicator of color c(B)=c. Each sums to one on a partition. Consequently all functions
```
B ↦ sum_(p in B) a_p + b_(c(B)),    sum_p a_p + sum_c b_c = 0
```
belong to the missing space. Gauge a_O=0 at the first point O in the source's integer ordering and solve for b_3; the remaining 22 coordinates are the other 20 point parameters and b_1,b_2. The evaluation row E_B has its first coordinates 1[p in B]−1[c(B)=3] and last coordinates 1[c(B)=j]−1[c(B)=3]. The 22-column integer row Hermite form of E is [I C;0 2I] in blocks of width 11, hence this chart has full rational rank. The peer dimension 22 makes it all of ker(N^T) over Q.

**Integral completion.** Each ambient line ell meets a Baer plane once or three times. Hence (|B∩ell|−1)/2−f_O is integral and partition-sum-zero. For two reference planes R with masks 1722 and 4910 in the source's point order, add (|B∩R|−g_(c(R)))/2−3 f_O. These are integral by the marked parity law. Along with the ordinary point and color differences, the 21 line marks and those two plane marks generate the entire integral kernel. To verify saturation, double their chart coefficients. Ordinary differences contribute 2Z^22; the line marks have the binary representatives used below, and the plane marks likewise. The doubled generated lattice has index 2^11 in Z^22 (the same small integer Hermite calculation). Thus the original generated lattice lies in the full dual of the E-row lattice and has the same index over Z^22, namely 2^11. In the displayed block chart an explicit integral kernel basis is the evaluation of the first 11 coordinate unit vectors together with parameters (-C e_j/2,e_j/2), j=1,...,11.

**Unit incidence certificate, without any modular rank run.** In the source's plane and partition order, scan plane slots left to right, choose the first available ±1 pivot in the current residual row of partition equations, and subtract its integer multiples below. Precisely 338 unit pivots occur, the largest intermediate absolute entry is 16, and every residual row is zero. This independently certifies all nonzero Smith factors are units. The remaining 22 named plane slots are free integer coordinates on the above geometric basis: restriction of that basis to them has determinant ±1. The geometric description and integer pivot certificate are separate; no universal Smith conclusion is drawn from a Gram spectrum.

Three archive comparisons: [Golay diagonal extension](https://github.com/eliottcassidy2000/math/commit/d60cff1b231e203939c2e9c1f4c347ca2a361d37) suggests asking whether the named residual slots always extend, not just counting them; [Darby role-swap overlap](https://github.com/eliottcassidy2000/math/commit/cab6bef115d3be713f236de2e5d591246b8f83bf) retains the same pairs in distinct roles, here point intersection versus plane color; [Pollock Laurent rail](https://github.com/eliottcassidy2000/math/commit/b4a4b19e865ee8281c21f5d15ac4a9e50fa1fe38) distinguishes a rational parameter chart from the integral realization condition.

Exact replay (no modular elimination):
```js

const mul=(a,b)=>{let x=0;while(b){if(b&1)x^=a;b>>=1;a<<=1;if(a&4)a^=7}return x};
const sm=(a,k)=>mul(a&3,k)|(mul(a>>2&3,k)<<2)|(mul(a>>4&3,k)<<4);
const norm=x=>{for(let k=0;k<3;k++)if((x>>(2*k))&3){let a=(x>>(2*k))&3;return sm(x,mul(a,a))}return 0};
let P=[];for(let i=1;i<64;i++)if(norm(i)===i)P.push(i);
const ix=new Map(P.map((x,i)=>[x,i]));let masks=new Set,frames=0;const col=new Map; const det=(a,b,c)=>{const ker=(a,k)=>(a>>(2*k))&3;let out=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)out^=mul(ker(a,i),mul(ker(b,j),ker(c,3-i-j)));return out;};
for(let a of P)for(let bb of P)if(a!==bb)for(let bscale=1;bscale<=3;bscale++){
 let b=sm(bb,bscale),span=new Set;for(let i=0;i<4;i++)for(let j=0;j<4;j++)span.add(sm(a,i)^sm(b,j));
 for(let cc of P)if(!span.has(cc))for(let cs=1;cs<=3;cs++){let c=sm(cc,cs),mask=0;for(let d of [a,b,c,a^b,b^c,c^a,a^b^c])mask|=1<<ix.get(norm(d));masks.add(mask);const c0=det(a,b,c);if(col.has(mask)&&col.get(mask)!==c0)throw Error('color');col.set(mask,c0);frames++}
}
let L=[...masks].sort((a,b)=>a-b),G=L.map(a=>L.map((b,i)=>a&b?-1:i).filter(i=>i>=0));
if(L.length!==360||frames!==60480||G.some(x=>x.length!==16))throw Error("frames");
let dist=Array(360).fill(-1),queue=[0];dist[0]=0;for(let x of queue)for(let y of G[x])if(dist[y]<0){dist[y]=dist[x]+1;queue.push(y)}
const pop=a=>{let n=0;while(a){a&=a-1;n++}return n};
let cls=L.map((a,i)=>[dist[i],pop(a&L[0])].join(",")),groups=[...new Set(cls)].sort(),Q=[],sizes=[];
for(let c of groups){let s=cls.map((x,i)=>x===c?i:-1).filter(i=>i>=0),rows=s.map(i=>{let a=Array(groups.length).fill(0);for(let j of G[i])a[groups.indexOf(cls[j])]++;return a.join(",")});if(new Set(rows).size!==1)throw Error("not equitable");Q.push(rows[0].split(",").map(Number));sizes.push(s.length)}

let B=[];for(let i=0;i<360;i++)for(let j of G[i])if(j>i){let X=G[i].filter(k=>G[j].includes(k));if(X.length!==1)throw Error("completion");if(X[0]>j)B.push([i,j,X[0]])}
if(B.length!==960)throw Error("partitions");


const color=L.map(x=>col.get(x));
if(B.some(t=>new Set(t.map(i=>color[i])).size!==3))throw Error("rainbow");
for(let i=0;i<360;i++)for(let j=0;j<360;j++)
 if((pop(L[i]&L[j])&1)!==+(color[i]===color[j]))throw Error("plane parity");
const dot=(x,y)=>mul(x&3,y&3)^mul(x>>2&3,y>>2&3)^mul(x>>4,y>>4);
const E=L.map((x,i)=>Array.from({length:22},(_,j)=>BigInt(j<20?((x>>(j+1)&1)-+(color[i]===3)):(+(color[i]===j-19)-+(color[i]===3)))));
function hnf(A){A=A.map(v=>v.slice());let n=A[0].length;const qf=(a,b)=>{let q=a/b;if(a%b<0n)q--;return q;};for(let j=0;j<n;j++){let k=j;while(k<A.length&&!A[k][j])k++;if(k===A.length)throw Error("rank");[A[k],A[j]]=[A[j],A[k]];for(let i=j+1;i<A.length;i++)while(A[i][j]){let q=A[j][j]/A[i][j];A[j]=A[j].map((v,k)=>v-q*A[i][k]);[A[i],A[j]]=[A[j],A[i]];}if(A[j][j]<0n)A[j]=A[j].map(v=>-v);for(let i=0;i<j;i++){let q=qf(A[i][j],A[j][j]);A[i]=A[i].map((v,k)=>v-q*A[j][k]);}}return A.slice(0,n);}
const diag=R=>R.reduce((z,r,j)=>z*r[j],1n), H=hnf(E);
if(diag(H)!==2048n||H.some((r,i)=>r[i]!==BigInt(i<11?1:2)))throw Error("chart");
const dual=Array.from({length:22},(_,i)=>Array.from({length:22},(_,j)=>i===j?2n:0n));
for(let l of P){const v=P.map(x=>+(dot(l,x)===0));dual.push(v.slice(1).map(x=>BigInt(x^v[0])).concat(Array(2).fill(BigInt(1^v[0]))));}
for(let i of [1,3])dual.push(E[i].map((_,k)=>BigInt(k<20?(L[i]>>(k+1)&1):+(color[i]===k-19))));
if(diag(hnf(dual))!==2048n)throw Error("half marks");
const U=(()=>{const A=B.map(t=>{const v=new Int32Array(360);for(const i of t)v[i]=1;return v;});let n=360,piv=[],peak=1,r=0;
for(let j=0;j<n;j++){let k=r;while(k<A.length&&Math.abs(A[k][j])!==1)k++;if(k===A.length)continue;[A[k],A[r]]=[A[r],A[k]];let u=A[r][j];for(let i=r+1;i<A.length;i++)if(A[i][j]){let q=A[i][j]*u;for(let w=0;w<n;w++)if(A[r][w]){let y=A[i][w]-q*A[r][w];if(!Number.isSafeInteger(y)||Math.abs(y)>=2**30)throw Error("size");peak=Math.max(peak,Math.abs(y));A[i][w]=y;}}piv.push(j);r++;}
return {r,peak,free:[...Array(n).keys()].filter(x=>!piv.includes(x)),remaining:A.slice(r).filter(row=>row.some(Boolean)).length};})();
if(U.r!==338||U.peak!==16||U.remaining)throw Error("unit certificate");
const S=U.free.map(i=>Array.from({length:22},(_,j)=>{if(j<11)return E[i][j];const x=E[i][j]-H.slice(0,11).reduce((z,r,k)=>z+E[i][k]*r[j],0n);if(x%2n)throw Error("coordinate");return x/2n;}));
if(diag(hnf(S))!==1n)throw Error("slot basis");

console.log({rank:U.r,maxEntry:U.peak,free:U.free,chartIndex:diag(H).toString()});
```
