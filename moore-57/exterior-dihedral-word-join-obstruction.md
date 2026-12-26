# The 28 near-witness words cannot be repaired by rotations and reflections alone

This tests the specific [28-word external collision near-witness](https://github.com/eliottcassidy2000/each-problem/commit/b5c8a2a535bf94497fce03b0409e03938aba3dc2) in the order-seven equitable split-ladder chart. Independently rotating or reflecting entire words preserves symbol counts and each same-word autocorrelation. It does **not** suffice to repair the off-orbit agreements: every pair bank is separately nonempty, but their exact simultaneous join is empty. Thus at least one word must change its dihedral necklace if this fixture is used. Other word banks, the 72-case exterior quotient, and Moore-57 remain undecided.

## Pair signatures and shared phase registers

For orbit labels a<b, let each family choose reflection signs x_a,x_b independently and relative shift k=t_b-t_a mod 7. Its contribution to the prescribed seven-displacement vector is the corresponding rotation of the correlation of the two reflected words. A pair bank stores the full seven-family choices (reflection, reflection, relative translation), not just the summed vector. Enumerate the first three families' sums and hash them; join the last four to the exact requested sum. Each correlation coordinate is at most seven per family so base-64 packing is carry-free (at most 49). The 42-bit sum is exact in JS Number.

After fixing t_0=0 family by family, compatibility of pair records is exact: shared reflection bits must agree and k_ab=t_b-t_a must telescope around each triangle. The six pair banks (01,02,03,12,13,23) have sizes 310760,57252,4564,1440,63776,229122. The initial simultaneous join on labels 0,1,2 has exactly 24 records; none can be extended by label 3. For rotations alone, even pair (1,2) fails: families separately yield the seven cyclic shifts of their correlation vector, but no sum equals (4,4,12,12,12,12,12). Reflection makes that pair possible and exposes the actual incompatible join.

## Exact replay

```js
const w=`2023021/0331221/3122030/1101033
0013323/1121312/3033200/1200122
1310002/0111023/2233121/3032320
3210133/0230003/1212210/0113232
2302033/2033221/0310112/0123110
3013113/1232020/2011321/0302302
1201102/0231210/3113023/0322330`.split("\n").map(x=>x.split("/"));
const L=[0,1,2,3,4,5,6],m=x=>(x%7+7)%7,P=L.map(i=>64**i);
const enc=v=>v.reduce((s,x,i)=>s+x*P[i],0);
let A=Array.from({length:28},()=>Array(28).fill(0));
for(let a=0;a<4;a++)for(const t of L){
  const i=7*a+t;
  A[i][7*(a^2)+t]=4;A[i][7*(a^1)+t]=1;
  A[i][7*(a^1)+m(t+(a%2?1:-1))]=1;
}
const target=(a,b)=>L.map(d=>56*+(a===b&&d===0)+12-A[7*a][7*b+d]
 -A[7*a].reduce((s,x,j)=>s+x*A[j][7*b+d],0)-+(a===b));
const cov=(x,y)=>L.map(d=>L.filter(t=>x[t]===y[m(t+d)]).length);
const ref=(x,b)=>b?L.map(j=>x[m(-j)]).join(""):x;
function pair(a,b,reflect=true){
 const q=reflect?28:7;
 const D=w.map(f=>{let v=[];for(let x=0;x<(reflect?2:1);x++)
   for(let y=0;y<(reflect?2:1);y++){
     let bnk=cov(ref(f[a],x),ref(f[b],y));
     for(const k of L)v.push(enc(L.map(d=>bnk[m(d+k)])));
   }return v;});
 const T=enc(target(a,b)),M=new Map,good=[];
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++){
   let z=D[0][i]+D[1][j]+D[2][k],r=M.get(z)??[];
   r.push([i,j,k]);M.set(z,r);
 }
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k<q;k++)for(let l=0;l<q;l++){
   let z=D[3][i]+D[4][j]+D[5][k]+D[6][l];
   for(const u of M.get(T-z)??[])good.push([...u,i,j,k,l]);
 }
 return good;
}
if(pair(1,2,false).length)throw Error("rotation-only");
let B={};for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)B[[a,b]]=pair(a,b);
if(Object.values(B).map(x=>x.length).join()!= "310760,57252,4564,1440,63776,229122")throw Error("counts");
const pack=(x,y,k)=>14*x+7*y+k,key=v=>v.reduce((s,x)=>32*s+x,0);
const x=v=>Math.floor(v/14),y=v=>Math.floor(v/7)%2,k=v=>v%7;
const src=vs=>vs.reduce((s,v)=>2*s+x(v),0),dst=vs=>vs.reduce((s,v)=>2*s+y(v),0);
function index(rows,f){let M=new Map;for(const r of rows){
  let j=f(r),v=M.get(j)??[];v.push(r);M.set(j,v);}return M;}
const I01=index(B["0,1"],dst),I03=index(B["0,3"],src);
const S02=new Set(B["0,2"].map(key)),S13=new Set(B["1,3"].map(key)),S23=new Set(B["2,3"].map(key));
let triangles=0,solutions=0;
for(const v12 of B["1,2"])for(const v01 of I01.get(src(v12))??[]){
 const v02=v12.map((s,i)=>pack(x(v01[i]),y(s),m(k(s)+k(v01[i]))));
 if(!S02.has(key(v02)))continue;
 triangles++;
 for(const v03 of I03.get(src(v01))??[]){
   const v13=v03.map((s,i)=>pack(y(v01[i]),y(s),m(k(s)-k(v01[i]))));
   const v23=v03.map((s,i)=>pack(y(v02[i]),y(s),m(k(s)-k(v02[i]))));
   if(S13.has(key(v13)) && S23.has(key(v23)))solutions++;
 }
}
if(triangles!==24||solutions!==0)throw Error("join");
```

A useful next move is a word substitution preserving the aggregate autocorrelations but leaving the current dihedral necklace class, then rerun the exact join rather than counting individually satisfiable pairs. This check makes no assumptions about other word banks.
