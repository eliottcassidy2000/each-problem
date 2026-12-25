# Pass 444 — Opus S58: a ghost-free zero inclusion and explicit 30-term filling

The [S58 ghost-cycle archive](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) proves a valid vector-space identity, but its proposed bridge from projected codimension to injectivity is not an unrestricted algebraic implication. The [standard regular-path witness](https://github.com/eliottcassidy2000/each-problem/commit/32b673e5e37d950ef901bcf23cd586bd1311f3a8) gives an explicit test. We allow nonconsecutive repeats and suppress adjacent-repeat faces.

Let K=ker d3, B=im d4, pi be coordinate projection onto paths avoiding v. Define K_tv=K∩ker pi and B_tv=B∩ker pi. The exact linear-algebra identity is dim(K/B)=dim(pi K/pi B)+dim(K_tv/B_tv). In particular the archived equivalence for beta3=1 is valid; ghost-freeness means the second term is zero. However an old child cycle can already lie in B, and the equality of dimensions says nothing about preventing this. In fact ghost-freeness together with positive parent and child H3 is not sufficient for injectivity, even when both are strong and the groups are Z.

For mask301 and apex mask10 (delete v=7), there are 151 through-v allowed 3-paths. The raw M3 restricted to these columns has 146 unit pivots, so K_tv has rank5. Project raw parent M4 onto the combined bank of all forbidden rows and all old allowed rows. That projected matrix has 737 unit pivots. Since raw M4 has rank742, B_tv also has rank5. All matrices have zero residual after the unit pivots. The same calculation holds for child mask679, apex mask47. Over Z, saturation of im raw M4 implies saturation of B_tv in K_tv; thus K_tv=B_tv integrally, and over every field. Both pairs are ghost-free, yet the positive child generator dies. This does not contradict a separately restricted n≤7 observation.

## Explicit primitive child cycle and its parent filling

Write an elementary path as its digit word (sites 0..7). The following are sparse signed chain arrays [path, coefficient]. The 16-term child cycle z and the 30-term standard regular 4-chain W obey ∂z=0 and ∂W=z in the *full* regular chain space, so W has no forbidden surviving faces and is in Omega4.

```json
{
  "z": [
    [
      "6542",
      1
    ],
    [
      "0642",
      1
    ],
    [
      "6504",
      1
    ],
    [
      "6204",
      -1
    ],
    [
      "6214",
      1
    ],
    [
      "0614",
      1
    ],
    [
      "0621",
      1
    ],
    [
      "2014",
      1
    ],
    [
      "0421",
      -1
    ],
    [
      "5431",
      -1
    ],
    [
      "0431",
      1
    ],
    [
      "5031",
      1
    ],
    [
      "5043",
      1
    ],
    [
      "5201",
      1
    ],
    [
      "5421",
      1
    ],
    [
      "6520",
      1
    ]
  ],
  "W": [
    [
      "65372",
      1
    ],
    [
      "06372",
      1
    ],
    [
      "50372",
      1
    ],
    [
      "65172",
      -1
    ],
    [
      "06172",
      -1
    ],
    [
      "50172",
      -1
    ],
    [
      "65142",
      1
    ],
    [
      "06142",
      1
    ],
    [
      "50142",
      1
    ],
    [
      "70621",
      1
    ],
    [
      "70421",
      -1
    ],
    [
      "70431",
      1
    ],
    [
      "70632",
      1
    ],
    [
      "70432",
      -1
    ],
    [
      "75432",
      1
    ],
    [
      "50432",
      1
    ],
    [
      "76532",
      1
    ],
    [
      "65214",
      -1
    ],
    [
      "65204",
      1
    ],
    [
      "76521",
      1
    ],
    [
      "75431",
      -1
    ],
    [
      "75421",
      1
    ],
    [
      "76537",
      -1
    ],
    [
      "76517",
      1
    ],
    [
      "75317",
      1
    ],
    [
      "50317",
      1
    ],
    [
      "70317",
      -1
    ],
    [
      "70637",
      -1
    ],
    [
      "70617",
      1
    ],
    [
      "52014",
      1
    ]
  ]
}
```

The child cycle is primitive: unit elimination of the child raw M4 leaves the coefficient at row (0,5,2,0) equal to +1 on z. This residual coordinate vanishes on all child raw 4-boundaries, hence is an integral functional on child H3. Together with H3=Z this gives a primitive generator. The filling is verified by direct signed face cancellation; the rank calculation is needed only to certify primitiveness and the full ghost-free subspace, not to see z die.

## Replay
Sparse integral unit-pivot kernel and solve; track the actual column combinations:
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function rank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let z=t.filter((_,i)=>i!==k);if(z.some((a,i)=>i&&z[i-1]===a))continue;let key=z.join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}else c.push([j,a]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}

