# Iterated return-shell tariffs and a four-block negative search

The one-shell shifted moment lattice generalizes to every number of return shells. In particular, three shells force Hamilton contrasts divisible by 8064 on odd cores and 6912 on even cores, if the final two cover moments agree. These numbers are sharp **in the unrestricted coefficient lattice only**, not as tournament gaps. For physically named boards, four old ordinal blocks of size at most eight still yield no genuine first-moment collision of this kind through final order twenty with **one** return shell.

## The all-t lattice
Write the ordered path-slot moments as q_r(T), with q_0(T)=0 for nonempty T. For a return shell T→a→b→T,
```
(Lq)_r = r² q_r + r(q_(r+1)−q_(r−1)).
```
With the two new sites in different slots there are r(r−1) choices, appending a and prepending b. In the same slot, order a,b splits the old slot in two, while order b,a wraps one nonempty old slot. This gives the identity including empty old slots. Nonempty cores stay strong after a shell, and a converse symmetry on the core extends by exchanging a,b.

By the [odd-cycle pack formula](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8), at the same order any input difference is an even combination of monomial reads q_r=r^k on the appropriate parity rail (the top coefficient cancels). For even self-converse cores its coefficients are multiples of four: nonfixed packs pair under reversal and no individual odd directed cycle can be invariant under a fixed-point-free reversing permutation of the relevant form. More explicitly, any self-converse tournament admits an anti-involution: an anti-automorphism has square a tournament automorphism of odd order (no automorphism contains an involution, since swapped vertices reverse their mutual arc), so an odd power gives an anti-involution. At even order it has no fixed vertex, and every invariant nonempty pack uses paired cycles and has weight divisible by four. This doubles the table's even bound.

At t shells take columns v_k=((L^t q)_2,(L^t q)_3,(L^t q)_1). They are integral linear combinations of 1^k,…,(t+3)^k. On a parity rail the first t+3 columns generate all subsequent columns integrally, by the monic recurrence with roots 1²,…,(t+3)². If the gcds of the rank-two projected minors and full rank-three minors are d2,d3, the vertical subgroup is (d3/d2)Z: the full index is the projected index times the kernel index. Thus the Hamilton contrast is divisible by 2 d3/d2. Restricting to a smaller core order can only strengthen the divisibility or force zero. It is sharp on the unrestricted coefficient lattice whenever all generating columns are available.

| shells t | odd divisor | even divisor |
|---:|---:|---:|
|1|672|144|
|2|672|576|
|3|8064|6912|
|4|64512|27648|
|5|193536|82944|
|6|193536|82944|
|7|580608|248832|
|8|580608|248832|
|9|1741824|746496|
|10|1741824|746496|

## Independent one-shell physical census
Take all distinct ordered-slot profiles among all tournaments on each size 1–8, exactly 1,1,2,3,8,24,156,1728 profiles, respectively. For an ordinal sum of up to four blocks, multiply coordinates pointwise: in each ordered slot the unique forward order of blocks concatenates the chosen paths. The block order does not affect these reads, so enumerate multisets of profiles. At core orders 16,17,18 this checks 1,969,083 / 2,348,018 / 4,349,132 products respectively, before merging output moment pairs. No group with a fixed output (q_2,q_3) contains different output q_1 at any core order through eighteen. The largest input q_4 product is 1,540,934,926,336 and all output integer arithmetic is within the exact Number range. This differs from the earlier two- and three-block tests; it does not rule out unnamed larger blocks, nonuniform ports, or multiple physical shells.

