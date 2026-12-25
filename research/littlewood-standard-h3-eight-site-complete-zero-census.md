# Complete eight-site strong standard-H3 positive-to-positive zero-inclusion census

Supplement to [pass 443](https://github.com/eliottcassidy2000/each-problem/commit/32b673e5e37d950ef901bcf23cd586bd1311f3a8) and [pass 444](https://github.com/eliottcassidy2000/each-problem/commit/bed48273f8d1ff339169196744696071110599f9).

The complete seven-site census has 33 positive standard H3 isomorphism types among 456. Every positive child has rational H3 rank one. For every representative add the eighth vertex in all 128 orientations, testing the actual regular complex with nonconsecutive repeats. Retain the strong parents with positive H3. There are 2,660 retained orientations (before quotienting child automorphisms); every parent has rational H3 rank one. Exactly FOUR inclusions have rank zero, all others rank one.

| Child upper-triangle mask | Apex mask | Deleted outdegree | Canonical parent mask | Parent sorted scores |
|---|---:|---:|---:|---|
|301|10|5|38645|2,2,2,3,4,5,5,5|
|679|47|2|70381|2,2,2,3,4,5,5,5|
|4718|12|5|602449|2,2,3,3,4,4,5,5|
|4718|31|2|594396|2,2,3,3,4,4,5,5|

All four child types here are rigid (the last two share a child type); distinct canonical parent masks and 8! labeled copies prove four distinct rigid parent types. Thus no parent can have two different zero-inclusion roots of this positive-to-positive kind at order eight. Each listed parent/child H3=Z and the actual map is zero over Z and every field, by complete unit pivots on their raw matrices and stacked inclusion matrices. For the first pair see pass443. For the second pair, raw child ranks F3/M3=87/107, F4/M4=277/292; parent F3/M3=185/225, F4/M4=786/838; the stacked rank is 945=838+107. Every one of these integer eliminations has zero residual. Each of the four examples is ghost-free. The second pair has 155 through-v columns, rank149, projected raw M4 rank832, full838, with all unit pivots. So K_tv=B_tv has rank6 rather than the first family's rank5.

## Exact rooted degree histogram

| Outdegree | Retained extension choices | Zero maps | Labeled choices at a fixed deleted vertex | Labeled failures |
|---:|---:|---:|---:|---:|
|1|79|0|394800|0|
|2|433|2|2081520|10080|
|3|818|0|3877440|0|
|4|818|0|3877440|0|
|5|433|2|2081520|10080|
|6|79|0|394800|0|

The three nonrigid positive children 167,303,22066 have label orbit size1680; the other thirty have size5040. Weight each choice of raw orientation by its child's orbit size. Multiplying by eight counts all possible root labels. Thus 161,280 of 101,660,160 labeled rooted positive-to-positive strong cards fail, fraction 3/1891. In degree2 or5 the failure rate is 2/413. Exact symmetry is by converse, not a sampling artifact. This is a rational census with integral checks on all four zero cases, not an all-characteristic census of every retained or excluded card.

## Second primitive explicit filling

For (4718,12), below is a primitive 17-term child z and a parent filling W of 17 terms. It has residual child row 1031 equal to +1 after unit elimination. Direct boundary cancellation in the full regular space gives ∂W=z and ∂z=0. Both examples are explicit but their support is not claimed minimal.

```json
{
  "z": [
    [
      "6541",
      1
    ],
    [
      "0641",
      1
    ],
    [
      "1041",
      1
    ],
    [
      "1541",
      -1
    ],
    [
      "6531",
      -1
    ],
    [
      "0631",
      -1
    ],
    [
      "1531",
      1
    ],
    [
      "6532",
      1
    ],
    [
      "0632",
      1
    ],
    [
      "1032",
      1
    ],
    [
      "1532",
      -1
    ],
    [
      "1031",
      -1
    ],
    [
      "6152",
      1
    ],
    [
      "6154",
      -1
    ],
    [
      "6124",
      1
    ],
    [
      "0624",
      1
    ],
    [
      "1024",
      1
    ]
  ],
  "W": [
    [
      "65371",
      1
    ],
    [
      "06371",
      1
    ],
    [
      "15371",
      -1
    ],
    [
      "10241",
      1
    ],
    [
      "10271",
      -1
    ],
    [
      "65271",
      -1
    ],
    [
      "06271",
      -1
    ],
    [
      "15271",
      1
    ],
    [
      "65241",
      1
    ],
    [
      "06241",
      1
    ],
    [
      "15241",
      -1
    ],
    [
      "10371",
      1
    ],
    [
      "61524",
      1
    ],
    [
      "65327",
      1
    ],
    [
      "06327",
      1
    ],
    [
      "10327",
      1
    ],
    [
      "15327",
      -1
    ]
  ]
}
```

Exact extension census:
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
function unitRank(C){let cols=C.map(col=>new Map(col.map(([i,a])=>[i,BigInt(a)]))),rows=new Map();for(let j=0;j<cols.length;j++)for(let i of cols[j].keys()){if(!rows.has(i))rows.set(i,new Set());rows.get(i).add(j);}let todo=[];for(let j=0;j<cols.length;j++)for(let [i,a] of cols[j])if(a===1n||a===-1n)todo.push([i,j]);let alive=cols.map(()=>true),r=0;for(let k=0;k<todo.length;k++){let [i,j]=todo[k];if(!alive[j])continue;let a=cols[j].get(i);if(a!==1n&&a!==-1n)continue;let Cj=cols[j],Js=[...(rows.get(i)||[])];for(let l of Js){if(l===j||!alive[l])continue;let Cl=cols[l],b=Cl.get(i)/a;for(let [u,x] of Cj){let y=(Cl.get(u)||0n)-b*x;if(y){Cl.set(u,y);if(!rows.has(u))rows.set(u,new Set());rows.get(u).add(l);if(y===1n||y===-1n)todo.push([u,l]);}else{Cl.delete(u);rows.get(u)?.delete(l);}}}for(let u of Cj.keys())rows.get(u)?.delete(j);alive[j]=false;cols[j].clear();r++;}let nonzero=cols.filter(z=>z.size);return {r,residual:nonzero.length,max:nonzero.reduce((a,x)=>Math.max(a,x.size),0)};}function rank(C){let u=unitRank(C);return u.residual?slowRank(C):u.r;}function extend(A,s){let n=A.length;return A.map((r,i)=>[...r,(s>>i)&1]).concat([Array.from({length:n+1},(_,i)=>i===n?0:1-((s>>i)&1))]);}let hist={},found=[];for(let b of [167,299,301,303,679,691,811,813,1203,4715,4718,4729,5228,5236,5241,5364,5748,9320,9324,9332,9333,9392,9394,9395,9400,9452,9457,9520,9522,9585,9593,9781,22066]){let A=board(7,b),CI=info(A,4),H={};for(let s=0;s<128;s++){let B=extend(A,s);if(!strong(B))continue;let PI=info(B,4);if(!PI.H[3])continue;let i=image(B,7,PI,CI),d=B[7].reduce((a,e)=>a+e,0),k=[d,PI.H[3],i].join(",");H[k]=(H[k]||0)+1;hist[k]=(hist[k]||0)+1;if(!i)found.push({b,s,d,h:PI.H,r:PI.R});}console.log({b,H,zero:found.length});}JSON.stringify({hist,found})
```

Explicit primitive certificate:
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

console.log(cert(4718,12));
```

Archive connections: [S57 outdegree predictor](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [S58 ghost-cycle identity](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9), and [relative acyclicity through deletion](https://github.com/eliottcassidy2000/math/commit/de30198be2b3ac17ceece4bfbeb184b717db6753). The [peer's distinct-path inclusion tests](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) remain a distinct convention.
