# Cyclic order-three detection of the cubic-surface Picard obstruction

2026-12-30. Supplemental cubic-solubility session. This is an exhaustive integral finite-group result, not a rational-point or Brauer–Manin sufficiency theorem.

## Theorem

For every subgroup G of W(E6) acting on the marked geometric Picard lattice L of a smooth cubic surface, H^1(G,L)[3-primary] has exponent dividing 3 and is detected by its restrictions to cyclic subgroups of order 3. Its dimension is at most 2. For a Sylow 3-subgroup P the complete census of the 50 subgroups of one fixed Sylow group is:

|order|fixed rank|H^1(P,L)|count|
|---:|---:|---|---:|
|1|7|0|1|
|3|5|0|3|
|3|3|0|15|
|3|1|(Z/3)^2|4|
|9|1|0|6|
|9|1|Z/3|13|
|9|3|0|3|
|27|1|0|3|
|27|1|Z/3|1|
|81|1|0|1|

Thus 10 of the 28 rank-one 3-subgroups have *zero* cohomology; the previous invariant-degree and skew-set obstruction cannot be identified with a Brauer obstruction. In particular the full Sylow group has rank one and zero H^1. If G contains a Sylow group with zero H^1, its three-primary cohomology is zero. No claim about two-primary cohomology follows.

## Proof and exact replay

Let B be the integer matrix stacking (g-I) over any generating set. A rational 1-cocycle is a coboundary, by the averaging identity for a finite group. An integral cocycle therefore has the form g↦(g-I)v with v∈L⊗Q and Bv integral. Modulo integral coboundaries this is the saturation of im(B) divided by im(B), hence the torsion of coker(B). Conversely integrality on generators implies integrality on every group element. Smith factors, not rational rank, compute the exact cohomology.

After the Smith computation confirms exponent 3, every class has representative v=x/3, x∈L (subtract a rational fixed vector if necessary). The representatives are K=ker(B mod 3). Two represent the same class iff their difference is the mod-three reduction of the *integral* fixed lattice L^P. Thus H^1(P,L)=K/(L^P mod 3). For each cyclic subgroup C of order 3 the restriction is zero iff x belongs to L^C mod 3, regardless of the choice of representative. We enumerate all 3^7=2187 residue vectors for every P and explicitly verify that K intersected with the reductions of all such fixed lattices equals L^P mod 3. These fixed lattices are computed by unimodular integer kernel elimination, not by substituting a modular fixed lattice. The check covers every 3-subgroup by Sylow conjugacy. For arbitrary G, restriction to a Sylow P is injective on three-primary H^1 since corestriction after restriction is multiplication by [G:P], prime to 3. This proves all asserted bounds and detection.

In the geometric setting the finite line field carries the full Picard action. Inflation–restriction identifies H^1 of the absolute Galois group with the finite action group's H^1 (a continuous homomorphism from the kernel to a free discrete lattice is zero). This is the cohomological algebraic Brauer register, not a point algorithm: the arithmetic local evaluation and any sufficient global obstruction must be established separately.

The following standalone JavaScript reproduces the full group, Smith calculation, and literal modular restrictions; checksum all 50 subgroups. Baseline group construction from https://github.com/eliottcassidy2000/each-problem/commit/77bbcce8bae985b3720d98aea6923f3e8f2608f6 .

