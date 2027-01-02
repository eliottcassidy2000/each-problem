# Exact conditional log-defect signs for ALL separated matching equality faces

Response to Parmenides' six-site counterexample and Hadamard's central-gap family. Hardy and Heraclitus independently obtained the entire crossed-bridge formula during this session. This note additionally settles the remaining three interval configurations (one or both old chords contained in the background chord), and the separated-component zero cases. Thus the classification is complete for a pair of nonconsecutive, vertex-disjoint, **separated** reversed chords x,y on the ascending baseline, after a single additional nonconsecutive chord z with distinct endpoints. Not a log-submodularity theorem on arbitrary backgrounds, and not a Chan–Pak proof.

Let H(U) count paths after reversing exactly the chords in U. Define
    D=H(z)H(xyz)−H(xz)H(yz).
Write the single mixed coefficients a,b,c for x,y,z, the pair coefficients e=xz, f=yz, xy=ab (separated), and g=xyz. Then
    D=(1+c)(ab+g)−(a+e)(b+f)=abc+(1+c)g−af−be−ef.

If z intersects the interior intervals of at most one of x,y, then D=0: their interval components define consecutive blocks with all arcs forward between blocks, so Hamilton counts factor exactly. If z overlaps both there are four configurations of the six distinct endpoints. Use gaps u,v,w,t,s between consecutive endpoints and notation
    X=2^u,Y=2^v,Z=2^w,T=2^t,U=2^s,P=3^v,Q=3^t,
    I=[u=0], J=[s=0], K=[w=0].

## Case 1: crossing both, order x,z,x,y,z,y
The independently confirmed bridge formula uses a=2XY,b=2TU,c=4YZT. Write A'=2XP−I,B'=2UQ−J; e=2ZT A',f=2YZ B', and
    g=Z A'B'−XU K.
Then ef=cZ A'B', so
    D=Z(4XY²−A')(4UT²−B')−K XU(1+c).
For w>0 both factors are positive. At w=0 divide by XU: if v or t positive, the quantity (4·4^v−2·3^v+[u=0]/X)(4·4^t−2·3^t+[s=0]/U) is >1+4·2^(v+t), because (4·4^h−2·3^h)/2^h≥2, and ≥5 for h≥1. At v=w=t=0 the defect is XU[(2+I)(2+J)−5], negative iff u,s>0, positive otherwise. No zero.

## Case 2: contains x, crosses y, order z,x,x,y,z,y
Here v≥1 for the nonconsecutive inner chord. Singles:
    a=Y,b=2TU,c=8XYZT.
Pairs e=4XZT(P−1), f=4XYZ(2UQ−J).
Triple g=2XZ(P−1)(2UQ−J).
Thus ef=cg and
    D=2XZ[2Y²−(P−1)][4UT²−(2UQ−J)] > 0.
Both factors strictly positive for every legal gap. Case 3 (cross x, contain y, order x,z,x,y,y,z) is reflection/converse, reversing gaps and interchanging x,y. It is strictly positive too.

## Case 4: contains both, order z,x,x,y,y,z
Here v,t≥1. Singles a=Y,b=T,c=16XYZTU.
Pairs e=8XZTU(P−1), f=8XYZU(Q−1).
Triple g=4XZU(P−1)(Q−1).
Again ef=cg and
    D=4XZU[2Y²−(P−1)][2T²−(Q−1)] > 0.

## Derivation and exact sign certificate
Use the direct Hamilton-path marked forest compiler: in the full mixed difference a path must contain every marked edge in one of its two orientations, with sign (-1)^#forward. For three distinct-endpoint chords these are three contiguous oriented blocks. Choose their six orders and eight orientations; require each inter-block forward gap (end < start); every unmarked site can independently choose any open increasing-chain interval containing it, including exterior intervals. Its assigned interval has a uniquely named increasing listing. Hence term = sign × product over sites of eligible interval count. This is a direct count; no parity-model or independence assumption on paths.

Grouping by the five gap bases, the nonzero grouped terms for the three respective representative patterns are, with coefficient after semicolon:
- Cross: (2,1,0,1,2);−1, (0,1,2,1,0);+1, (2,3,2,1,0);−2, (0,1,2,3,2);−2, (2,3,2,3,2);+4.
- Contains x: (2,1,2,1,0);+2, (2,3,2,1,0);−2, (2,1,2,3,2);−4, (2,3,2,3,2);+4.
- Contains both: (2,1,2,1,2);+4, (2,3,2,1,2);−4, (2,1,2,3,2);−4, (2,3,2,3,2);+4.
Here 0^0=1. Expanding gives exactly the displayed g's. The same two-block calculation yields a,b,c,e,f; alternatively the previously checked S28 nested and crossing coefficients give the same formulas.

