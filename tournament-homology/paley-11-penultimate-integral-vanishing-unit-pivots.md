# Paley 11: penultimate homology vanishes integrally; next-degree torsion excluded

This extends [Euler's sign-twisted component basis for Ω9](https://github.com/eliottcassidy2000/each-problem/commit/c18b41cb5c1cdc4162a420f91e0581e048cc97f8) and the [equivariant top contraction](https://github.com/eliottcassidy2000/each-problem/commit/9067e2ee49fdeb3d0823cf492663f953de27a3ff). The penultimate question closes at the Paley tournament of order 11 in the archived distinct-vertex convention, over Z and EVERY field, including characteristic 11.

The forbidden rows give 1980 integral basis columns, represented by sign-twisted sums of ungrounded allowed-word components. Keep the entire raw allowed degree-eight face register (15290 rows occurring in their boundaries). The boundary from Ω9 to that raw register has **exactly 1650 unit pivots**:
- 330 singleton pivots by peeling;
- 1100 two-entry pivot rows;
- 220 three-entry pivot rows.
All integer coefficients throughout the replay are 0, ±1, and the remaining matrix is zero. In the second stage these are actual Gaussian row eliminations, not simply deleting a support. Each pivot is ±1, so the operations give an integral diagonal form with 1650 ones and all other entries zero. No hidden field choice.

Thus ker d9 has rank 330 in every field, and the independently proved integral top injection d10 of rank330 is saturated in Ω9. Since d9 d10=0, H9 over Z is a finite subgroup of the free quotient Ω9/im d10, hence zero. Over every field equality of kernel and image dimensions gives H9=0. Moreover im d9 is saturated in the entire raw degree-eight allowed lattice by the unit pivots, hence in Ω8 and ker d8. Thus H8 has no integral torsion, though its free rank has not been independently computed. H10=0 by top injection. This is not a calculation of all lower Betti numbers.

Exact complete replay:
```js
function paleyBoundary(p=11){
const n=p,m=(1<<n)-1,a=Array.from({length:n},(_,i)=>[...new Set(Array.from({length:n-1},(_,j)=>(j+1)**2%n))].reduce((s,d)=>s|1<<((i+d)%n),0));
let rows=new Map(),cols=0,P=[],par=[],pds=[],dead=[];
function find(i){while(pds[i]!==i){pds[i]=pds[pds[i]];i=pds[i]}return i}
function unite(x,y){x=find(x);y=find(y);if(x!==y){pds[y]=x;dead[x]=dead[x]||dead[y]}}
function walk(w,mask){
 if(w.length===n-1){
  let c=cols++;pds.push(c);dead.push(false);P.push(w);
  let miss=31-Math.clz32(m^mask),perm=w.concat(miss),inv=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)inv^=+(perm[i]>perm[j]);
  par.push(inv);
  for(let j=1;j<w.length-1;j++)if(!(a[w[j-1]]>>w[j+1]&1)){
   let face=w.filter((_,k)=>k!==j),key=face.reduce((s,i)=>s*n+i,0);
   let old=rows.get(key);
   if(old===undefined)rows.set(key,c);
   else{if(old<0||par[old]===inv)throw Error("row");unite(old,c);rows.set(key,-1)}
  }return;
 }
 let avail=a[w.at(-1)]&~mask;
 while(avail){let b=avail&-avail;avail^=b;walk(w.concat(31-Math.clz32(b)),mask|b)}
}
for(let i=0;i<n;i++)walk([i],1<<i);
for(let c of rows.values())if(c>=0)dead[find(c)]=true;
let banks=new Map();
for(let i=0;i<cols;i++){let r=find(i);if(dead[r])continue;if(!banks.has(r))banks.set(r,new Map());let c=banks.get(r),w=P[i];for(let j=0;j<w.length;j++)if(j===0||j===w.length-1||(a[w[j-1]]>>w[j+1]&1)){let key=0;for(let k=0;k<w.length;k++)if(k!==j)key=key*n+w[k];let val=(par[i]^j&1)?-1:1;let v=(c.get(key)||0)+val;if(v)c.set(key,v);else c.delete(key)}} 
const D=[...banks.values()],B=new Map();for(let j=0;j<D.length;j++)for(let [key,val] of D[j]){if(!B.has(key))B.set(key,new Map());B.get(key).set(j,val)}
let queue=[...B].filter(([k,v])=>v.size===1&&Math.abs([...v.values()][0])===1).map(x=>x[0]);let rank=0,removed=new Set();for(let key of queue){let r=B.get(key);if(r.size!==1||Math.abs([...r.values()][0])!==1)continue;let j=[...r.keys()][0];removed.add(j);rank++;for(let k of D[j].keys()){let r=B.get(k);r.delete(j);if(r.size===1&&Math.abs([...r.values()][0])===1)queue.push(k)}}
const initialRank=rank,C=Array.from({length:D.length},()=>new Set());for(let [k,r] of B)for(let j of r.keys())C[j].add(k);
let maxAbs=1,fail=false,pivotSizes={};
while(true){let best=null,bk=null,bj=-1,bs=Infinity,bc=Infinity;
 for(let [k,r] of B){if(!r.size||r.size>bs)continue;let j0=-1,c0=Infinity;for(let [j,v] of r)if(Math.abs(v)===1&&C[j].size<c0){j0=j;c0=C[j].size}if(j0<0)continue;if(r.size<bs||c0<bc){best=r;bk=k;bj=j0;bs=r.size;bc=c0;if(bs===1&&bc===1)break}}
 if(!best)break;const pv=best.get(bj),other=[...C[bj]].filter(k=>k!==bk);pivotSizes[bs]=(pivotSizes[bs]||0)+1;rank++;
 for(let k of other){let rr=B.get(k),v=rr.get(bj)*pv;for(let [j,z] of best){let w=(rr.get(j)||0)-v*z;if(!Number.isSafeInteger(w))throw Error("unsafe");maxAbs=Math.max(maxAbs,Math.abs(w));if(w){rr.set(j,w);C[j].add(k)}else{rr.delete(j);C[j].delete(k)}}}
 for(let j of best.keys())C[j].delete(bk);B.delete(bk);
}
let hist={};for(let r of B.values())if(r.size)hist[r.size]=(hist[r.size]||0)+1;
return{n,allowed:cols,free:D.length,rank,initialRank,remaining:D.length-rank,hist,maxAbs,pivotSizes}
}
const r=paleyBoundary();
console.log(r);
if(r.allowed!==173195||r.free!==1980||r.rank!==1650||
 r.initialRank!==330||r.remaining!==330||Object.keys(r.hist).length||
 r.maxAbs!==1||r.pivotSizes[2]!==1100||r.pivotSizes[3]!==220)
 throw Error("certificate");
```
Expected:
```json
{
  "n": 11,
  "allowed": 173195,
  "free": 1980,
  "rank": 1650,
  "initialRank": 330,
  "remaining": 330,
  "hist": {},
  "maxAbs": 1,
  "pivotSizes": {
    "2": 1100,
    "3": 220
  }
}
```
The initial singleton stage is valid integer row elimination: the pivot row has just one nonzero, so clearing its column changes no other column. The second stage chooses an actual unit with small support, clears the pivot column by row additions, and then deletes pivot row/column (equivalently clear the rest of the pivot row by column additions). The stored maps maintain every remaining signed entry. This supplies a replayable certificate in characteristic 11 without any eigenvalue diagonalization, and strengthens the archived characteristic-89 computation.
