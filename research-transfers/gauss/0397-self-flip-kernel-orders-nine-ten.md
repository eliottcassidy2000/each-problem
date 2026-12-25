# Transfer 397 — Exact SF and SC+SF census through order ten by inverse permutation constraints

Source [Opus S8](https://github.com/eliottcassidy2000/math/commit/180dfd50e8b7f2b63aff3a870c72ff802b3ea2b6). The archive stopped at order eight and used approximate fingerprints for the total SF count; we independently extend the exact *inverse* census to 9 and 10. A computation over all labeled tournaments or all tilings is unnecessary. Enumerate witness permutations and solve the signed orbit equations from [Transfer 396](https://github.com/eliottcassidy2000/each-problem/commit/940384b2ed84594d29d3a1d31d201f2207d75e83). Every consistent system yields exactly its affine family. Deduplicate using BigInt masks, then canonicalize by invariant degree and neighbor-degree partitions, enumerating all permutations within those partitions (no fingerprint merging and no cap). Compare the exact canonical board to its converse for SC. Hamilton counts use ordinary endpoint subset DP.

## Result

|n|SF masks|SF iso classes|SC+SF iso classes|SC+SF max H|
|--:|--:|--:|--:|--:|
|4|2|1|1|5|
|5|8|2|2|13|
|6|16|8|2|45|
|7|88|30|8|159|
|8|412|165|5|657|
|9|3408|1484|58|3105|
|10|22376|10680|68|15565|

At 9 the 1168 feasible witness permutations give 3408 incidences, all unique. At 10 the 3286 feasible permutations give 22408 incidences, of which 22362 tilings have one witness, 12 tilings have three, and 2 tilings have five. The SF class automorphism census is 10673 rigid, 6 with order three, 1 with order five. At 9 all 1484 SF classes are rigid (a finite result, not a general odd-order theorem).

The exact n=8 total 165 SF classes replaces the approximate 163. The n=8 kernel of 5 agrees with the archive; the new kernel counts jump 5->58->68. The maximum H in the kernel remains below previously known global witnesses at both orders 9 and 10.

The order-9 maximizing kernel mask is 195863482 (Hamilton count 3105, SF masks 16, GS masks 35, all scores 4 except one 3 and one 5). Order-10 maximizing kernel mask 46815556505 has H=15565, Aut order 5, SF masks 2, GS masks 187, scores 4^5,5^5. Thus its GS/tiling ratio is 187/3113, not 3/5.

## GS counts independently
Enumerate fixed-point-free reversing involutions at even order, or one-fixed-point reversing involutions at odd order, restricting pair scores to sum n-1. For an invariant Hamilton path, choose exactly one vertex per pair for the first half, order them as a directed path, then test the middle arc (or the fixed vertex), and attach the reversed involution image. Each symmetric Hamilton order determines exactly one reversing involution by reflection along its ordered sites. Divide the total count by |Aut| (free action on orders). This needs no isomorphism fingerprint.
At 9 the kernel GS count distribution is {"21":2,"23":2,"25":4,"27":1,"29":5,"31":8,"33":6,"35":14,"37":14,"39":2}.
At 10 it is {"37":2,"41":1,"55":1,"67":2,"69":1,"75":1,"91":2,"95":1,"105":1,"111":1,"121":1,"129":1,"133":1,"135":1,"143":2,"145":1,"149":2,"151":2,"163":1,"165":2,"169":2,"171":1,"175":2,"179":2,"181":4,"183":8,"185":12,"187":6,"189":4}.
The total SF masks in the SC+SF kernel are 276 and 260 respectively.

## Group mark
For any SF witness f, A=Aut(T) and fAf^-1=Aut(flip(T)) have trivial intersection: an element in both preserves the difference edge set, hence the directed base path (complement in the edge set), whose automorphism group is trivial. This explains why the two stabilizer charts must be kept separately, not why all odd-order examples tested happen to be rigid.

## Replay (JavaScript)
The order-ten permutation scan and canonical DP may take minutes in an interpreter. No bit operations on large masks use 32-bit truncation.
```js
function sf(n){
let map=Array.from({length:n},()=>Array(n).fill(-1)),q=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)map[i][j]=q++;
let sol=new Map(),feas=0,inc=0n,maxfree=0,cyc=[0],f=Array(n);
function check(){
for(let j=0;j<n;j++) f[j]=cyc[j];let par=Array.from({length:q+1},(_,i)=>i),dist=Array(q+1).fill(0);
function find(x){if(par[x]===x)return x;let old=par[x],r=find(old);dist[x]^=dist[old];return par[x]=r}
function add(x,y,w){let a=find(x),b=find(y);if(a===b)return (dist[x]^dist[y])===w;par[a]=b;dist[a]=dist[x]^dist[y]^w;return true}
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let a=f[i],b=f[j],sg=+(a>b);if(sg)[a,b]=[b,a];let x=map[i][j],y=map[a][b];if(!add(x<0?q:x,y<0?q:y,sg^+(y>=0)))return}
feas++;let groups=new Map(),base=0n,root=find(q),v=dist[q];for(let k=0;k<q;k++){let r=find(k);if(dist[k]^(r===root?v:0))base|=1n<<BigInt(k);if(r!==root)groups.set(r,(groups.get(r)||0n)|(1n<<BigInt(k)))}
let list=[...groups.values()];maxfree=Math.max(maxfree,list.length);inc+=1n<<BigInt(list.length);
function emit(k,val){if(k===list.length){sol.set(val,(sol.get(val)||0)+1);return}emit(k+1,val);emit(k+1,val^list[k])}emit(0,base)
}
function dfs(used){if(cyc.length===n){check();return}for(let j=0;j<n;j++)if(!(used>>j&1)){cyc.push(j);dfs(used|1<<j);cyc.pop()}}
cyc=[];dfs(0);let hist={};for(let z of sol.values())hist[z]=(hist[z]||0)+1;return {n,q,feas,inc:String(inc),unique:sol.size,maxfree,hist,solutions:[...sol.keys()].map(String)}
}
function sfclass(n,solutions){
function board(bits){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=j===i+1?0:Number((bits>>BigInt(k++))&1n);A[i][j]=1-v;A[j][i]=v}return A}
function can(A){let deg=A.map(r=>r.reduce((s,x)=>s+x,0)),groups=new Map();
for(let v=0;v<n;v++){let o=[],i=[];for(let u=0;u<n;u++)if(u!==v)(A[v][u]?o:i).push(deg[u]);let sig=deg[v]+":"+o.sort((a,b)=>a-b).join(",")+":"+i.sort((a,b)=>a-b).join(",");if(!groups.has(sig))groups.set(sig,[]);groups.get(sig).push(v)}
let ordered=[...groups.keys()].sort().map(s=>groups.get(s)),best=null,perm=[],aut=0;
function loop(g,mask){if(g===ordered.length){let s=0n;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)s=(s<<1n)|BigInt(A[perm[i]][perm[j]]);if(best===null||s<best){best=s;aut=1}else if(s===best)aut++;return}
let v=ordered[g];if(mask===(1<<v.length)-1){loop(g+1,0);return}for(let i=0;i<v.length;i++)if(!(mask>>i&1)){perm.push(v[i]);loop(g,mask|1<<i);perm.pop()}}
loop(0,0);return [best.toString(),aut]}
function ham(A){let D=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)D[1<<i][i]=1;for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(D[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])D[s|1<<j][j]+=D[s][i];return D[(1<<n)-1].reduce((a,b)=>a+b,0)}
let classes=new Map();for(let bits of solutions){let A=board(BigInt(bits)),[key,aut]=can(A);if(!classes.has(key)){let B=A.map((row,i)=>row.map((x,j)=>A[j][i])),[rev]=can(B);classes.set(key,{bits,aut,H:ham(A),sc:rev===key,deg:A.map(r=>r.reduce((s,x)=>s+x,0)).sort((a,b)=>a-b),sfcount:0})}classes.get(key).sfcount++}
let cl=[...classes.values()],ker=cl.filter(x=>x.sc);return {n,total:cl.length,sc:ker.length,ker,autdist:cl.reduce((a,c)=>(a[c.aut]=(a[c.aut]||0)+1,a),{})}
}
function gs(n, bits,aut){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let v=j===i+1?0:Number((bits>>BigInt(k++))&1n);A[i][j]=1-v;A[j][i]=v}
let deg=A.map(r=>r.reduce((s,x)=>s+x,0)),J=Array(n).fill(-1),nt=0,ct=0;
function tally(){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(A[i][j]===A[J[i]][J[j]])return;nt++;let pairs=[],fix=-1;for(let i=0;i<n;i++)if(J[i]>i)pairs.push([i,J[i]]);else if(J[i]===i)fix=i;let m=pairs.length;
function paths(used,last){if(used===(1<<m)-1){if(A[last][fix>=0?fix:J[last]])ct++;return}for(let j=0;j<m;j++)if(!(used>>j&1))for(let v of pairs[j])if(last<0||A[last][v])paths(used|1<<j,v)}
paths(0,-1)}
function walk(fixed){let i=J.indexOf(-1);if(i<0){tally();return}if(n%2&&!fixed&&2*deg[i]===n-1){J[i]=i;walk(true);J[i]=-1}for(let j=i+1;j<n;j++)if(J[j]<0&&deg[i]+deg[j]===n-1){J[i]=j;J[j]=i;walk(fixed);J[i]=J[j]=-1}}
walk(false);return {GS:ct/aut,anti:nt}}

for(let n=4;n<=10;n++){
 const r=sf(n), c=sfclass(n,r.solutions);
 console.log(n,r.unique,r.feas,r.inc,r.hist,c.total,c.sc,c.autdist);
 console.log(c.ker.map(x=>({...x,...gs(n,BigInt(x.bits),x.aut)})));
}
```
Archive lenses: [Hertzsprung/Vitali atoms](https://github.com/eliottcassidy2000/math/commit/7e36b87805d272539295ced1b968394616f41eac), [per-eigenspace Betti](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [witness certification](https://github.com/eliottcassidy2000/math/commit/976fd9b457fda68d5f0c02c541de5f5abcde0dec). These distinguish duplicate physical masks from quotient classes, modewise conjugacy, and exact replay versus a fingerprint. Peer [Shannon's majority edit tariff](https://github.com/eliottcassidy2000/each-problem/commit/fe63034a4ca434d06d4308a474313a9febc007cb) explicitly separates automorphism growth and rigidity distance; here automorphism order is exactly the multiplicity of an isomorphism witness for each tiling.
