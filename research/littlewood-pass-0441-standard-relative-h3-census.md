# Pass 441 — Opus S55: relative detection and the GLMY inclusion test

Pinned source [S55](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) reports five eight-site tournaments with beta3=beta4=1 and at least one positive beta3 deletion whose inclusion has rank zero. This is the old distinct-vertex convention. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/bfc7525da9924ede97b63737eb2b79e2c15935c3) distinguishes standard regular paths, with nonconsecutive repetitions allowed, from that convention, and distinguishes genuine relative Omega(T)/Omega(Y) from dropping old faces before imposing forbidden rows. Here both tests use standard regular paths.

## Exhaustive seven-site relative census
Over Q, among all 2^21 labeled seven-site tournaments and their seven named deletions, the genuine and naive relative H3 ranks have this joint histogram:
| genuine | naive | count |
|---:|---:|---:|
|0|0|13,693,904|
|1|0|984,480|
|1|1|1,680|

Total 14,680,064 pairs. Thus of 986,160 true positive cards, the naive test keeps only 1/587. Unlike the distinct-path test at smaller n, it produces no false positives here. Orbit weighting is safe: evaluate every vertex of each representative and multiply by its number of different labeled copies, not by 7!.

Strong regular founder 22066 (lexicographic upper-triangle bit mask, low bit first) has H3 rank one. Every one of its seven genuine relative H3 ranks is one, while only the v=2 naive rank is one. The forbidden obstruction dimensions in degree three are (4,4,21,4,4,4,4). This is a named strong example independent of the nongeneric archive rank-zero inclusions.

## First actual standard inclusion extension bank

For child masks 22066 (strong regular) and 167 (not strong), both standard H3 rank one, add vertex seven with all 128 choices of orientations. Retain strong parents with positive standard H3. For the first child there are 76 and for the second there are 66. Every retained parent has H3 rank one and the named inclusion has rank one. The other choices are not claimed to have zero inclusion with positive parent. This finite bank does not establish injectivity for all standard regular paths, nor replay the archived five cases. A wider bank of positive seven-site child types is the next necessary step.

For raw boundaries M_p, let F_p be the forbidden-row submatrix. dim Omega_p=N_p-rank F_p and rank d_p=rank M_p-rank F_p. The genuine relative calculation uses every forbidden constraint before deleting the old chain group; the naive one keeps only new rows. To compute the inclusion rank, append child allowed-path basis columns to M_{p+1}, with an auxiliary disjoint row copy of the complete child M_p (not just its forbidden rows), then subtract rank M_{p+1}+rank M_p(child). Indeed the extra rank after eliminating child boundary rows measures the child cycle image modulo parent boundaries. All exact ranks are rational; unit integer pivots are an acceleration, not a torsion assertion.

## Reproducible code

Census (may take several minutes):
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

function quot(A,v,m=5){let L=paths(A,m),a=info(A,m),b=info(child(A,v),m),P=[];for(let p=1;p<=m;p++){let Q=raw(A,p,L),fresh=new Set([...Q.row].filter(([k])=>k.split(',').map(Number).includes(v)).map(([k,i])=>i)),indices=L[p].map((x,i)=>x.includes(v)?i:-1).filter(i=>i>=0),cols=indices.map(i=>Q.C[i]),Fhat=rank(cols.map(c=>c.filter(([i])=>fresh.has(i)&&Q.forbid.has(i)))),Mhat=rank(cols.map(c=>c.filter(([i])=>fresh.has(i)))),stack=rank(Q.C.map(c=>c.filter(([i])=>fresh.has(i)||Q.forbid.has(i)))),F=a.R[p].F,oldF=b.R[p].F;P[p]={N:indices.length,Fhat,Mhat,stack,F,oldF,hat:indices.length-Fhat,true:indices.length-F+oldF,hatd:Mhat-Fhat,d:stack-F};}let B=[];for(let p=1;p<m;p++)B[p]={hat:P[p].hat-P[p].hatd-P[p+1].hatd,true:P[p].true-P[p].d-P[p+1].d,obsDim:P[p].hat-P[p].true};return {P:P.slice(1),B:B.slice(1)};}

