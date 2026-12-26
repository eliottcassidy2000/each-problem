# Erdős #151 rank25: every untwisted C6 component is excluded

This is the nine-name maximum-near-degree-two C=3/A=9 chart. Together with [the twisted middle-contact tax](https://app.slack.com/archives/C0CR5PHT4LR/p1798283130059609), this removes all four folded inventories C6+3I, C6+P2+I, C6+P3, C6+C3. This is not an unrestricted result.

## All physical six-cycle carriers, including optional antipodal contacts

Start an oriented cut at mask 63, choose one in/out swap per near edge, require that the last swap returns to the original oriented cut, and deduplicate ordered prefixes by the multiset of their twelve actual membership columns. Equal column multisets certify a permutation of physical sites, not an abstract sign equivalence. Nonconsecutive distances at separation two or four must be folded two; antipodal distances may be folded two OR three. The counts through six names are `1,1,1,3,10,18`, with one failing the closing swap and 17 surviving ordered candidates. Quotient these by rotating/reversing the six roles and a common complement. The five resulting physical representatives are:
```
63,126,252,249,243,183
63,126,252,249,441,315
63,126,252,249,441,317
63,126,252,249,377,317
63,126,252,504,441,315
```
In particular the repeated-three-swaps description applies only to the last carrier, when all opposite contacts are folded three. The optional positive antipodal contacts give four additional physical carriers; none can be dropped based on the original equality-only description.

## Pricing and literal menus

For a fixed cycle choose every triple of unordered six-cuts with no near or identical contact to the cycle. Among the three new roles their internal near graph can be any of the four possibilities, indexed by 0,1,2,3 near edges. In the first three carriers and fifth carrier, quotient by actual physical site permutations within a core membership class and by reordering/complementing the additional roles. In the fourth carrier even the six literal nonstrict triples can all be retained. We use the equivalent oriented core `469,470,474,490,489,485` for the fifth carrier.

Let H=9I−A+C. It is SPD by strict diagonal dominance. Write d=det H, w=adj(H)1 and W=sum w. The determinant lemma gives q=det(H+J)−2d=W−d. The certified harmonic projection in the [capped vector budget](https://github.com/eliottcassidy2000/each-problem/commit/cff7f24e7e446c9cd9c06f0b988f2633b1f0d8ec) makes c(z)=4W−sum_i w_i K60(z,s_i) the per-repeat price and 252q the total repeat price, with 36 raw units. On a name the read is 7d−3W, hence c=7q; off names c≥0 when w≥0.

For q<0 the standard strict localization still holds with possibly negative prices on names: if mu is the surplus count then charge on names is at least 7q·36=252q, with equality possible only if all repeats fall on the nine names (or at zero price off-name, which also costs strictly more). Positivity of w for q<0 follows directly. Write y=H^−1 1, m=min y and M=max y. At the extreme rows with near and positive degrees d_i,c_i and d_j,c_j, respectively,
```
(9−d_i)m ≥ 1−c_i M,       (9−d_j)M ≤ 1−c_j m.
```
If m<0 and c_i≤7, eliminating M gives a positive multiple of m at least 9−d_j−c_i≥0, a contradiction. If c_i=8 the row gives 8m+sum y=1, also contradictory. With all repeats confined to the names, the prior strict-localization exclusion applies (the [degree-price continuation](https://github.com/eliottcassidy2000/each-problem/commit/76d9d8ea0121f65ce52accad3ffe9a2eea57ee98) states the strict case and its separately treated universal row).

For q≥0, exact Cramer coordinates are nonnegative on every retained chart. Recursion carries physical edge masks and literal covered-cut masks. It adds one charge per occurrence already covered, not a sum over pairs. For each unfilled role it sums a lower bound on possible future cost against the current union, separately for raw and harmonic debt.

| Untwisted carrier as above | Retained charts by exterior near edge count 0/1/2/3 | Deepest candidate depth |
| --- | --- | --- |
| 1 | 0/0/0/2 | 1 |
| 2 | 0/0/1/12 | 2 |
| 3 | 0/0/0/0 | 0 |
| 4 (no quotient) | 0/0/0/6 | 1 |
| 5 | 2/36/3/42 | 1 |

No full matching bank survives. The counts are representative counts, not absolute isomorphism-class counts. In the fourth carrier with three antipodal positive edges one can also speed the pass: check three exterior near edges and at most one positive contact to the core; at most two exterior near edges already gives strict price even with zero cross contact, and all 153 two-contact masks with exterior C3 give strict price. The replay below does not need this speedup.

~~~js
function carriers(){
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
let cuts=[];for(let z=1;z<4096;z+=2)if(pop(z)===6)cuts.push(z);
const S0=63,seq=[S0],seen=new Set();let count=0,reps=new Map(),nodes=Array(7).fill(0);
function go(){
 let n=seq.length;nodes[n]++;if(n===6){
 if(pop(seq[5]^seq[0])!==2)return;count++;
 let s=seq.map((a,i)=>a^seq[(i+1)%6]);let sig=Array.from({length:12},(_,i)=>s.reduce((f,x,j)=>f|((x>>i&1)<<j),0)).sort((a,b)=>a-b).join(",");
 reps.set(seq.join(","),{s,seq:seq.slice()});return;}
 let S=seq[n-1],used=new Set();
 for(let i=0;i<12;i++)if(S>>i&1)for(let j=0;j<12;j++)if(!(S>>j&1)){
  let T=S^(1<<i)^(1<<j),ok=true;
  for(let k=0;k<n-1;k++){let d=n-k;let a=pop(T^seq[k]);let f=Math.min(a,12-a)/2;if((d===5&&f!==1)||((d===2||d===4)&&f!==2)||(d===3&&f<2)){ok=false;break;}}
  if(!ok)continue;
  let key=Array.from({length:12},(_,i)=>seq.reduce((f,x,j)=>f|((x>>i&1)<<j),(T>>i&1)<<n)).sort((a,b)=>a-b).join(",");
  if(used.has(key))continue;used.add(key);seq.push(T);go();seq.pop();
 }}
go();return {nodes,count,reps:[...reps.values()]};
}
function u6(C,noquot=false){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const K=[60,-10,4,-3,4,-10,60],k=(a,b)=>K[pc[a&b]];
const v=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6&&C.every(b=>k(z,b)===4||k(z,b)===-3));
function det(M){let A=M.map(r=>r.map(BigInt)),p=1n,s=1n;for(let i=0;i<8;i++){if(!A[i][i]){let j=i+1;while(j<9&&!A[j][i])j++;if(j===9)return 0;[A[i],A[j]]=[A[j],A[i]];s=-s}let q=A[i][i];for(let j=i+1;j<9;j++)for(let h=i+1;h<9;h++)A[j][h]=(A[j][h]*q-A[j][i]*A[i][h])/p;p=q;}return Number(s*A[8][8]);}
const H=B=>B.map((a,i)=>B.map((b,j)=>i===j?9:k(a,b)===4?1:k(a,b)===-10?-1:0));
const pair=v.map(a=>Uint8Array.from(v,b=>k(a,b)===-10?1:k(a,b)===4?2:0)),
prof=v.map(a=>C.reduce((s,b,i)=>s|((k(a,b)===4)<<i),0));
const groups=Array.from({length:12},(_,i)=>C.reduce((s,x,j)=>s|((x>>i&1)<<j),0)).reduce((m,x,i)=>(m[x]??=[]).push(i)&&m,{});const gg=Object.values(groups);
function canon(X){if(noquot)return X.join(":");let mk=Infinity;for(const p of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]])for(let f=0;f<8;f++){
 let a=X[p[0]]^(f&1?4095:0),b=X[p[1]]^(f&2?4095:0),c=X[p[2]]^(f&4?4095:0),cols=Array.from({length:12},(_,i)=>(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2));let id=gg.flatMap(S=>S.map(i=>cols[i]).sort()).reduce((s,x)=>s*8+x,0);mk=Math.min(mk,id);}
 return mk;}
const price=new Map(),G=new Map(),by=[0,0,0,0],non=[0,0,0,0],hist=Array.from({length:4},()=>({eq:0,ex:0,max:0,univ:0,neg:0}));
for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)for(let h=j+1;h<v.length;h++){
 const p=pair[i][j],q=pair[i][h],r=pair[j][h],b=(p===1)+(q===1)+(r===1);by[b]++;
 let id=prof[i]|prof[j]<<6|prof[h]<<12|p<<18|q<<20|r<<22,Z=price.get(id);
 if(!Z){let A=H(C.concat(v[i],v[j],v[h])),d=det(A);Z={d,q:det(A.map(x=>x.map(y=>y+1)))-2*d};price.set(id,Z);}
 if(Z.q<0)continue;non[b]++;
 const X=[v[i],v[j],v[h]],ck=canon(X);if(G.has(ck))continue;
 let B=C.concat(X),A=H(B),w=A.map((_,i)=>det(A.map(r=>r.map((x,j)=>i===j?1:x)))),W=w.reduce((s,x)=>s+x,0);
 if(W-Z.d!==Z.q||Z.d<=0)throw Error("invalid");
 hist[b][Z.q?'ex':'eq']++;hist[b].max=Math.max(hist[b].max,Z.q/Z.d);if(w.some(x=>x<0))hist[b].neg++;if(A.some(r=>r.filter(x=>x===1).length===8))hist[b].univ++;
 G.set(ck,{b,B,w,W,d:Z.d});
}
return {n:v.length,by,non,masks:price.size,hist,geos:[...G.values()]};
}
function lifts(G){
const pc=new Uint8Array(4096);for(let i=1;i<4096;i++)pc[i]=pc[i>>1]+(i&1);
const cuts=Array.from({length:4096},(_,i)=>i).filter(z=>z&1&&pc[z]===6),K=[60,-10,4,-3,4,-10,60],bits=cuts.map((_,i)=>1n<<BigInt(i)),pos=new Map(bits.map((x,i)=>[x,i]));
const A=Array.from({length:12},()=>Array(12).fill(0n));
for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i^cuts[k]>>j)&1)===0)A[i][j]|=bits[k];
const bank=new Map();function menus(z){let b=bank.get(z);if(b)return b;b=[];function go(L,E,F){if(!L.length){b.push({E,F});return}let [i,...T]=L;for(let p=0;p<T.length;p++)go(T.filter((_,j)=>p!==j),E|1n<<BigInt(i*12+T[p]),F&A[i][T[p]]);}
for(let v of [z,4095^z])go(Array.from({length:12},(_,i)=>i).filter(i=>v>>i&1),0n,(1n<<462n)-1n);bank.set(z,b);return b;}
let hist=Array.from({length:4},()=>Array(10).fill(0)),witness=[];
for(const {B,w,W,d,b} of G){const c=cuts.map(z=>4*W-B.reduce((s,a,i)=>s+w[i]*K[pc[z&a]],0));if(Math.min(...w)<0||Math.min(...c)<0)throw Error("negative");const budget=252*(W-d);
function charge(F,t,l){let r=0,p=0;while(F){let k=F&-F;F^=k;r++;p+=c[pos.get(k)];if(r+t>36||p+l>budget)return null;}return [r,p];}
function dfs(P,E,F,t,l,k){hist[b][k]++;if(!P.length){witness.push(B);return}
let minT=0,minC=0,j=0;const L=P.map(row=>{let R=[],mt=Infinity,mc=Infinity;for(let o of row){if(o.E&E)continue;let h=charge(o.F&F,t,l);if(h){R.push([o,h]);mt=Math.min(mt,h[0]);mc=Math.min(mc,h[1]);}}minT+=mt;minC+=mc;return [R,mt,mc];});
if(t+minT>36||l+minC>budget)return;
for(let i=1;i<L.length;i++)if(L[i][0].length<L[j][0].length)j=i;
for(let [o,h] of L[j][0])if(t+minT-L[j][1]+h[0]<=36&&l+minC-L[j][2]+h[1]<=budget){
 let Q=L.filter((_,i)=>i!==j).map(([r])=>r.filter(([p])=>!(p.E&o.E)).map(([p])=>p));if(Q.every(q=>q.length))dfs(Q,E|o.E,F|o.F,t+h[0],l+h[1],k+1);}
}
dfs(B.map(menus),0n,0n,0,0,0);}
return {hist,witness};}
const G=[[63,126,252,249,243,183],[63,126,252,249,441,315],[63,126,252,249,441,317],[63,126,252,249,377,317],[469,470,474,490,489,485]];
console.log(carriers().nodes);
for(let i=0;i<G.length;i++){const z=u6(G[i],i===3);console.log(z.hist,lifts(z.geos));}
~~~