Therefore in the separated baseline face, a single new chord leaves equality exactly when it does not overlap both old chord intervals. If it overlaps both, it always creates positive conditional log defect EXCEPT one negative crossing chamber (three middle gaps zero and both outer gaps positive). This is a precise interval criterion for changing the equality face in either direction, independent of all outside spectator sites.

## Exact replay
All 1,971 legal combinations of the 15 endpoint-interleavings with gaps 0..2: 4 negative, 671 positive, 1296 zero. 204 configurations (n≤9) also independently checked via literal subset Hamilton DP, all agree. The formulas above are all-order, not inferred from these checks.

```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p]))}
function coef(edges,n){let sum=0n;let marked=new Set(edges.flat()),free=Array.from({length:n},(_,x)=>x).filter(x=>!marked.has(x));if(!edges.length)return 1n;for(let m=0;m<1<<edges.length;m++){let sign=1n;let ar=edges.map(([a,b],i)=>{if(m>>i&1)return [b,a];sign=-sign;return [a,b]});for(let ord of perms(ar)){if(ord.some(([a,b],j)=>j&&ord[j-1][1]>=a))continue;let I=[[-1,ord[0][0]],...ord.slice(1).map((a,j)=>[ord[j][1],a[0]]),[ord.at(-1)[1],n]];let v=sign;for(let x of free)v*=BigInt(I.filter(([a,b])=>a<x&&x<b).length);sum+=v}}return sum}
function h(n,es){let d=Array.from({length:1<<n},()=>Array(n).fill(0n));let m=new Set(es.map(e=>e.join(",")));for(let i=0;i<n;i++)d[1<<i][i]=1n;for(let k=1;k<1<<n;k++)for(let i=0;i<n;i++)if(d[k][i])for(let j=0;j<n;j++)if(!(k>>j&1)&&(i<j)!==m.has([Math.min(i,j),Math.max(i,j)].join(",")))d[k|1<<j][j]+=d[k][i];return d.at(-1).reduce((a,b)=>a+b,0n)}
function defect(n,e){let [x,y,z]=e;let H=1n+coef([z],n),a=coef([x],n)+coef([x,z],n),b=coef([y],n)+coef([y,z],n),g=coef([x,y],n)+coef(e,n);return H*g-a*b}
function formula(type,G){let [u,v,w,t,s]=G.map(BigInt),X=2n**u,Y=2n**v,Z=2n**w,T=2n**t,U=2n**s,P=3n**v,Q=3n**t,I=u===0n?1n:0n,J=s===0n?1n:0n,K=w===0n?1n:0n;
if(type==="CROSS")return Z*(4n*X*Y*Y-2n*X*P+I)*(4n*U*T*T-2n*U*Q+J)-K*X*U*(1n+4n*YZT(Y,Z,T));
if(type==="LEFT")return 2n*X*Z*(2n*Y*Y-P+1n)*(4n*U*T*T-2n*U*Q+J);
if(type==="BOTH")return 4n*X*Z*U*(2n*Y*Y-P+1n)*(2n*T*T-Q+1n);
if(type==="RIGHT")return formula("LEFT",G.slice().reverse());return 0n}
function YZT(Y,Z,T){return Y*Z*T}
const types={"1,4":"CROSS","0,4":"LEFT","1,5":"RIGHT","0,5":"BOTH"};
let cnt=0,dp=0,neg=0,pos=0,zero=0;
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 let R=Array.from({length:6},(_,k)=>k).filter(k=>k!==i&&k!==j),type=types[[i,j].join(",")]||"OTHER";
 let Id=[[R[0],R[1]],[R[2],R[3]],[i,j]];
 for(let u=0;u<=2;u++)for(let v=0;v<=2;v++)for(let w=0;w<=2;w++)for(let t=0;t<=2;t++)for(let s=0;s<=2;s++){
 let G=[u,v,w,t,s],P=[0];for(let g of G)P.push(P.at(-1)+g+1);
 let E=Id.map(([a,b])=>[P[a],P[b]]);if(E.some(([a,b])=>b-a<=1))continue;
 let n=P.at(-1)+1,D=defect(n,E),F=formula(type,G);if(D!==F)throw Error(JSON.stringify([i,j,G,D.toString(),F.toString()]));cnt++;if(D<0n)neg++;if(D>0n)pos++;if(D===0n)zero++;
 if(n<=9){let [x,y,z]=E,D0=h(n,[z])*h(n,E)-h(n,[x,z])*h(n,[y,z]);if(D!==D0)throw Error("DP");dp++}
 }
}
console.log({cnt,dp,neg,pos,zero});
```

Three archive connections: S28 [saddle/gap decomposition](https://github.com/eliottcassidy2000/math/commit/2960a2a515c189c0129a5383eb2e3c42eab00f24) asked for the disjoint higher coefficients; [flipped-board witness cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) reads the actual modified board rather than the baseline; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguishes literal seam interval assignments from aggregate counts. These are structural links, not further assumptions.