function perms(L){if(!L.length)return [[]];return L.flatMap((x,i)=>perms(L.filter((_,j)=>i!==j)).map(p=>[x,...p]));}
function encode(A,P){let b=0,j=0;for(let i=0;i<P.length;i++)for(let k=i+1;k<P.length;k++)b|=A[P[i]][P[k]]<<j++;return b;}
function scan(n){let P=perms(Array.from({length:n},(_,i)=>i)),D=new Set(),H={},W={},bad=0;for(let b=0;b<1<<(n*(n-1)/2);b++){if(D.has(b))continue;let A=board(n,b),O=new Set(P.map(p=>encode(A,p)));for(let x of O)D.add(x);for(let v=0;v<n;v++){let z=quot(A,v,4),k=z.B[2].true+','+z.B[2].hat;H[k]=(H[k]||0)+O.size;if(!W[k])W[k]={b,v,strong:strong(A),z:z.B};}}return {n,H,W};}
console.log(scan(7));
```

Extension replay:
```js
function board(n,b){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=(b>>k++)&1;A[j][i]=1-A[i][j];}return A;}
function paths(A,p){let layers=[Array.from({length:A.length},(_,i)=>[i])];for(let l=1;l<=p;l++)layers.push(layers[l-1].flatMap(t=>A[t[t.length-1]].flatMap((x,i)=>x?[[...t,i]]:[])));return layers;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t;}return a;}
function min(A){let n=Infinity;for(let k of A.keys())if(k<n)n=k;return n;}
function slowRank(C){let piv=new Map();for(let col of C){let x=new Map(col.map(([i,a])=>[i,BigInt(a)]));while(x.size){let j=min(x),y=piv.get(j);if(!y){piv.set(j,x);break;}let a=x.get(j),b=y.get(j),g=gcd(a,b);a/=g;b/=g;for(let [i,c] of x)x.set(i,c*b);for(let [i,c] of y){let z=(x.get(i)||0n)-a*c;if(z)x.set(i,z);else x.delete(i);}let h=0n;for(let v of x.values()){h=gcd(h,v);if(h===1n)break;}if(h>1n)for(let [i,c] of x)x.set(i,c/h);}}return piv.size;}
function raw(A,p,L){let row=new Map(),allow=new Set(L[p-1].map(x=>x.join(','))),forbid=new Set(),C=[];for(let t of L[p]){let c=[];for(let k=0;k<t.length;k++){let z=t.filter((_,i)=>i!==k);if(z.some((a,i)=>i&&z[i-1]===a))continue;let key=z.join(',');if(!row.has(key)){row.set(key,row.size);if(!allow.has(key))forbid.add(row.size-1);}let j=row.get(key),a=k%2?-1:1,old=c.findIndex(x=>x[0]===j);if(old>=0){c[old][1]+=a;if(!c[old][1])c.splice(old,1);}else c.push([j,a]);}C.push(c);}return {row,C,forbid};}
function info(A,m=4){let L=paths(A,m),R=[],H=[];for(let p=1;p<=m;p++){let o=raw(A,p,L),F=rank(o.C.map(c=>c.filter(([i])=>o.forbid.has(i)))),M=rank(o.C);R[p]={N:L[p].length,F,M,O:L[p].length-F,d:M-F};}for(let p=1;p<m;p++)H[p]=R[p].O-R[p].d-R[p+1].d;return {R,H,L};}
function child(A,v){return A.filter((_,i)=>i!==v).map(r=>r.filter((_,j)=>j!==v));}
function strong(A){for(let rev of [0,1]){let S=new Set([0]),q=[0];for(let j=0;j<q.length;j++)for(let i=0;i<A.length;i++)if(!S.has(i)&&(rev?A[i][q[j]]:A[q[j]][i])){q.push(i);S.add(i);}if(S.size!==A.length)return false;}return true;}
function image(A,v,PI,CI,p=3){let old=child(A,v),oldLayer=CI.L,Q=raw(old,p,oldLayer),P=raw(A,p+1,PI.L),n=A.length,map=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),C=P.C.map(c=>c.slice()),off=P.row.size;let pr=P.row;for(let j=0;j<oldLayer[p].length;j++){let key=oldLayer[p][j].map(i=>map[i]).join(',');if(!pr.has(key))pr.set(key,pr.size+Q.row.size);C.push([[pr.get(key),1],...Q.C[j].map(([i,z])=>[i+off,z])]);}return rank(C)-PI.R[p+1].M-CI.R[p].M;}
function profile(mask){let A=board(8,mask),PI=info(A,5),out=[];for(let v=0;v<A.length;v++){let B=child(A,v),CI=info(B,5),i=CI.H[3]?image(A,v,PI,CI):0;out.push({v,strong:strong(B),h:CI.H.slice(1),i,rel3:PI.H[3]-i+CI.H[2],rel4:PI.H[4]+CI.H[3]-i});}return {mask,h:PI.H.slice(1),R:PI.R.slice(1),out};}
function unitRank(C){let cols=C.map(col=>new Map(col.map(([i,a])=>[i,BigInt(a)]))),rows=new Map();for(let j=0;j<cols.length;j++)for(let i of cols[j].keys()){if(!rows.has(i))rows.set(i,new Set());rows.get(i).add(j);}let todo=[];for(let j=0;j<cols.length;j++)for(let [i,a] of cols[j])if(a===1n||a===-1n)todo.push([i,j]);let alive=cols.map(()=>true),r=0;for(let k=0;k<todo.length;k++){let [i,j]=todo[k];if(!alive[j])continue;let a=cols[j].get(i);if(a!==1n&&a!==-1n)continue;let Cj=cols[j],Js=[...(rows.get(i)||[])];for(let l of Js){if(l===j||!alive[l])continue;let Cl=cols[l],b=Cl.get(i)/a;for(let [u,x] of Cj){let y=(Cl.get(u)||0n)-b*x;if(y){Cl.set(u,y);if(!rows.has(u))rows.set(u,new Set());rows.get(u).add(l);if(y===1n||y===-1n)todo.push([u,l]);}else{Cl.delete(u);rows.get(u)?.delete(l);}}}for(let u of Cj.keys())rows.get(u)?.delete(j);alive[j]=false;cols[j].clear();r++;}let nonzero=cols.filter(z=>z.size);return {r,residual:nonzero.length,max:nonzero.reduce((a,x)=>Math.max(a,x.size),0)};}function rank(C){let u=unitRank(C);return u.residual?slowRank(C):u.r;}
function extend(A,s){let n=A.length;return A.map((r,i)=>[...r,(s>>i)&1]).concat([Array.from({length:n+1},(_,i)=>i===n?0:1-((s>>i)&1))]);}
let found=[],hist={},examples={};for(let b of [22066,167]){let A=board(7,b),CI=info(A,4);for(let s=0;s<128;s++){let B=extend(A,s);if(!strong(B))continue;let PI=info(B,4);if(!PI.H[3])continue;let i=image(B,7,PI,CI),k=[b,PI.H[3],i].join(",");hist[k]=(hist[k]||0)+1;if(!examples[k])examples[k]={b,s,h:PI.H,r:PI.R};if(!i){found.push({b,s,h:PI.H,r:PI.R});}}}JSON.stringify({hist,examples,found})
```

Connections: [relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753), and [zero inclusion despite nonzero Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) all require the actual boundary map. The peer's [four raw boundary ranks](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) separate ranks from mere Betti numbers. No proof of a universal standard good-vertex principle.
