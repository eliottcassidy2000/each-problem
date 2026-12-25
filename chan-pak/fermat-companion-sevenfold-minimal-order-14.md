# Sevenfold symmetry at 7F4 occurs: four minimum-order cores

This resolves existence at H=7·65537=458759 in the [seven-orbit Fermat-companion program](https://github.com/eliottcassidy2000/each-problem/commit/34d92ccd7b823ccfa1491cbdd3c4f6446ada0b74), not the Fermat-prime conjecture or unrestricted Hamilton count coverage. The smallest order with that count and an order-seven automorphism is **14**. At that order there are exactly **four** isomorphism classes, in two converse pairs. Each has automorphism group of order seven.

By the cited mixed-orbit floor, H=458759 excludes mixed seven-orbits. Two uniform orbits force a factor 49 and a Paley module forces a factor 63. Thus exactly one carousel-seven orbit is present and is a module. Any other SCC in the quotient is a singleton: the component containing the orbit has count at least 175 and divisible by seven, and the entire count is seven times a prime, so this component already accounts for the entire count. Remove the singleton SCCs. The cited census excludes strong marked quotients through order six. We independently exclude order seven and find all order-eight marked quotient witnesses.

## Exact marked quotient count

Take an order of all the exterior sites, omitting the marked carousel module. Every backward edge in this order forces a module visit in that gap. A visit is legal internally exactly when the preceding exterior site beats the module and the module beats the following site. Thus a backward gap that cannot accept a visit rejects the ordering; any remaining legal forward gap or endpoint is optional. With c mandatory and d optional slots, its exact contribution is sum_j binom(d,j) F_(c+j), where F_r is the ordered-visit bank (0,175,1638,6678,15120,20160,15120,5040), with unavailable r read as zero. Each actual Hamilton path determines the exterior order and slots uniquely.

Enumerate exterior tournaments up to isomorphism, then every subset of their sites beaten by the mark. Canonicalization groups vertices by score, then minimizes the adjacency mask within all orders of the score groups; vertex augmentation yields all exterior isomorphism classes. The 56 order-six and 456 order-seven exterior classes give the following complete banks. Counts of charts need not be counts of marked isomorphism classes, since automorphisms of the exterior may identify contact masks.

| quotient order | strong charts | distinct counts | greatest below target | least above target | hit charts |
|---|---:|---:|---:|---:|---:|
|7|2771|1061|458143|459053|0|
|8|50668|21315|458731|458983|4|

The four hits are (exterior mask, mask of exterior sites beaten by the mark) = (557200,3), (557200,7), (68610,15), (68610,31), lexicographic pair bits with one pointing low-to-high. Ordinary endpoint subset DP on each expanded board independently gives 458759. The first board, for example, has row masks
```
[398,412,440,496,481,451,391,4096,1152,511,2815,9215,3967,6143].
```
The strong core has 7+7=14 vertices. At that order automorphisms act freely on Hamilton paths and so the group order divides 7·65537. The prime 65537 exceeds the order, so Cauchy's theorem leaves only the order-seven group. Any isomorphism or anti-isomorphism must preserve the marked seven-orbit, hence act on the quotient. The four marked quotient canonical keys are distinct. Converse exchanges the first hit with the fourth and the second with the third. For larger orders all ordinal paddings of these cores are examples, but additional larger strong cores are not classified.

Three archive comparisons: [Ihara cut/cycle split](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b) suggests separating forced gaps from optional visits; [Hopf coefficient stratification](https://github.com/eliottcassidy2000/math/commit/745d2f9883cfe5fe780a1d374e670b98d86d2dd7) distinguishes the visit-weight bank from a scalar count; [Hertzsprung successions](https://github.com/eliottcassidy2000/math/commit/9dba7d377faf4f1e70b7fe1ce29e985933136aa6) illustrates why literal adjacent positions, not just counts of allowed arcs, determine the mandatory gaps.

Exact replay; all expanded integer counts are at most 14!<2^53.
```js
function canon(R){
 const n=R.length,deg=x=>{let t=0;for(;x;x&=x-1)t++;return t;};
 const d=R.map(deg), seq=d.slice().sort((a,b)=>a-b);
 let best=Infinity;
 function visit(S,p){if(p.length===n){let z=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)z|=((R[p[i]]>>p[j])&1)<<k++;best=Math.min(best,z);return;}for(let i=0;i<n;i++)if(!(S>>i&1)&&d[i]===seq[p.length])visit(S|1<<i,[...p,i]);}
 visit(0,[]);return best;
}
function rows(z,n){let R=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(z>>k++&1)R[i]|=1<<j;else R[j]|=1<<i;}return R;}
function bases(n){let S=new Set([0]);for(let s=1;s<n;s++){let T=new Set;for(const x of S){const R=rows(x,s);for(let u=0;u<1<<s;u++){let A=R.map((r,i)=>r|((u>>i&1)<<s));A.push(((1<<s)-1)^u);T.add(canon(A));}}S=T;}return S;}
function bank(q,goal){
 const n=q-1,Q=1<<n,full=Q-1,H=[0,175,1638,6678,15120,20160,15120,5040],cost=Array.from({length:1<<(n-1)},()=>new Int32Array(Q));
 const pop=new Uint8Array(Q);for(let p=1;p<Q;p++)pop[p]=pop[p&(p-1)]+1;
 for(let bad=0;bad<cost.length;bad++)for(let u=0;u<Q;u++){
 const open=(u>>1)&~u;
 if(bad&~open)continue;
 let c=pop[bad],d=pop[open]-c+(u&1)+1-(u>>(n-1)&1),f=1,s=0;
 for(let j=0;j<=d;j++){s+=f*(H[c+j]||0);f=f*(d-j)/(j+1);}
 cost[bad][u]=s;
 }
 let perms=[],pc=[];function rec(p,s){if(p.length===n){perms.push(p);pc.push(Uint8Array.from({length:Q},(_,x)=>p.reduce((u,v,j)=>u|((x>>v&1)<<j),0)));return;}
 for(let i=0;i<n;i++)if(!(s>>i&1))rec([...p,i],s|1<<i);}rec([],0);
 let S=bases(n), max=0,min=Infinity,hits=[],above=0,nearLo=0,nearHi=Infinity,distinct=new Set,strong=0;
 for(const z of S){
 const R=rows(z,n),tot=new Float64Array(Q);
 for(let i=0;i<perms.length;i++){const p=perms[i];let bad=0;for(let j=0;j<n-1;j++)if(!(R[p[j]]>>p[j+1]&1))bad|=1<<j;const a=cost[bad], b=pc[i];for(let m=1;m<full;m++)tot[m]+=a[b[m]];}
 for(let x=1;x<full;x++){
 const A=R.map((r,i)=>r|((1-(x>>i&1))<<n));A.push(x);
 function reach(v){let s=1<<v,p=0;while(p!==s){p=s;for(let a=s;a;a&=a-1)s|=A[31-Math.clz32(a&-a)];}return s===(1<<q)-1;}
 if(!reach(n)||!A.every((_,i)=>reach(i)))continue;
 const h=tot[x];strong++;distinct.add(h);min=Math.min(min,h);max=Math.max(max,h);
 if(h===goal)hits.push([z,x]);if(h<goal)nearLo=Math.max(nearLo,h);
 if(h>goal){above++;nearHi=Math.min(nearHi,h);}
 }
 }
 return {q,bases:S.size,strong,min,max,hits,above,nearLo,nearHi,distinct:distinct.size};
}
console.log(bank(7,458759),bank(8,458759));
function hp(rows){let n=rows.length,full=(1<<n)-1,dp=new Float64Array((1<<n)*n);for(let j=0;j<n;j++)dp[(1<<j)*n+j]=1;for(let s=1;s<=full;s++)for(let a=s;a;a&=a-1){let j=31-Math.clz32(a&-a),u=dp[s*n+j];if(u)for(let b=rows[j]&~s;b;b&=b-1){let k=31-Math.clz32(b&-b);dp[(s|1<<k)*n+k]+=u}}let z=0;for(let j=0;j<n;j++)z+=dp[full*n+j];return z}

const hits=[[557200,3],[557200,7],[68610,15],[68610,31]];
function marked(R,x){const n=R.length, a=[];let best=Infinity;
function v(P,used){if(P.length===n){let z=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)z|=((R[P[i]]>>P[j])&1)<<k++;let y=0;for(let i=0;i<n;i++)y|=((x>>P[i])&1)<<i;best=Math.min(best,z*(1<<n)+y);return;}for(let i=0;i<n;i++)if(!(used>>i&1))v([...P,i],used|1<<i);}v([],0);return best;}
const F=hits.map(([b,x])=>{const E=rows(b,7),R=Array(14).fill(0);
for(let i=0;i<7;i++)for(let j=0;j<7;j++){if([1,2,3].includes((j-i+7)%7))R[i]|=1<<j;if(E[i]>>j&1)R[i+7]|=1<<(j+7);}
for(let i=0;i<7;i++)for(let j=0;j<7;j++){if(x>>j&1)R[i]|=1<<(7+j);else R[7+j]|=1<<i;}
return {b,x,H:hp(R),R,key:marked(E,x),converse:marked(E.map((v,j)=>127^v^(1<<j)),127^x)};
});console.log(F);
```