function axpy(a,b,c){for(let [i,x]of b){let y=(a.get(i)||0n)+c*x;if(y)a.set(i,y);else a.delete(i)}}
function reduce(C){let cols=C.map(c=>new Map(c.map(([i,a])=>[i,BigInt(a)]))),T=cols.map((_,i)=>new Map([[i,1n]])),R=new Map(),todo=[],alive=cols.map(()=>true),piv=[];for(let j=0;j<cols.length;j++)for(let [i,a]of cols[j]){if(!R.has(i))R.set(i,new Set());R.get(i).add(j);if(a===1n||a===-1n)todo.push([i,j])}for(let k=0;k<todo.length;k++){let [i,j]=todo[k],a=cols[j].get(i);if(!alive[j]||(a!==1n&&a!==-1n))continue;let v=cols[j],u=T[j];for(let l of [...R.get(i)]){if(l===j||!alive[l])continue;let w=cols[l],b=-w.get(i)/a;for(let [h,x]of v){let y=(w.get(h)||0n)+b*x;if(y){w.set(h,y);if(!R.has(h))R.set(h,new Set());R.get(h).add(l);if(y===1n||y===-1n)todo.push([h,l])}else{w.delete(h);R.get(h)?.delete(l)}}axpy(T[l],u,b)}alive[j]=false;for(let h of v.keys())R.get(h)?.delete(j);piv.push({i,a,v,u})}let kernel=[];for(let j=0;j<cols.length;j++)if(alive[j]){if(cols[j].size)throw Error("nonunit");kernel.push(T[j])}return {piv,kernel};}
function solve(E,v){let w=new Map(v),x=new Map();for(let {i,a,v,u}of E.piv){let b=(w.get(i)||0n)/a;if(b){axpy(w,v,-b);axpy(x,u,b)}}return {res:w,x};}
function target(z,L,raw){let w=new Map();for(let [i,a]of z){let key=L[i].join(',');if(!raw.row.has(key))raw.row.set(key,raw.row.size);w.set(raw.row.get(key),a)}return w}
function bd(v,C){let w=new Map();for(let [j,a]of v)axpy(w,new Map(C[j].map(([i,x])=>[i,BigInt(x)])),a);return w}
function cert(b,s){let A=board(7,b),B=A.map((r,i)=>[...r,(s>>i)&1]).concat([Array.from({length:8},(_,i)=>i===7?0:1-((s>>i)&1))]);let L=paths(A,4),P=paths(B,4),M=raw(A,3,L),F=raw(A,4,L),N=raw(B,4,P),E=reduce(M.C),Fc=reduce(F.C),Nc=reduce(N.C),best=null;for(let z of E.kernel){let w=solve(Fc,target(z,L[3],F));if(![...w.res.values()].some(a=>a===1n||a===-1n))continue;let t=target(z,L[3],N),y=solve(Nc,t);if(y.res.size)throw Error("not filled");let check=bd(y.x,N.C);axpy(check,t,-1n);if(check.size||bd(z,M.C).size)throw Error("bad verify");let score=z.size+y.x.size;if(!best||score<best.score)best={score,z,y:y.x,res:w.res}}if(!best)throw Error("no primitive");let out=(Z,layer)=>[...Z].map(([i,a])=>[layer[i].join(''),Number(a)]);return {b,s,score:best.score,z:out(best.z,L[3]),fill:out(best.y,P[4]),res:[...best.res].map(([i,a])=>[[...F.row].find(([k,j])=>j===i)?.[0],Number(a)])}}

console.log(cert(301,10));
```

Rank formula for ghost spaces (rational; unit pivots complete on these concrete matrices):
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function rank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let z=t.filter((_,i)=>i!==k);if(z.some((a,i)=>i&&z[i-1]===a))continue;let key=z.join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}else c.push([j,a]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}
function ghost(A,v){let L=paths(A,4),Q=raw(A,3,L),P=raw(A,4,L);let tv=L[3].map((t,i)=>t.includes(v)?i:-1).filter(i=>i>=0),K=tv.length-rank(tv.map(i=>Q.C[i]));let keep=new Set([...P.row].filter(([k,i])=>P.forbid.has(i)||!k.split(',').map(Number).includes(v)).map(([k,i])=>i));let R=rank(P.C.map(c=>c.filter(([i])=>keep.has(i)))),M=rank(P.C),B=M-R;return {K,B,ghost:K-B,oldCodim:info(A,4).H[3]-K+B,ntv:tv.length,R,M};}function extend(A,s){return A.map((r,i)=>[...r,(s>>i)&1]).concat([Array.from({length:8},(_,i)=>i===7?0:1-((s>>i)&1))]);}
console.log(ghost(extend(board(7,301),10),7),ghost(extend(board(7,679),47),7));
```

Archive bridges: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) keeps the exact rows; [a mandatory triangle coefficient](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e) motivates certifying a primitive residual, not just a rank; [projected false dependence](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) is the same danger in the codimension-to-injectivity step. The peer's [relative good-vertex architecture](https://github.com/eliottcassidy2000/each-problem/commit/e309e1bab53266bc799052720562a73fa5e9e798) uses true chain inclusions rather than projections. No claim that the displayed support is minimal.