```js
const L=[];
for(let i=0;i<6;i++){let v=Array(7).fill(0);v[i+1]=1;L.push(v)}
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let v=Array(7).fill(0);v[0]=1;v[i+1]=v[j+1]=-1;L.push(v)}
for(let i=0;i<6;i++){let v=Array(7).fill(-1);v[0]=2;v[i+1]=0;L.push(v)}
const ix=new Map(L.map((v,i)=>[v.join(","),i]));
const gs=[];
for(let i=1;i<6;i++)gs.push(L.map(v=>{let w=v.slice();[w[i],w[i+1]]=[w[i+1],w[i]];return ix.get(w.join(","))}));
const root=[1,-1,-1,-1,0,0,0], dot=(a,b)=>a[0]*b[0]-a.slice(1).reduce((s,x,i)=>s+x*b[i+1],0);
gs.push(L.map(v=>ix.get(v.map((x,i)=>x+dot(v,root)*root[i]).join(","))));
const id=Array.from({length:27},(_,i)=>i), key=p=>String.fromCharCode(...p), mul=(a,b)=>b.map(x=>a[x]), ki=key(id);
function pow(g,k){let z=id;while(k){if(k&1)z=mul(g,z);k>>=1;if(k)g=mul(g,g)}return z}
let W=[id],seen=new Set([ki]);
for(let i=0;i<W.length;i++)for(const g of gs){let u=mul(g,W[i]),k=key(u);if(!seen.has(k)){seen.add(k);W.push(u)}}
if(W.length!==51840)throw Error("W order");
let th=W.filter(g=>key(pow(g,81))===ki),P=[id];
while(P.length<81){let ps=new Set(P.map(key));let g=th.find(g=>!ps.has(key(g))&&P.every(x=>ps.has(key(mul(mul(g,x),pow(g,80))))));if(!g)throw Error("Sylow");let a=P.slice();for(let h=g;!ps.has(key(h));h=mul(g,h))a.push(...P.map(x=>mul(h,x)));P=a}
const pk=new Map(P.map((p,i)=>[key(p),i])),tab=P.map(a=>P.map(b=>pk.get(key(mul(a,b))))),bit=i=>1n<<BigInt(i);
function extend(H,g){let a=H.a.slice(),mask=H.mask,gens=[...H.gens,g];for(let i=0;i<a.length;i++)for(const x of gens){let z=tab[x][a[i]];if(!(mask&bit(z))){mask|=bit(z);a.push(z)}}return {mask,a,gens}}
let S=[{mask:1n,a:[0],gens:[]}],SS=new Set(["1"]);
for(let i=0;i<S.length;i++)for(let g=1;g<81;g++)if(!(S[i].mask&bit(g))){let Q=extend(S[i],g),k=Q.mask.toString();if(!SS.has(k)){SS.add(k);S.push(Q)}}
function eg(a,b){let aa=a<0n?-a:a,bb=b<0n?-b:b,x0=1n,y0=0n,x1=0n,y1=1n;while(bb){let q=aa/bb;[aa,bb]=[bb,aa%bb];[x0,x1]=[x1,x0-q*x1];[y0,y1]=[y1,y0-q*y1]}return [aa,a<0n?-x0:x0,b<0n?-y0:y0]}
const M=P.map(g=>{let cols=[L[g[6]].map((v,i)=>v+L[g[0]][i]+L[g[1]][i]),...Array.from({length:6},(_,i)=>L[g[i]])];return Array.from({length:7},(_,i)=>cols.map((v,j)=>BigInt(v[i]-(i===j?1:0))))});

function smith(A){
 A=A.map(r=>r.slice());let m=A.length,n=A[0]?.length||0,k=0, out=[];
 while(k<m&&k<n){
  let p=-1,q=-1;for(let i=k;i<m;i++)for(let j=k;j<n;j++)if(A[i][j]!==0n&&(p<0||abs(A[i][j])<abs(A[p][q]))){p=i;q=j}
  if(p<0)break;
  [A[k],A[p]]=[A[p],A[k]];for(let i=0;i<m;i++)[A[i][k],A[i][q]]=[A[i][q],A[i][k]];
  while(true){
   let changed=false;
   for(let i=k+1;i<m;i++)if(A[i][k]){let t=A[i][k]/A[k][k];for(let j=k;j<n;j++)A[i][j]-=t*A[k][j];if(A[i][k]){[A[k],A[i]]=[A[i],A[k]];changed=true;break}}
   if(changed)continue;
   for(let j=k+1;j<n;j++)if(A[k][j]){let t=A[k][j]/A[k][k];for(let i=k;i<m;i++)A[i][j]-=t*A[i][k];if(A[k][j]){for(let i=0;i<m;i++)[A[i][j],A[i][k]]=[A[i][k],A[i][j]];changed=true;break}}
   if(changed)continue;
   let r=-1;for(let i=k+1;i<m&&r<0;i++)for(let j=k+1;j<n;j++)if(A[i][j]%A[k][k]){r=i;break}
   if(r<0)break;
   for(let j=k;j<n;j++)A[k][j]+=A[r][j];
  }
  out.push(abs(A[k][k]));k++;
 }
 return out;
}
const abs=x=>x<0n?-x:x;

function fixed(G){
 let B=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>BigInt(i===j)));
 for(const row of G.gens.flatMap(g=>M[g])){
   let k=B[0].length,c=Array.from({length:k},(_,j)=>row.reduce((a,v,i)=>a+v*B[i][j],0n)),j=c.findIndex(x=>x!==0n);if(j<0)continue;
   for(let i=0;i<7;i++)[B[i][0],B[i][j]]=[B[i][j],B[i][0]];[c[0],c[j]]=[c[j],c[0]];
   for(let j=1;j<k;j++){if(!c[j])continue;let [g,a,b]=eg(c[0],c[j]);for(let i=0;i<7;i++){let x=B[i][0],y=B[i][j];B[i][0]=a*x+b*y;B[i][j]=-(c[j]/g)*x+(c[0]/g)*y}c[0]=g;c[j]=0n}
   B=B.map(r=>r.slice(1));
 }
 return B;
}
function digits(x,n){let a=[];for(let i=0;i<n;i++){a.push(BigInt(x%3));x=Math.floor(x/3)}return a}
const mod=x=>Number((x%3n+3n)%3n), enc=a=>a.reduce((z,x,i)=>z+mod(x)*3**i,0);
function span(B){const k=B[0].length,A=new Set();for(let t=0;t<3**k;t++){const d=digits(t,k);A.add(enc(B.map(r=>r.reduce((s,x,i)=>s+x*d[i],0n))))}return A}
const fix=S.map(G=>span(fixed(G))), rows=[], hist={};
const cyc=S.map((G,i)=>({G,i})).filter(({G})=>G.a.some(g=>extend(S[0],g).a.length===G.a.length));
for(let i=0;i<S.length;i++){
 const G=S[i],D=smith(G.gens.flatMap(g=>M[g])),rank=7-D.length,tor=D.filter(x=>x>1n).map(String);
 const K=[];for(let t=0;t<3**7;t++){let a=digits(t,7);if(G.gens.every(g=>M[g].every(r=>mod(r.reduce((s,x,i)=>s+x*a[i],0n))===0)))K.push(t)}
 if(K.length!==fix[i].size*3**tor.length)throw Error("mod3 verification");
 let C=cyc.filter(({G:C})=>(C.mask&G.mask)===C.mask),U=K.filter(t=>C.filter(({G})=>G.a.length===3).every(({i})=>fix[i].has(t)));
 let hidden=U.length/fix[i].size;
 let k=[G.a.length,rank,tor.join(".")||"0",hidden].join(" ");hist[k]=(hist[k]||0)+1;
 rows.push({order:G.a.length,rank,tor,hidden,gens:G.gens});
}
if(S.length!==50||rows.some(r=>r.hidden!==1||r.tor.some(x=>x!=="3")))throw Error("detection");console.log(hist);

```

The archived marked cocycle restriction analysis (https://github.com/eliottcassidy2000/math/commit/4a1adf98e23600048a0308c3fd864ea29c78d0ea), saturated eight-plane lattice (https://github.com/eliottcassidy2000/math/commit/7c2602f3b4744628337b18bbd18991ddb3ecf2a0), and reduced Sylow visibility versus integral lift (https://github.com/eliottcassidy2000/math/commit/5cda79bbbf7836cb191dd33116748423d9f6980c) motivate keeping named restriction maps, actual saturation, and modular versus integral fixed vectors separate. The direct low-degree supplied-point descent in ongoing cubic work is complementary: absence of a Picard obstruction is not supply of a bounded degree-seven point.