```js
const tariffs=function tariffs(){
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-b[0]*(a[1]*c[2]-a[2]*c[1])+c[0]*(a[1]*b[2]-a[2]*b[1]);
let out=[];
for(let t=1;t<=10;t++)for(let p of [1,2]){
const vs=[];for(let k=p;k<=p+2*(t+2);k+=2){
let q=Array.from({length:t+4},(_,r)=>BigInt(r)**BigInt(k));for(let i=0;i<t;i++)q=q.slice(0,-1).map((v,r)=>{let a=BigInt(r);return a*a*v+a*(q[r+1]-(q[r-1]??0n));});
vs.push([q[2],q[3],q[1]]);
}
let d2=0n,d3=0n;for(let i=0;i<vs.length;i++)for(let j=i+1;j<vs.length;j++){let [a,b]=[vs[i],vs[j]];d2=gcd(d2,a[0]*b[1]-a[1]*b[0]);for(let k=j+1;k<vs.length;k++)d3=gcd(d3,det(a,b,vs[k]));}
out.push({t,p,d2:String(d2),d3:String(d3),gap:String(2n*d3/d2)});
}
return out;};
const canonical=function run(max){
let prev=[{m:0,w:1}], out=[];
for(let n=2;n<=max;n++){
let bank=new Map(), bins=new Map(), pairs=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)pairs.push([i,j]);
for(let {m,w} of prev) for(let r=0;r<(1<<(n-1));r++){
 const mask=m+r*2**((n-1)*(n-2)/2), a=Array(n).fill(0), s=Array(n).fill(0);
 pairs.forEach(([i,j],k)=>{const [x,y]=(mask/2**k|0)&1?[i,j]:[j,i];a[x]|=1<<y;s[x]++});
 let p=Array.from({length:n},(_,i)=>i).sort((i,j)=>s[j]-s[i]);const ss=p.map(i=>s[i]); const key=ss.join('');
 let can=Infinity;
 const rec=i=>{if(i===n){let b=0;for(let k=0;k<pairs.length;k++){let [ii,jj]=pairs[k];if(a[p[ii]]>>p[jj]&1)b+=2**k;}can=Math.min(can,b);return;}for(let j=i;j<n&&s[p[j]]===ss[i];j++){[p[i],p[j]]=[p[j],p[i]];rec(i+1);[p[i],p[j]]=[p[j],p[i]];}};
 rec(0); if(bank.has(can)){bank.get(can).w+=w;continue;}
 let dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let q=1;q<1<<n;q++){for(let i=0;i<n;i++){let v=dp[q*n+i];if(v)for(let j=0;j<n;j++) if((a[i]>>j&1)&&!(q>>j&1))dp[(q|1<<j)*n+j]+=v;}}
 const h=dp.slice(-n).reduce((a,b)=>a+b);let strong=true;for(let i=0;i<n;i++){let seen=1<<i,old=0;while(old!==seen){old=seen;for(let j=0;j<n;j++)if(old>>j&1)seen|=a[j];} if(seen!==(1<<n)-1){strong=false;break;}}
 bank.set(can,{m:can,w,h,key,ss,strong});
}
 prev=[...bank.values()];for(let {w,h,key,ss,strong} of prev){for(let mode of [0,1,2,3]){if(mode>=2&&!strong)continue;let k=mode+":"+key;let b=bins.get(k)??{w:0,t:0,ss,mode};let v=mode%2===0?w:1;b.w+=v;b.t+=v*h;bins.set(k,b);}}
 let bs=[...bins.values()];let cmp=[0,0,0,0],bad=[[],[],[],[]];
 for(let a of bs)for(let b of bs){if(a.mode!==b.mode||a===b)continue;let d=0,ok=true;for(let i=0;i<n;i++){d+=a.ss[i]-b.ss[i];if(d<0){ok=false;break;}}if(ok){cmp[a.mode]++;if(a.t*b.w>b.t*a.w)bad[a.mode].push([a,b]);}}
 out.push(prev);
}
return out;};
const moments=function moments(n,boards) {
const N=1<<n, edges=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)edges.push([i,j]);
let bank = new Map;
for(const {m} of boards){
 const A=new Int32Array(n), dp=new Int32Array(N*n), H=new Int32Array(N);H[0]=1;
 for(let e=0;e<edges.length;e++){let [i,j]=edges[e];if(m>>e&1)A[i]|=1<<j;else A[j]|=1<<i;}
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let s=1;s<N;s++)for(let i=0;i<n;i++){let z=dp[s*n+i];if(z){H[s]+=z;for(let b=A[i]&~s;b;b&=b-1){const l=b&-b,j=31-Math.clz32(l);dp[(s|l)*n+j]+=z;}}}
 let q=H, prof=[q[N-1]];
 for(let d=2;d<=4;d++){let t=new Float64Array(N);for(let s=0;s<N;s++){let z=s;do{t[s]+=H[z]*q[s^z];if(!z)break;z=(z-1)&s;}while(true);}q=t;prof.push(q[N-1]);}
 bank.set(prof.join(),{m,n,p:prof});
}
return [...bank.values()];
};
const search=function search(B,size,kmin=3,kmax=3) {
const Bflat=B.flat(), bank=new Map;
let total=0, pairs=0, gap=Infinity, wit=null, pass=[];
function rec(index,left,k,p,choice){
 if(!k){if(left)return;total++;const [a,b,c,d]=p, h=a+b,q=4*b+2*c-2*a,r=9*c+3*d-3*b,key=q+":"+r, before=bank.get(key);
 if(before){pairs++;const g=Math.abs(before.h-h);if(g&&g<gap){gap=g;wit=[q,r,before,{h,choice,p}];}}
 else bank.set(key,{h,choice,p});return;}
 for(let j=index;j<Bflat.length;j++){const x=Bflat[j];if(x.n*k>left)break;if(x.n+8*(k-1)<left)continue;
 if(k===1&&x.n!==left)continue;rec(j,left-x.n,k-1,p.map((v,i)=>v*x.p[i]),[...choice,[x.n,x.m]]);}
}
for(let k=kmin;k<=kmax;k++)rec(0,size,k,[1,1,1,1],[]);
return {size,total,pairs,states:bank.size,gap,wit};
};
console.log(tariffs());
const B=[[{m:0,n:1}],...canonical(8)].map((b,i)=>moments(i+1,b));
if(B.map(x=>x.length).join()!=="1,1,2,3,8,24,156,1728")throw Error("profile count");
for(let n=1;n<=18;n++){let r=search(B,n,1,4);if(r.wit)throw Error(JSON.stringify(r));console.log(r);}
```
